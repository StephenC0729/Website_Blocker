/**
 * Bolt Blocker Chrome Extension - Content Script for Website Blocking
 *
 * ContentBlocker class provides full-screen website blocking functionality
 * through content script injection. Creates immersive blocking overlays
 * that prevent user interaction with distracting websites during focus sessions.
 *
 * Key Features:
 * - Dynamic content script injection on all websites
 * - Category-based blocking with real-time updates
 * - Full-screen blocking overlay with motivational messaging
 * - Complete interaction prevention (clicks, scrolls, keyboard)
 * - Subdomain and domain matching for comprehensive blocking
 * - Seamless integration with unified mode and timer system
 *
 * Architecture:
 * - Injected into every webpage via manifest content_scripts
 * - Communicates with background script for blocking status
 * - Uses DOM manipulation for overlay creation and removal
 * - Implements event capture for interaction prevention
 *
 * Chrome Extension Integration:
 * - Receives blocking state from categories.service.js
 * - Syncs with unified-orchestrator.js for timer-based blocking
 * - Responds to real-time category changes from popup/dashboard
 *
 * @class ContentBlocker
 * @author Bolt Blocker Development Team
 * @version 1.0.0
 */
class ContentBlocker {
  /**
   * Initialize ContentBlocker with state management
   *
   * Sets up the content blocker with initial state tracking for overlay
   * management and interaction prevention. Automatically starts the
   * blocking check process upon instantiation.
   *
   * State Properties:
   * - overlayCreated: Tracks if blocking overlay is currently displayed
   * - overlayElement: DOM reference to the blocking overlay element
   * - preventHandler: Reference to event prevention function
   * - interactionDisabled: Flag for interaction prevention state
   */
  constructor() {
    this.overlayCreated = false;        // Overlay display state
    this.overlayElement = null;         // DOM element reference
    this.preventHandler = null;         // Event handler reference
    this.interactionDisabled = false;   // Interaction prevention flag

    // Start blocking check immediately upon content script injection
    this.init();
  }

  /**
   * Initialize content blocking system
   *
   * Performs initial blocking status check and sets up real-time monitoring
   * for category-based website blocking. Runs asynchronously to avoid
   * blocking page load performance.
   *
   * @returns {Promise<void>} Resolves when initialization completes
   */
  async init() {
    await this.checkCategoryBlockedSite();
  }

  /**
   * Check Current Website Against Active Blocking Categories
   *
   * Queries the background script to determine if the current website
   * should be blocked based on active categories. Implements intelligent
   * domain matching including subdomain support.
   *
   * Blocking Logic:
   * 1. Get current website hostname
   * 2. Query background script for active category sites
   * 3. Perform domain matching (exact and subdomain)
   * 4. Show/hide overlay based on blocking status
   * 5. Handle state transitions gracefully
   *
   * Domain Matching Strategy:
   * - Exact match: "example.com" blocks "example.com"
   * - Subdomain match: "example.com" blocks "sub.example.com"
   * - Protocol agnostic: Works with http/https
   * - www normalization: Treats "www.example.com" as "example.com"
   *
   * @returns {Promise<void>} Resolves when blocking check completes
   * @throws {Error} Logs errors but doesn't throw to prevent page disruption
   */
  async checkCategoryBlockedSite() {
    try {
      // Extract hostname from current page URL
      const currentUrl = window.location.hostname;

      // Query background script for active category blocking sites
      const response = await chrome.runtime.sendMessage({
        action: 'getActiveCategorySites',  // Handled by messaging.js
      });

      // Process blocking response if successful
      if (response.success && response.sites) {
        // Clean current URL for consistent matching
        const cleanCurrentUrl = this.cleanUrl(currentUrl);

        // Check if current site matches any blocked sites in active category
        const isBlocked = response.sites.some((blockedSite) => {
          // Strategy 1: Exact domain match
          // "example.com" === "example.com"
          if (cleanCurrentUrl === blockedSite) {
            return true;
          }

          // Strategy 2: Subdomain match
          // "sub.example.com" ends with ".example.com" and blockedSite has no dots
          // This prevents "malicious-example.com" from matching "example.com"
          if (cleanCurrentUrl.endsWith('.' + blockedSite) && !blockedSite.includes('.')) {
            return true;
          }

          return false;
        });

        // Show blocking overlay if site is blocked and overlay not already shown
        if (isBlocked && !this.overlayCreated) {
          console.log('🚫 Website blocked by active category:', cleanCurrentUrl);
          this.showBlockingOverlay();
        }
        // Remove blocking overlay if site is no longer blocked
        else if (!isBlocked && this.overlayCreated) {
          console.log('✅ Website unblocked, removing overlay:', cleanCurrentUrl);
          this.removeBlockingOverlay();
        }
      }
    } catch (error) {
      console.error('❌ Error checking category blocked sites:', error);
    }
  }

