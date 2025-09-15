/**
 * Bolt Blocker Chrome Extension - Cross-Component Messaging System
 *
 * Central message routing hub that coordinates communication between all
 * extension components (popup, dashboard, content scripts, background services).
 * Implements a scalable action-based architecture with service delegation.
 *
 * Architecture Pattern: Command Pattern + Service Delegation
 * - Actions define available operations as constants
 * - Message router dispatches actions to appropriate services
 * - Services handle business logic and return standardized responses
 * - Async/await pattern ensures proper response handling
 *
 * Communication Flow:
 * Component → chrome.runtime.sendMessage → handleMessage → Service → Response → Component
 *
 * Supported Components:
 * - Popup: Timer controls, quick actions, site management
 * - Dashboard: React interface with comprehensive management
 * - Content Scripts: Website blocking overlays and detection
 * - Background Services: Timer, analytics, categories, settings
 *
 * @author Bolt Blocker Development Team
 * @version 1.0.0
 */

// Service Layer Imports - Each service handles specific domain functionality
import * as categoriesService from './categories.service.js';      // Website blocking categories
import * as timerService from './timer.service.js';              // Pomodoro timer management
import * as settingsService from './settings.service.js';        // User preferences & configuration
import * as unifiedOrchestrator from './unified-orchestrator.js'; // Timer-blocking coordination
import * as analyticsService from './analytics.service.js';      // Session tracking & metrics
import { sendContactEmail, checkRateLimit } from '../shared/services/emailService.js'; // Contact functionality

/**
 * Action Constants - Defines all supported message types for type safety
 *
 * Organized by functional domain for maintainability. Each action constant
 * maps to a specific service operation with predictable input/output.
 *
 * Naming Convention: DOMAIN_OPERATION (e.g., TIMER_START, CATEGORY_ADD)
 * This provides clear action scoping and prevents naming conflicts.
 */
export const ACTIONS = {
  // ============================================================================
  // CATEGORY MANAGEMENT ACTIONS
  // Handle website blocking categories and site management
  // ============================================================================
  GET_CATEGORY_SITES: 'getCategorySites',          // Retrieve all categories with sites
  ADD_CATEGORY_SITE: 'addCategorySite',            // Add website to category
  REMOVE_CATEGORY_SITE: 'removeCategorySite',      // Remove website from category
  TOGGLE_CATEGORY_BLOCKING: 'toggleCategoryBlocking', // Enable/disable category
  DELETE_CATEGORY: 'deleteCategory',               // Delete entire category
  SAVE_CATEGORY_METADATA: 'saveCategoryMetadata',  // Update category name/icon
  GET_CATEGORY_METADATA: 'getCategoryMetadata',    // Get category display info
  GET_ACTIVE_CATEGORY: 'getActiveCategory',        // Get currently active category
  SET_ACTIVE_CATEGORY: 'setActiveCategory',        // Switch active category
  GET_ACTIVE_CATEGORY_SITES: 'getActiveCategorySites', // Get sites in active category
  MIGRATE_CATEGORY_DATA: 'migrateCategoryData',    // Migrate legacy data formats
  CATEGORIES_APPLY: 'categoriesApply',             // Apply category blocking
  CATEGORIES_RELEASE: 'categoriesRelease',         // Release category blocking

  // ============================================================================
  // TIMER MANAGEMENT ACTIONS
  // Handle Pomodoro timer operations and session management
  // ============================================================================
  TIMER_STARTED: 'timerStarted',                   // Start timer session
  TIMER_STOPPED: 'timerStopped',                   // Pause/stop timer
  TIMER_RESET: 'timerReset',                       // Reset timer to initial state
  TIMER_COMPLETE: 'timerComplete',                 // Handle timer completion
  SWITCH_SESSION: 'switchSession',                 // Change session type
  GET_TIMER_STATE: 'getTimerState',               // Get current timer state
  FOCUS_START: 'focusStart',                       // Start focus session
  FOCUS_STOP: 'focusStop',                         // Stop focus session

  // ============================================================================
  // ANALYTICS & TRACKING ACTIONS
  // Handle session tracking, productivity metrics, and historical data
  // ============================================================================
  ANALYTICS_LOG_START: 'analyticsLogStart',        // Log session start
  ANALYTICS_LOG_COMPLETE: 'analyticsLogComplete',  // Log session completion
  ANALYTICS_SITE_BLOCKED: 'analyticsSiteBlocked',  // Track blocked site visits
  ANALYTICS_GET_METRICS: 'analyticsGetMetrics',    // Get productivity metrics
  ANALYTICS_GET_WEEKLY: 'analyticsGetWeeklySeries', // Get weekly productivity data
  ANALYTICS_GET_HISTORY: 'analyticsGetHistory',    // Get session history
  ANALYTICS_DELETE_SESSION: 'analyticsDeleteSession', // Delete session record
  ANALYTICS_UPDATE_SESSION: 'analyticsUpdateSession', // Update session data

  // ============================================================================
  // SETTINGS & CONFIGURATION ACTIONS
  // Handle user preferences, unified mode, and extension settings
  // ============================================================================
  GET_UNIFIED_MODE: 'getUnifiedMode',              // Get unified mode status
  SET_UNIFIED_MODE: 'setUnifiedMode',              // Enable/disable unified mode
  GET_SETTINGS: 'getSettings',                     // Get all user settings
  SET_SETTINGS: 'setSettings',                     // Update user settings

  // ============================================================================
  // COMMUNICATION & SUPPORT ACTIONS
  // Handle user feedback and support communications
  // ============================================================================
  CONTACT_SEND_EMAIL: 'contactSendEmail',          // Send contact form email
};

