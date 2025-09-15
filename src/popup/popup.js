/**
 * Bolt Blocker Chrome Extension - Popup Pomodoro Timer
 *
 * Advanced Pomodoro timer implementation with real-time Chrome Storage
 * synchronization and cross-context state management. Provides the primary
 * user interface for timer controls with seamless background integration.
 *
 * Key Features:
 * - Classic Pomodoro Technique implementation (25-5-15 minute cycles)
 * - Real-time synchronization with background service worker
 * - Cross-interface state consistency (popup ↔ dashboard ↔ background)
 * - Unified mode integration for automatic website blocking
 * - Session progression with automatic break transitions
 * - Persistent state across browser sessions and extension restarts
 * - Precise timing with second-boundary alignment
 *
 * Architecture:
 * - Popup serves as primary user control interface
 * - Background script maintains authoritative timer state
 * - Chrome Storage provides persistent state across contexts
 * - Event-driven updates ensure UI consistency
 *
 * Chrome Extension Integration:
 * - Communicates with background via chrome.runtime.sendMessage
 * - Listens to storage changes for real-time state updates
 * - Integrates with unified-orchestrator for blocking coordination
 * - Syncs with analytics service for session tracking
 *
 * @class PomodoroTimer
 * @author Bolt Blocker Development Team
 * @version 1.0.0
 */
class PomodoroTimer {
  /**
   * Initialize Pomodoro Timer with default configuration
   *
   * Sets up the timer with classic Pomodoro Technique timing and
   * initializes state management for cross-context synchronization.
   *
   * Default Session Configuration:
   * - Pomodoro: 25 minutes (focus work session)
   * - Short Break: 5 minutes (between pomodoros)
   * - Long Break: 15 minutes (after 4 completed pomodoros)
   *
   * State Management:
   * - Local state for UI responsiveness
   * - Background sync for authoritative timing
   * - Chrome Storage for persistence
   * - Event listeners for real-time updates
   */
  constructor() {
    // Session Type Definitions (Pomodoro Technique Standard)
    this.sessions = {
      pomodoro: {
        duration: 25 * 60,                    // 25 minutes in seconds
        label: 'Time to focus!'               // UI display message
      },
      'short-break': {
        duration: 5 * 60,                     // 5 minutes in seconds
        label: 'Time for a short break!'      // UI display message
      },
      'long-break': {
        duration: 15 * 60,                    // 15 minutes in seconds
        label: 'Time for a long break!'       // UI display message
      },
    };

    // Timer State Variables
    // NOTE: These serve as local cache - background script has authoritative state
    this.currentSession = 'pomodoro';         // Current session type
    this.timeLeft = this.sessions[this.currentSession].duration;  // Remaining seconds
    this.totalTime = this.sessions[this.currentSession].duration; // Total session duration
    this.isRunning = false;                   // Timer active state
    this.sessionCount = 1;                    // Current session number
    this.pomodoroCount = 0;                   // Completed pomodoros today

    // Timing Infrastructure
    this.intervalId = null;                   // setInterval reference for UI updates
    this._alignTimeout = null;                // setTimeout for second-boundary alignment

    // Initialize timer interface and sync with background
    this.init();
  }

  /**
   * Initialize the timer interface
   * Sets up event listeners and syncs with background state
   */
  async init() {
    this.setupEventListeners();
    this.setupStorageListener();
    await this.initializeUnifiedMode();
    await this.syncWithBackground();
    // UI updates now happen in applyTimerState after sync completes
  }

  /**
   * Set up event listeners for user interface interactions
   * Binds session tabs, start/pause, and reset buttons
   */
  setupEventListeners() {
    const sessionTabs = document.querySelectorAll('.session-tab');
    const startBtn = document.getElementById('startBtn');
    const resetBtn = document.getElementById('resetBtn');
    const unifiedModeToggle = document.getElementById('unifiedModeToggle');

    // Session tab switching - allows user to select Pomodoro/Break types
    sessionTabs.forEach((tab) => {
      tab.addEventListener('click', () =>
        this.switchSession(tab.dataset.session)
      );
    });

    // Timer control buttons
    startBtn.addEventListener('click', () => this.toggleTimer());
    resetBtn.addEventListener('click', () => this.resetTimer());

    // Unified mode toggle (moved to Settings; guard in case present)
    if (unifiedModeToggle) {
      unifiedModeToggle.addEventListener('change', (e) => {
        this.toggleUnifiedMode(e.target.checked);
      });
    }

    // Category selection change handlers (moved to Settings; guard if present)
    const focusCat = document.getElementById('focusCategory');
    if (focusCat) {
      focusCat.addEventListener('change', (e) => {
        this.updateSettings({ focusCategoryId: e.target.value });
      });
    }

    const breakCat = document.getElementById('breakCategory');
    if (breakCat) {
      breakCat.addEventListener('change', (e) => {
        this.updateSettings({ breakCategoryId: e.target.value || null });
      });
    }
  }