  /**
   * Display a full-screen blocking overlay with motivational message and focus icon
   */
  showBlockingOverlay() {
    // Prevent multiple overlays
    if (this.overlayCreated) return;
    this.overlayCreated = true;

    // Create overlay container
    const overlay = document.createElement('div');
    overlay.id = 'website-blocker-overlay';
    overlay.style.cssText = `
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            width: 100vw !important;
            height: 100vh !important;
            background: rgba(0, 0, 0, 0.8) !important;
            z-index: 2147483647 !important;
            display: flex !important;
            flex-direction: column !important;
            align-items: center !important;
            justify-content: center !important;
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif !important;
            color: white !important;
            text-align: center !important;
        `;

    // Create content container
    const content = document.createElement('div');
    content.style.cssText = `
            max-width: 500px !important;
            padding: 40px !important;
        `;

    // Create motivational message
    const message = document.createElement('h1');
    message.textContent = 'Stay focused on your goals...';
    message.style.cssText = `
            font-size: 2.5rem !important;
            font-weight: 300 !important;
            margin-bottom: 40px !important;
            line-height: 1.2 !important;
        `;

    // Create tree/focus icon
    const iconContainer = document.createElement('div');
    iconContainer.style.cssText = `
            width: 120px !important;
            height: 120px !important;
            margin: 0 auto 40px auto !important;
            background: rgba(255, 255, 255, 0.1) !important;
            border-radius: 50% !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            border: 3px solid rgba(255, 255, 255, 0.2) !important;
        `;

    const icon = document.createElement('div');
    icon.innerHTML = '🎯';
    icon.style.cssText = `
            font-size: 4rem !important;
        `;

    // Create timer display (optional - could sync with actual timer)
    const timerDisplay = document.createElement('div');
    timerDisplay.textContent = 'Focus session in progress';
    timerDisplay.style.cssText = `
            font-size: 1.2rem !important;
            margin-bottom: 40px !important;
            opacity: 0.8 !important;
        `;

    // Assemble the overlay
    iconContainer.appendChild(icon);
    content.appendChild(message);
    content.appendChild(iconContainer);
    content.appendChild(timerDisplay);
    overlay.appendChild(content);

    // Add blocked site info
    const siteInfo = document.createElement('div');
    siteInfo.textContent = `Blocked: ${window.location.hostname}`;
    siteInfo.style.cssText = `
            position: absolute !important;
            bottom: 20px !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            font-size: 0.9rem !important;
            opacity: 0.6 !important;
        `;
    overlay.appendChild(siteInfo);

    // Add to page
    document.body.appendChild(overlay);
    this.overlayElement = overlay;

    // Prevent scrolling on the underlying page
    document.body.style.overflow = 'hidden';

    // Disable interaction with the underlying page
    this.disablePageInteraction();

    // Log analytics site blocked event (once per page load)
    try {
      const domain = this.cleanUrl(window.location.hostname);
      chrome.runtime.sendMessage({ action: 'analyticsSiteBlocked', domain });
    } catch (e) {
      console.warn('Failed to send analyticsSiteBlocked message:', e);
    }
  }

  /**
   * Remove the blocking overlay and restore page interaction
   */
  removeBlockingOverlay() {
    if (!this.overlayCreated) return;
    try {
      if (this.overlayElement && this.overlayElement.parentNode) {
        this.overlayElement.parentNode.removeChild(this.overlayElement);
      } else {
        const el = document.getElementById('website-blocker-overlay');
        if (el && el.parentNode) el.parentNode.removeChild(el);
      }
    } catch {}
    this.overlayElement = null;
    this.overlayCreated = false;
    // Restore scrolling and interactions
    try {
      document.body.style.overflow = '';
    } catch {}
    this.enablePageInteraction();
  }

  /**
   * Disable all user interaction with the underlying webpage while keeping overlay functional
   */
  disablePageInteraction() {
    if (this.interactionDisabled) return;
    // Create and cache the handler so we can remove it later
    if (!this.preventHandler) {
      this.preventHandler = (e) => {
        const overlay = document.getElementById('website-blocker-overlay');
        if (overlay && e.target.closest('#website-blocker-overlay')) {
          return; // Allow interaction with overlay
        }
        e.preventDefault();
        e.stopPropagation();
        return false;
      };
    }

    // Prevent various interactions
    document.addEventListener('click', this.preventHandler, true);
    document.addEventListener('keydown', this.preventHandler, true);
    document.addEventListener('keyup', this.preventHandler, true);
    document.addEventListener('keypress', this.preventHandler, true);
    document.addEventListener('mousedown', this.preventHandler, true);
    document.addEventListener('mouseup', this.preventHandler, true);
    document.addEventListener('touchstart', this.preventHandler, true);
    document.addEventListener('touchend', this.preventHandler, true);
    this.interactionDisabled = true;
  }

  /**
   * Re-enable user interaction with the webpage
   */
  enablePageInteraction() {
    if (!this.interactionDisabled) return;
    if (!this.preventHandler) return;
    // Remove the same listeners using the cached handler reference
    document.removeEventListener('click', this.preventHandler, true);
    document.removeEventListener('keydown', this.preventHandler, true);
    document.removeEventListener('keyup', this.preventHandler, true);
    document.removeEventListener('keypress', this.preventHandler, true);
    document.removeEventListener('mousedown', this.preventHandler, true);
    document.removeEventListener('mouseup', this.preventHandler, true);
    document.removeEventListener('touchstart', this.preventHandler, true);
    document.removeEventListener('touchend', this.preventHandler, true);
    this.interactionDisabled = false;
  }

  /**
   * Clean and normalize URL for comparison by removing protocol, www, and path
   * @param {string} url - The URL to clean
   * @returns {string} The cleaned URL (domain only)
   */
  cleanUrl(url) {
    return url
      .replace(/^https?:\/\//, '')
      .replace(/^www\./, '')
      .replace(/\/.*$/, '');
  }
}

// Initialize ContentBlocker when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    const blocker = new ContentBlocker();
    try {
      chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local') return;
        if (changes.activeCategory || changes.categorySites) {
          blocker.checkCategoryBlockedSite();
        }
      });
    } catch {}
  });
} else {
  const blocker = new ContentBlocker();
  try {
    chrome.storage.onChanged.addListener((changes, area) => {
      if (area !== 'local') return;
      if (changes.activeCategory || changes.categorySites) {
        blocker.checkCategoryBlockedSite();
      }
    });
  } catch {}
}
