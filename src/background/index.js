/**
 * Bolt Blocker Chrome Extension - Background Service Worker
 *
 * Main entry point for the Chrome Extension using Manifest V3 service worker architecture.
 * This background script manages extension lifecycle, cross-component communication, and
 * coordinates all core services including timer management, website blocking, and analytics.
 *
 * Key Responsibilities:
 * - Extension installation and update handling
 * - Cross-context message routing between popup, content scripts, and dashboard
 * - Storage initialization and data migration
 * - Service worker lifecycle management
 *
 * Architecture Pattern: Service Worker + Message Passing
 * Chrome APIs Used: runtime, storage, tabs, notifications, identity, tts
 *
 * @author Bolt Blocker Development Team
 * @version 1.0.0
 */

import { initializeStorage } from './storage.js';
import { handleMessage } from './messaging.js';
import { migrateCategoryData } from './categories.service.js';

/**
 * Chrome Extension Installation/Update Event Handler
 *
 * Fired when the extension is first installed, updated to a new version,
 * or when Chrome is updated to a new version.
 *
 * Installation Flow:
 * 1. Initialize default storage values for new users
 * 2. Migrate existing data structures for updates
 * 3. Set up extension permissions and configuration
 *
 * @param {Object} details - Installation details from Chrome
 * @param {string} details.reason - Reason for installation ('install', 'update', 'chrome_update')
 * @param {string} details.previousVersion - Previous version (if update)
 */
chrome.runtime.onInstalled.addListener(async (details) => {
    console.log('🚀 Bolt Blocker extension installed/updated:', details.reason);

    try {
        // Initialize Chrome Storage with default values for new installations
        // Sets up timer state, settings, categories, and analytics structure
        await initializeStorage();
        console.log('✅ Storage initialization completed');

        // Migrate legacy data structures to new format for seamless updates
        // Converts old 'enabled' category system to new 'active' category system
        await migrateCategoryData();
        console.log('✅ Data migration completed');

    } catch (error) {
        console.error('❌ Extension initialization failed:', error);
        // Extension continues to function with default values
    }
});

/**
 * Cross-Component Message Handler
 *
 * Central communication hub for all extension components:
 * - Popup interface (timer controls, quick actions)
 * - Content scripts (website blocking overlays)
 * - Dashboard (React application)
 * - Background services (timer, analytics, storage)
 *
 * Message Flow Pattern:
 * Component → Background Script → Service → Response → Component
 *
 * @param {Object} request - Message object with action and parameters
 * @param {Object} sender - Information about the message sender
 * @param {Function} sendResponse - Callback function for async responses
 * @returns {boolean} True to indicate asynchronous response handling
 */
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Delegate to centralized message routing system
    // Handles timer operations, storage management, analytics, and blocking
    handleMessage(request, sender, sendResponse);

    // CRITICAL: Return true to maintain message channel for async responses
    // Without this, Chrome will close the message port before async operations complete
    return true;
});