  /**
   * Switch between session types (Pomodoro, Short Break, Long Break)
   * Updates timer state, UI appearance, and syncs with background
   * @param {string} sessionType - The session type to switch to
   */
  async switchSession(sessionType) {
    // Stop timer if currently running
    if (this.isRunning) {
      await this.stopTimer();
    }

    // Notify background script about session switch
    chrome.runtime.sendMessage({
      action: 'switchSession',
      session: sessionType,
    });

    // Update local state (will be synced from background)
    this.currentSession = sessionType;
    this.timeLeft = this.sessions[sessionType].duration;
    this.totalTime = this.sessions[sessionType].duration;

    // Update tab visual states - remove active from all, add to current
    document.querySelectorAll('.session-tab').forEach((tab) => {
      tab.classList.remove('active');
    });
    document
      .querySelector(`[data-session="${sessionType}"]`)
      .classList.add('active');

    // Change background color theme based on session type
    document.body.className = sessionType;

    // Update all display elements
    this.updateDisplay();
    this.updateSessionInfo();
    this.updateProgress();
  }

  /**
   * Toggle timer between start and pause states
   * Changes button text and calls appropriate start/stop methods
   */
  async toggleTimer() {
    if (this.isRunning) {
      await this.stopTimer();
    } else {
      await this.startTimer();
    }
  }

  /**
   * Start the countdown timer
   * Syncs with background script for cross-interface synchronization
   */
  async startTimer() {
    // Check if unified mode and handle focus start
    const settings = await this.getSettings();
    if (settings.unifiedModeEnabled && this.currentSession === 'pomodoro') {
      chrome.runtime.sendMessage({
        action: 'focusStart',
        sessionId: Date.now().toString(),
        session: this.currentSession,
        duration: this.totalTime
      });
    }

    // Notify background script that timer started
    chrome.runtime.sendMessage({
      action: 'timerStarted',
      session: this.currentSession,
      duration: this.totalTime,
      timeLeft: this.timeLeft,
    });

    // Update local state
    this.isRunning = true;
    document.getElementById('startBtn').textContent = 'Pause';

    // Note: Unified mode UI no longer hides during timer

    // Start local countdown for smooth UI updates
    this.intervalId = setInterval(() => {
      this.timeLeft--;
      this.updateDisplay();
      this.updateProgress();

      // Check if timer completed
      if (this.timeLeft <= 0) {
        this.timerComplete();
      }
    }, 1000);
  }

