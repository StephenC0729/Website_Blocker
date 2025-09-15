/**
 * Bolt Blocker Chrome Extension - Storage Abstraction Layer
 *
 * Provides a clean interface to Chrome Storage API with error handling and default values.
 * Manages persistent data across extension contexts including timer state, user settings,
 * website categories, and analytics data.
 *
 * Storage Strategy:
 * - Uses Chrome Storage Local for fast access and offline functionality
 * - Implements error handling with fallback to empty objects
 * - Provides initialization for default configurations
 * - Supports both sync and local storage depending on data type
 *
 * Data Types Managed:
 * - timerState: Current Pomodoro timer configuration and state
 * - settings: User preferences and unified mode configuration
 * - categorySites: Website blocking categories and site lists
 * - analyticsData: Session history and productivity metrics
 *
 * @author Bolt Blocker Development Team
 * @version 1.0.0
 */

/**
 * Retrieve data from Chrome extension storage with error handling
 *
 * Abstracts Chrome Storage API to provide consistent error handling and
 * fallback behavior across the extension. Supports single keys, key arrays,
 * and key objects for flexible data retrieval.
 *
 * @param {string|string[]|Object} keys - Storage keys to retrieve
 *   - string: Single key ('timerState')
 *   - string[]: Multiple keys (['timerState', 'settings'])
 *   - Object: Keys with defaults ({ timerState: {}, settings: {} })
 * @returns {Promise<Object>} Retrieved data object with requested keys
 * @throws {Error} Returns empty object on storage access failure
 *
 * @example
 * const data = await get(['timerState', 'settings']);
 * const timer = await get('timerState');
 * const withDefaults = await get({ timerState: { isRunning: false } });
 */
export async function get(keys) {
  try {
    // Chrome Storage API returns a Promise that resolves to an object
    // containing the requested key-value pairs
    return await chrome.storage.local.get(keys);
  } catch (error) {
    console.error('❌ Chrome Storage retrieval failed:', error);
    // Return empty object to prevent null reference errors
    // Calling code should handle missing data gracefully
    return {};
  }
}

/**
 * Store data in Chrome extension storage with error handling
 *
 * Safely persists data to Chrome Storage with comprehensive error handling.
 * Automatically handles object serialization and provides logging for
 * debugging storage operations.
 *
 * @param {Object} data - Key-value pairs to store in Chrome Storage
 *   - Keys should be strings, values can be any JSON-serializable type
 *   - Objects are automatically serialized by Chrome Storage API
 * @returns {Promise<void>} Resolves when storage operation completes
 * @throws {Error} Logs error but doesn't throw to prevent app crashes
 *
 * @example
 * await set({ timerState: { isRunning: true, timeLeft: 1500 } });
 * await set({ settings: { unifiedModeEnabled: true } });
 */
export async function set(data) {
  try {
    // Chrome Storage API handles JSON serialization automatically
    // Data is persisted across browser sessions and extension restarts
    await chrome.storage.local.set(data);
  } catch (error) {
    console.error('❌ Chrome Storage write failed:', error);
    // Don't throw - storage failures shouldn't crash the extension
    // Extension continues with in-memory state until storage recovers
  }
}

/**
 * Initialize Chrome Storage with default extension configuration
 *
 * Sets up default values for new installations and ensures consistent
 * data structure across all extension components. Creates base configuration
 * for timer state, user settings, and extension behavior.
 *
 * Default Configuration:
 * - Timer: 25-minute Pomodoro with 5/15-minute breaks
 * - Settings: Unified mode disabled, notifications enabled
 * - Categories: No default blocking categories (user-created)
 * - Analytics: Empty session history
 *
 * @returns {Promise<void>} Resolves when initialization completes
 * @throws {Error} Logs initialization errors but doesn't prevent startup
 *
 * Data Structure:
 * ```javascript
 * {
 *   timerState: {
 *     isRunning: boolean,        // Timer active state
 *     currentSession: string,    // 'pomodoro', 'short-break', 'long-break'
 *     timeLeft: number,          // Remaining seconds
 *     totalTime: number,         // Total session duration
 *     startTimestamp: number,    // Session start time for sync
 *     sessionCount: number,      // Current session number
 *     pomodoroCount: number,     // Completed pomodoros today
 *     sessions: Object          // Session type configurations
 *   },
 *   settings: {
 *     unifiedModeEnabled: boolean,      // Auto-block during timer
 *     focusCategoryId: string,          // Active blocking category
 *     breakCategoryId: string,          // Break period category
 *     soundNotificationsEnabled: boolean, // Audio alerts
 *     notificationVolume: number        // Audio volume (0-100)
 *   }
 * }
 * ```
 */
export async function initializeStorage() {
  try {
    // Check for existing data to avoid overwriting user configurations
    const result = await chrome.storage.local.get(['timerState', 'settings']);

    // Initialize timer state if not present (new installation)
    if (!result.timerState) {
      await chrome.storage.local.set({
        timerState: {
          // Timer Control State
          isRunning: false,                    // Timer currently active
          currentSession: 'pomodoro',          // Default to focus session
          timeLeft: 25 * 60,                  // 25 minutes in seconds
          totalTime: 25 * 60,                 // Session duration for progress
          startTimestamp: null,                // UTC timestamp for sync
          sessionCount: 1,                     // Current session number
          pomodoroCount: 0,                    // Daily completed count

          // Session Type Definitions
          // Follows classic Pomodoro Technique timing recommendations
          sessions: {
            pomodoro: {
              duration: 25 * 60,              // 25-minute focus sessions
              label: 'Time to focus!'         // UI display text
            },
            'short-break': {
              duration: 5 * 60,               // 5-minute breaks between pomodoros
              label: 'Time for a short break!'
            },
            'long-break': {
              duration: 15 * 60,              // 15-minute break after 4 pomodoros
              label: 'Time for a long break!'
            },
            custom: {
              duration: 30 * 60,              // User-configurable session
              label: 'Custom timer session'
            },
          },
        },
      });
      console.log('✅ Timer state initialized with Pomodoro defaults');
    }

    // Initialize user settings if not present (new installation)
    if (!result.settings) {
      await chrome.storage.local.set({
        settings: {
          // Unified Mode Configuration
          unifiedModeEnabled: false,           // Disabled by default for new users
          focusCategoryId: 'general',          // Default blocking category
          breakCategoryId: null,               // No break blocking by default

          // Notification Preferences
          soundNotificationsEnabled: true,     // Audio alerts enabled
          notificationVolume: 70,              // 70% volume (0-100 scale)
        },
      });
      console.log('✅ Settings initialized with safe defaults');
    }

  } catch (error) {
    console.error('❌ Storage initialization failed:', error);
    // Extension continues with hardcoded defaults if storage fails
    // This ensures the extension remains functional even with storage issues
  }
}