/**
 * Main Message Handler for Chrome Extension Runtime Messages
 *
 * Central dispatcher that routes incoming messages to appropriate services
 * based on action type. Implements standardized error handling and response
 * formatting for consistent API behavior across all components.
 *
 * Message Format:
 * ```javascript
 * {
 *   action: 'TIMER_START',           // Action constant from ACTIONS
 *   ...additionalParams              // Action-specific parameters
 * }
 * ```
 *
 * Response Format:
 * ```javascript
 * {
 *   success: true|false,             // Operation success status
 *   data: any,                       // Response data (if successful)
 *   error: string,                   // Error message (if failed)
 *   timestamp: number                // Response timestamp
 * }
 * ```
 *
 * @param {Object} request - Message object with action and parameters
 * @param {Object} sender - Chrome message sender information
 * @param {Function} sendResponse - Callback for sending response
 * @returns {Promise<void>} Resolves when message processing completes
 * Routes messages from content scripts, popup, and dashboard to appropriate services
 * @param {Object} request - Message object containing action and payload data
 * @param {Object} sender - Sender information (tab, frame, etc.)
 * @param {Function} sendResponse - Callback function to send response back to sender
 */
export async function handleMessage(request, _sender, sendResponse) {
  try {
    switch (request.action) {
      // Category management cases
      case ACTIONS.GET_CATEGORY_SITES:
        const categorySites = await categoriesService.getCategorySites();
        sendResponse({ success: true, sites: categorySites });
        break;

      case ACTIONS.ADD_CATEGORY_SITE:
        await categoriesService.addCategorySite(
          request.url,
          request.categoryId
        );
        sendResponse({ success: true });
        break;

      case ACTIONS.REMOVE_CATEGORY_SITE:
        await categoriesService.removeCategorySite(
          request.url,
          request.categoryId
        );
        sendResponse({ success: true });
        break;

      case ACTIONS.TOGGLE_CATEGORY_BLOCKING:
        await categoriesService.toggleCategoryBlocking(
          request.categoryId,
          request.enabled
        );
        sendResponse({ success: true });
        break;

      case ACTIONS.DELETE_CATEGORY:
        await categoriesService.deleteCategory(request.categoryId);
        sendResponse({ success: true });
        break;

      case ACTIONS.SAVE_CATEGORY_METADATA:
        await categoriesService.saveCategoryMetadata(
          request.categoryId,
          request.metadata
        );
        sendResponse({ success: true });
        break;

      case ACTIONS.GET_CATEGORY_METADATA:
        const categoryMetadata = await categoriesService.getCategoryMetadata();
        sendResponse({ success: true, categories: categoryMetadata });
        break;

      case ACTIONS.GET_ACTIVE_CATEGORY:
        const activeCategory = await categoriesService.getActiveCategory();
        sendResponse({ success: true, activeCategory });
        break;

      case ACTIONS.SET_ACTIVE_CATEGORY:
        await categoriesService.setActiveCategory(request.categoryId);
        sendResponse({ success: true });
        break;

      case ACTIONS.GET_ACTIVE_CATEGORY_SITES:
        const activeCategorySites =
          await categoriesService.getActiveCategorySites();
        sendResponse({ success: true, sites: activeCategorySites });
        break;

      case ACTIONS.MIGRATE_CATEGORY_DATA:
        await categoriesService.migrateCategoryData();
        sendResponse({ success: true });
        break;

      // Timer management cases
      case ACTIONS.TIMER_STARTED:
        await timerService.handleTimerStart(request);
        sendResponse({ success: true });
        break;

      case ACTIONS.TIMER_STOPPED:
        await timerService.handleTimerStop();
        sendResponse({ success: true });
        break;

      case ACTIONS.TIMER_RESET:
        await timerService.handleTimerReset(request);
        sendResponse({ success: true });
        break;

      case ACTIONS.TIMER_COMPLETE:
        await timerService.handleTimerComplete(request);
        sendResponse({ success: true });
        break;

      case ACTIONS.SWITCH_SESSION:
        await timerService.handleSessionSwitch(request);
        sendResponse({ success: true });
        break;

      case ACTIONS.GET_TIMER_STATE:
        const timerState = await timerService.getTimerState();
        sendResponse({ success: true, timerState });
        break;

      // Analytics cases
      case ACTIONS.ANALYTICS_LOG_START:
        await analyticsService.logSessionStart({
          session: request.session,
          duration: request.duration,
        });
        sendResponse({ success: true });
        break;

      case ACTIONS.ANALYTICS_LOG_COMPLETE:
        await analyticsService.logSessionComplete({ session: request.session });
        sendResponse({ success: true });
        break;

      case ACTIONS.ANALYTICS_SITE_BLOCKED:
        await analyticsService.logSiteBlocked(request.domain);
        // Block Attempt Alerts feature removed. No notification generated here.
        sendResponse({ success: true });
        break;

      case ACTIONS.ANALYTICS_GET_METRICS:
        const metrics = await analyticsService.getMetrics();
        sendResponse(metrics);
        break;

      case ACTIONS.ANALYTICS_GET_WEEKLY:
        const weekly = await analyticsService.getWeeklySeries();
        sendResponse(weekly);
        break;

      case ACTIONS.ANALYTICS_GET_HISTORY:
        const history = await analyticsService.getSessionHistory({
          limit: request.limit || 20,
        });
        sendResponse(history);
        break;

      case ACTIONS.ANALYTICS_DELETE_SESSION:
        const deleteResult = await analyticsService.deleteSession(
          request.sessionId
        );
        sendResponse(deleteResult);
        break;

      case ACTIONS.ANALYTICS_UPDATE_SESSION:
        const updateResult = await analyticsService.updateSession(
          request.sessionId,
          request.updates
        );
        sendResponse(updateResult);
        break;

      // Contact/support
      case ACTIONS.CONTACT_SEND_EMAIL:
        try {
          // Check rate limiting to prevent spam
          const rateCheck = checkRateLimit();
          if (!rateCheck.allowed) {
            sendResponse({ 
              ok: false, 
              error: `Please wait ${rateCheck.remainingTime} seconds before sending another message.` 
            });
            break;
          }

          // Validate payload
          if (!request.payload) {
            sendResponse({ ok: false, error: 'Missing message data' });
            break;
          }

          // Send email via EmailJS
          const result = await sendContactEmail(request.payload);
          
          if (result.success) {
            sendResponse({ ok: true, message: 'Message sent successfully!' });
          } else {
            sendResponse({ ok: false, error: result.error });
          }
        } catch (error) {
          console.error('Contact email error:', error);
          sendResponse({ ok: false, error: 'Failed to send message. Please try again.' });
        }
        break;

      // Unified mode and settings cases
      case ACTIONS.GET_SETTINGS:
        const settings = await settingsService.getSettings();
        sendResponse({ success: true, settings });
        break;

      case ACTIONS.SET_SETTINGS:
        const oldSettings = await settingsService.getSettings();
        await settingsService.setSettings(request.settings);

        // Handle mode switch if unified mode changed
        if (
          oldSettings.unifiedModeEnabled !== request.settings.unifiedModeEnabled
        ) {
          await unifiedOrchestrator.handleModeSwitch(
            request.settings.unifiedModeEnabled
          );
        }
        sendResponse({ success: true });
        break;

      case ACTIONS.GET_UNIFIED_MODE:
        const unifiedMode = await settingsService.getUnifiedMode();
        sendResponse({ success: true, unifiedMode });
        break;

      case ACTIONS.SET_UNIFIED_MODE:
        const currentSettings = await settingsService.getSettings();
        await settingsService.setUnifiedMode(request.enabled);

        // Handle mode switch
        if (currentSettings.unifiedModeEnabled !== request.enabled) {
          await unifiedOrchestrator.handleModeSwitch(request.enabled);
        }
        sendResponse({ success: true });
        break;

      // Unified orchestrator cases
      case ACTIONS.FOCUS_START:
        await unifiedOrchestrator.handleFocusStart(request);
        sendResponse({ success: true });
        break;

      case ACTIONS.FOCUS_STOP:
        await unifiedOrchestrator.handleFocusStop();
        sendResponse({ success: true });
        break;

      case ACTIONS.CATEGORIES_APPLY:
        await unifiedOrchestrator.applyCategory(request.categoryId);
        sendResponse({ success: true });
        break;

      case ACTIONS.CATEGORIES_RELEASE:
        await unifiedOrchestrator.releaseCategory();
        sendResponse({ success: true });
        break;

      // Fallback for unrecognized actions
      default:
        sendResponse({ error: 'Unknown action' });
    }
  } catch (error) {
    // Log errors and send error response back to sender
    console.error('Background message handler error:', error);
    sendResponse({ error: error.message });
  }
}