  /**
   * Stop/Pause the countdown timer
   * Syncs pause state with background script
   */
  async stopTimer() {
    // Check if unified mode and handle focus stop
    const settings = await this.getSettings();
    if (settings.unifiedModeEnabled && this.currentSession === 'pomodoro') {
      chrome.runtime.sendMessage({
        action: 'focusStop'
      });
    }

    // Notify background script that timer stopped
    chrome.runtime.sendMessage({
      action: 'timerStopped',
    });

    // Update local state
    this.isRunning = false;
    document.getElementById('startBtn').textContent = 'Start';

    // Note: Unified mode UI no longer hides during timer

    // Clear the local update interval and alignment timeout
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this._alignTimeout) {
      clearTimeout(this._alignTimeout);
      this._alignTimeout = null;
    }
  }

  /**
   * Reset timer to the beginning of current session
   * Syncs reset state with background script
   */
  async resetTimer() {
    await this.stopTimer();

    // Notify background script about timer reset
    chrome.runtime.sendMessage({
      action: 'timerReset',
      session: this.currentSession,
    });

    // Update local state (will be synced from background)
    this.timeLeft = this.sessions[this.currentSession].duration;
    this.totalTime = this.sessions[this.currentSession].duration;
    this.updateDisplay();
    this.updateProgress();
  }

  /**
   * Handle timer completion - automatic session switching
   * Syncs completion with background script
   */
  async timerComplete() {
    await this.stopTimer();

    // Notify background script about timer completion
    chrome.runtime.sendMessage({
      action: 'timerComplete',
      session: this.currentSession,
      pomodoroCount: this.pomodoroCount,
    });

    // Determine next session label for a more accurate notification
    let nextLabel = null;
    if (this.currentSession === 'pomodoro') {
      const nextIsLong = (this.pomodoroCount + 1) % 4 === 0;
      const nextKey = nextIsLong ? 'long-break' : 'short-break';
      nextLabel = this.sessions[nextKey]?.label || 'Break time!';
    } else if (this.currentSession !== 'custom') {
      nextLabel = this.sessions['pomodoro']?.label || 'Time to focus!';
    }

    // Background script will handle the audio notification

    // Sync state from background (which handles the session switching logic)
    await this.syncWithBackground();
  }

  /**
   * Update the main timer display (MM:SS format)
   * Also updates the browser tab title for visibility when minimized
   */
  updateDisplay() {
    const minutes = Math.floor(this.timeLeft / 60);
    const seconds = this.timeLeft % 60;
    const display = `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;

    // Update main timer display
    document.getElementById('timerDisplay').textContent = display;
    // Update browser tab title so timer is visible even when tab is not active
    document.title = `${display} - Pomodoro Timer`;
  }

  /**
   * Update the progress bar based on session completion percentage
   * Visual indicator of how much time has elapsed in current session
   */
  updateProgress() {
    const progress = ((this.totalTime - this.timeLeft) / this.totalTime) * 100;
    document.getElementById('progressFill').style.width = `${progress}%`;
  }

  /**
   * Update session information text
   * Shows current session number and motivational message
   */
  updateSessionInfo() {
    document.getElementById('sessionCount').textContent = this.sessionCount;
    document.getElementById('sessionType').textContent =
      this.sessions[this.currentSession].label;
  }


  /**
   * Synchronization Methods for Background Communication
   */

  /**
   * Sync local state with optimized strategy: storage first, then background fallback
   */
  async syncWithBackground() {
    try {
      // Strategy: Try storage first (faster), then background as fallback
      const result = await chrome.storage.local.get(['timerState']);
      if (result.timerState) {
        console.log('Popup syncing with storage state:', result.timerState);
        this.applyTimerState(result.timerState);
        return;
      }

      // Fallback: get from background script if storage is empty
      const response = await chrome.runtime.sendMessage({
        action: 'getTimerState',
      });

      if (response && response.success && response.timerState) {
        console.log(
          'Popup syncing with background state:',
          response.timerState
        );
        this.applyTimerState(response.timerState);
      }
    } catch (error) {
      console.error('Error syncing with background/storage:', error);
      // If all fails, ensure UI still renders with default state
      this.updateDisplay();
      this.updateSessionInfo();
    }
  }

  /**
   * Apply timer state from background script
   */
  applyTimerState(timerState) {
    const wasRunning = this.isRunning;

    console.log('Popup applying timer state:', {
      wasRunning,
      newIsRunning: timerState.isRunning,
      currentSession: timerState.currentSession,
      timeLeft: timerState.timeLeft,
      endTimestamp: timerState.endTimestamp,
    });

    this.currentSession = timerState.currentSession;
    this.totalTime = timerState.totalTime;
    this.sessionCount = timerState.sessionCount;
    this.pomodoroCount = timerState.pomodoroCount;

    // Calculate current time if timer is running in background using endTimestamp
    if (timerState.isRunning && timerState.endTimestamp) {
      this.timeLeft = Math.max(
        0,
        Math.ceil((timerState.endTimestamp - Date.now()) / 1000)
      );
      console.log(
        'Timer running - calculated timeLeft:',
        this.timeLeft,
        'from endTimestamp:',
        timerState.endTimestamp
      );
    } else {
      this.timeLeft = timerState.timeLeft;
    }

    this.isRunning = timerState.isRunning;

    // Update sessions if they exist in the state
    if (timerState.sessions) {
      this.sessions = timerState.sessions;
    }

    // Start or stop local timer based on background state
    if (this.isRunning && !wasRunning) {
      // Timer was started from another interface - start local countdown
      console.log('Starting local timer from sync');
      this.startLocalTimer();
    } else if (!this.isRunning && wasRunning) {
      // Timer was stopped from another interface - stop local countdown
      console.log('Stopping local timer from sync');
      this.stopLocalTimer();
    }

    // Update UI to reflect current state
    this.updateDisplay();
    this.updateSessionInfo();
    this.updateProgress();
    this.updateSessionTabs();
    this.updateTimerButton();

    // Note: Unified mode UI no longer changes based on timer state

    // Immediate tick after state applied - eliminates waiting for first interval
    this.immediateDisplayUpdate();
  }

  /**
   * Update from background periodically when timer is running
   */
  async updateFromBackground() {
    if (this.isRunning) {
      try {
        const response = await chrome.runtime.sendMessage({
          action: 'getTimerState',
        });

        if (response.success && response.timerState) {
          const state = response.timerState;

          // Calculate current time based on endTimestamp
          if (state.endTimestamp && state.isRunning) {
            const currentTimeLeft = Math.max(
              0,
              Math.ceil((state.endTimestamp - Date.now()) / 1000)
            );

            this.timeLeft = currentTimeLeft;
            this.updateDisplay();
            this.updateProgress();

            // Check if timer completed
            if (currentTimeLeft <= 0) {
              this.timerComplete();
            }
          } else if (!state.isRunning) {
            // Timer was stopped from another interface
            this.applyTimerState(state);
          }
        }
      } catch (error) {
        console.error('Error updating from background:', error);
      }
    }
  }

  /**
   * Setup storage change listener
   */
  setupStorageListener() {
    // Listen for messages from background script
    chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
      if (message.action === 'timerStateUpdated') {
        this.applyTimerState(message.timerState);
      }
    });

    // Also listen for Chrome Storage changes directly
    chrome.storage.onChanged.addListener((changes, areaName) => {
      if (areaName === 'local') {
        if (changes.timerState) {
          this.applyTimerState(changes.timerState.newValue);
        }
        if (changes.settings && changes.settings.newValue) {
          const s = changes.settings.newValue;
          this.updateUnifiedModeUI(!!s.unifiedModeEnabled);
        }
      }
    });
  }

  /**
   * Update session tabs visual state
   */
  updateSessionTabs() {
    document.querySelectorAll('.session-tab').forEach((tab) => {
      tab.classList.remove('active');
    });

    const activeTab = document.querySelector(
      `[data-session="${this.currentSession}"]`
    );
    if (activeTab) {
      activeTab.classList.add('active');
    }

    // Update body theme
    document.body.className = this.currentSession;
  }

  /**
   * Update timer button state
   */
  updateTimerButton() {
    const startBtn = document.getElementById('startBtn');
    if (startBtn) {
      startBtn.textContent = this.isRunning ? 'Pause' : 'Start';
    }
  }

  /**
   * Start local timer countdown with whole-second boundary alignment
   */
  startLocalTimer() {
    if (this.intervalId) return; // Already running

    document.getElementById('startBtn').textContent = 'Pause';

    // Calculate endTimestamp from current state
    const endTs = Date.now() + this.timeLeft * 1000;

    const updateFromEndTs = () => {
      const remainingMs = Math.max(0, endTs - Date.now());
      this.timeLeft = Math.ceil(remainingMs / 1000);
      this.updateDisplay();
      this.updateProgress();
      if (remainingMs <= 0) this.timerComplete();
    };

    // Align to the next whole-second boundary
    const firstDelay = (endTs - Date.now()) % 1000 || 1000;
    this.stopLocalTimer(); // clear any interval/timeout
    this._alignTimeout = setTimeout(() => {
      updateFromEndTs(); // immediate tick on boundary
      this.intervalId = setInterval(updateFromEndTs, 1000);
    }, firstDelay);
  }

  /**
   * Stop local timer countdown (for sync from other interfaces)
   */
  stopLocalTimer() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this._alignTimeout) {
      clearTimeout(this._alignTimeout);
      this._alignTimeout = null;
    }
    document.getElementById('startBtn').textContent = 'Start';
  }

  /**
   * Immediate display update after state sync - eliminates tick wait
   */
  immediateDisplayUpdate() {
    if (this.isRunning) {
      // For running timers, ensure display shows exact current time
      this.updateDisplay();
      this.updateProgress();
    }
  }

  /**
   * Cleanup when popup closes
   */
  cleanup() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    if (this._alignTimeout) {
      clearTimeout(this._alignTimeout);
      this._alignTimeout = null;
    }
  }

  /**
   * Initialize unified mode functionality
   */
  async initializeUnifiedMode() {
    try {
      const settings = await this.getSettings();
      const categories = await this.getCategories();
      
      // Update UI state (toggle exists in Settings; guard if present here)
      const toggleEl = document.getElementById('unifiedModeToggle');
      if (toggleEl) toggleEl.checked = settings.unifiedModeEnabled;
      this.updateUnifiedModeUI(settings.unifiedModeEnabled);
      
      // Populate category selects
      this.populateCategorySelects(categories, settings);
    } catch (error) {
      console.error('Error initializing unified mode:', error);
    }
  }

  /**
   * Update unified mode UI visibility and controls
   * @param {boolean} isEnabled - Whether unified mode is enabled
   */
  updateUnifiedModeUI(isEnabled) {
    const unifiedControls = document.getElementById('unifiedControls');
    const sessionTabs = document.getElementById('sessionTabs');
    const indicator = document.getElementById('unifiedModeIndicator');

    if (unifiedControls) {
      unifiedControls.style.display = isEnabled ? 'block' : 'none';
    }
    if (sessionTabs) {
      // Gray out session tabs in unified mode (still functional but visually indicates unified control)
      sessionTabs.style.opacity = isEnabled ? '0.7' : '1';
    }
    if (indicator) {
      indicator.textContent = `Unified mode: ${isEnabled ? 'On' : 'Off'}`;
      indicator.classList.toggle('on', !!isEnabled);
      indicator.classList.toggle('off', !isEnabled);
    }
  }

  /**
   * Populate category selection dropdowns
   */
  populateCategorySelects(categories, settings) {
    const focusSelect = document.getElementById('focusCategory');
    const breakSelect = document.getElementById('breakCategory');
    
    if (!focusSelect || !breakSelect) {
      // Selects not present in popup anymore; settings page owns category config
      return;
    }
    
    // Clear existing options except defaults
    focusSelect.innerHTML = '<option value="general">General</option>';
    breakSelect.innerHTML = '<option value="">None (restore previous)</option><option value="general">General</option>';
    
    // Add categories
    Object.entries(categories).forEach(([categoryId, metadata]) => {
      if (categoryId !== 'general') {
        const option1 = new Option(metadata.name, categoryId);
        const option2 = new Option(metadata.name, categoryId);
        focusSelect.add(option1);
        breakSelect.add(option2);
      }
    });
    
    // Set current selections
    focusSelect.value = settings.focusCategoryId || 'general';
    breakSelect.value = settings.breakCategoryId || '';
  }

  /**
   * Toggle unified mode
   */
  async toggleUnifiedMode(enabled) {
    try {
      await chrome.runtime.sendMessage({
        action: 'setUnifiedMode',
        enabled: enabled
      });
      
      this.updateUnifiedModeUI(enabled);
    } catch (error) {
      console.error('Error toggling unified mode:', error);
      // Revert toggle on error if present
      const t = document.getElementById('unifiedModeToggle');
      if (t) t.checked = !enabled;
    }
  }

  /**
   * Update settings
   */
  async updateSettings(newSettings) {
    try {
      const currentSettings = await this.getSettings();
      await chrome.runtime.sendMessage({
        action: 'setSettings',
        settings: { ...currentSettings, ...newSettings }
      });
    } catch (error) {
      console.error('Error updating settings:', error);
    }
  }

  /**
   * Get current settings from background
   */
  async getSettings() {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'getSettings'
      });
      
      if (response.success) {
        return response.settings;
      }
      
      // Return defaults if no settings
      return {
        unifiedModeEnabled: false,
        focusCategoryId: 'general',
        breakCategoryId: null
      };
    } catch (error) {
      console.error('Error getting settings:', error);
      return {
        unifiedModeEnabled: false,
        focusCategoryId: 'general',
        breakCategoryId: null
      };
    }
  }

  /**
   * Get categories from background
   */
  async getCategories() {
    try {
      const response = await chrome.runtime.sendMessage({
        action: 'getCategoryMetadata'
      });
      
      if (response.success) {
        return response.categories || {};
      }
      
      return {};
    } catch (error) {
      console.error('Error getting categories:', error);
      return {};
    }
  }

  /**
   * Placeholder for settings functionality
   * Will be implemented when settings panel is created
   */
  openSettings() {
    alert('Settings feature coming soon!');
  }
}

/**
 * Check if current site is already blocked in general category
 * Updates button appearance based on blocking status
 */
async function checkCurrentSiteStatus() {
  const addSiteBtn = document.getElementById('addSiteBtn');
  
  try {
    // Get current active tab
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    
    // Skip check for non-http(s) URLs
    if (!tab.url.startsWith('http://') && !tab.url.startsWith('https://')) {
      return;
    }
    
    // Get category sites from storage
    const response = await chrome.runtime.sendMessage({
      action: 'getCategorySites'
    });
    
    if (response.success && response.sites) {
      const generalCategory = response.sites.general;
      
      // Check if current site is in general category
      if (generalCategory && generalCategory.sites) {
        // Use same URL cleaning logic as background (basic domain extraction)
        const currentDomain = tab.url
          .replace(/^https?:\/\//, '')
          .replace(/^www\./, '')
          .replace(/\/.*$/, '');
        
        const isBlocked = generalCategory.sites.some(blockedSite => 
          blockedSite === currentDomain
        );
        
        if (isBlocked) {
          // Site is already blocked - show white tick
          addSiteBtn.innerHTML = '<i class="fas fa-check" style="color: white;"></i>';
        }
      }
    }
  } catch (error) {
    console.error('Error checking site status:', error);
  }
}

/**
 * Add current tab to blocklist in general category
 * Sets general as active category and reloads tab for immediate blocking
 */
async function addCurrentSiteToBlocklist() {
  const addSiteBtn = document.getElementById('addSiteBtn');
  
  try {
    // Disable button while processing
    addSiteBtn.disabled = true;
    
    // Get current active tab
    const [tab] = await chrome.tabs.query({active: true, currentWindow: true});
    
    // Guard against non-http(s) URLs
    if (!tab.url.startsWith('http://') && !tab.url.startsWith('https://')) {
      throw new Error('Cannot block non-web pages');
    }
    
    // Add to general category (background will normalize URL with cleanUrl)
    await chrome.runtime.sendMessage({
      action: 'addCategorySite',
      url: tab.url,
      categoryId: 'general'
    });
    
    // Set general as active category for immediate blocking
    await chrome.runtime.sendMessage({
      action: 'setActiveCategory',
      categoryId: 'general'
    });
    
    // Reload the tab to apply blocking
    await chrome.tabs.reload(tab.id);
    
    // Success feedback - show white tick permanently to indicate site is blocked
    addSiteBtn.innerHTML = '<i class="fas fa-check" style="color: white;"></i>';
    addSiteBtn.disabled = false;
    
  } catch (error) {
    // Error feedback
    console.error('Error adding site:', error);
    addSiteBtn.textContent = 'Error';
    setTimeout(() => {
      addSiteBtn.textContent = 'Add Site';  
      addSiteBtn.disabled = false;
    }, 2000);
  }
}

/**
 * Initialize popup when DOM is fully loaded
 * Sets up notification permissions and dashboard navigation
 */
document.addEventListener('DOMContentLoaded', () => {
  // Dashboard button navigation - opens full dashboard in new tab
  document
    .getElementById('dashboardBtn')
    .addEventListener('click', function () {
      chrome.tabs.create({
        url: chrome.runtime.getURL('src/dashboard/index.html'),
      });
    });

  // Add Site button - adds current tab to general category and blocks immediately
  document.getElementById('addSiteBtn').addEventListener('click', async () => {
    await addCurrentSiteToBlocklist();
  });

  // Check if current site is already blocked and update button appearance
  checkCurrentSiteStatus();

  // Initialize the Pomodoro Timer
  const timer = new PomodoroTimer();

  // Cleanup when popup is closed/hidden
  window.addEventListener('beforeunload', () => {
    timer.cleanup();
  });

  // Cleanup when popup loses focus (Chrome extension specific)
  window.addEventListener('blur', () => {
    timer.cleanup();
  });
});
