# Bolt Blocker - Sample Code Photography Guide 📸

This document provides a comprehensive list of key code files to photograph for documentation, presentation, or portfolio purposes. Files are organized by priority and technical complexity.

## **🏗️ CORE ARCHITECTURE (Must-Have)**

### 1. **Chrome Extension Configuration & Permissions Setup**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\manifest.json`
- **Lines to Photograph**: Lines 1-50 (entire file)
- **Why Photograph**: Demonstrates modern Chrome Extension V3 architecture with comprehensive API integrations
- **What Makes This Code Special**:
  - **Manifest V3 Structure**: Shows latest Chrome Extension standard with service worker (not legacy background pages)
  - **OAuth2 Integration**: Real Google OAuth configuration with client_id and scopes for user authentication
  - **Security Configuration**: Content Security Policy demonstrating secure external API access
  - **Multi-API Permissions**: Firebase, EmailJS, and Google APIs integration in a single extension
  - **Production Configuration**: Real host permissions showing enterprise-level external service integration
- **Technical Highlights to Point Out**:
  - `"manifest_version": 3` - Modern extension standard
  - `"service_worker"` - Background processing architecture
  - `"oauth2"` section - Google authentication setup
  - `"host_permissions"` array - External API security configuration
  - `"content_security_policy"` - Security hardening for production

### 2. **Extension Lifecycle & Bootstrap Management**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\index.js`
- **Lines to Photograph**: Lines 1-85 (entire file with comprehensive JSDoc)
- **Why Photograph**: Clean, well-documented service worker entry point with professional error handling
- **What Makes This Code Special**:
  - **Professional JSDoc Documentation**: Complete header with architecture explanation and Chrome API usage
  - **Service Worker Pattern**: Modern Chrome Extension background script with proper lifecycle management
  - **Async Error Handling**: Graceful degradation with try-catch blocks and detailed logging
  - **Data Migration Logic**: Shows handling of extension updates and data structure changes
  - **Clean Architecture**: Separation of concerns with imported services and centralized message handling
- **Technical Highlights to Point Out**:
  - Comprehensive JSDoc header explaining service worker architecture
  - `chrome.runtime.onInstalled.addListener` - Extension lifecycle event handling
  - `async/await` pattern for modern JavaScript
  - `chrome.runtime.onMessage.addListener` with `return true` for async responses
  - Modular imports showing clean service layer separation

### 3. **Cross-Component Communication Hub** ⭐
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\messaging.js`
- **Lines to Photograph**: Lines 1-140 (header + ACTIONS constants + handleMessage start)
- **Why Photograph**: Sophisticated action-based messaging architecture with comprehensive service integration
- **What Makes This Code Special**:
  - **Command Pattern Implementation**: Clean action-based architecture with constants for type safety
  - **Service Layer Architecture**: Shows proper separation of concerns with multiple service imports
  - **Enterprise Documentation**: Professional JSDoc with message flow diagrams and API specifications
  - **Scalable Design**: Well-organized action constants grouped by functional domain
  - **Type Safety**: Constant-based actions prevent typos and improve maintainability
- **Technical Highlights to Point Out**:
  - Detailed JSDoc explaining Command Pattern + Service Delegation
  - ACTIONS object with organized constants (TIMER_, ANALYTICS_, CATEGORY_)
  - Service imports showing clean dependency injection
  - Message format documentation with request/response schemas
  - Cross-context communication flow explanation

## **⏰ TIMER & PRODUCTIVITY CORE**

### 4. **Advanced Pomodoro Timer with Real-Time Sync** ⭐⭐
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\popup\popup.js`
- **Lines to Photograph**: Lines 1-90 (class header + constructor with session definitions)
- **Why Photograph**: Production-ready Pomodoro implementation with enterprise-level state management
- **What Makes This Code Special**:
  - **Class-Based Architecture**: Modern ES6 class with comprehensive state management
  - **Pomodoro Technique Implementation**: Authentic 25-5-15 minute timing following productivity research
  - **Cross-Context Synchronization**: Real-time state sync between popup, dashboard, and background
  - **Professional Documentation**: Detailed JSDoc explaining timer architecture and Chrome integration
  - **State Persistence**: Chrome Storage integration for session continuity across browser restarts
- **Technical Highlights to Point Out**:
  - Comprehensive class JSDoc with Chrome Extension integration details
  - Session configuration object with duration calculations and UI labels
  - State variable initialization with detailed inline comments
  - Chrome Storage synchronization architecture explanation
  - Modern JavaScript patterns (async/await, destructuring, ES6 classes)

### 5. **Background Timer Service with Notifications**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\timer.service.js`
- **Lines to Photograph**: Lines 1-80 (header + playBackgroundAudioNotification function)
- **Why Photograph**: Sophisticated multi-layered notification system with fallback strategies
- **What Makes This Code Special**:
  - **Multi-Level Notification Strategy**: Chrome Notifications + TTS backup for reliability
  - **Graceful Degradation**: Comprehensive error handling with multiple fallback options
  - **User Preference Integration**: Respects user settings while providing defaults
  - **Chrome API Mastery**: Proper use of chrome.notifications and chrome.tts APIs
  - **Production Error Handling**: Real-world error scenarios with detailed logging
- **Technical Highlights to Point Out**:
  - Detailed service header explaining notification architecture
  - Multi-try notification strategy (icon → no icon → TTS backup)
  - User preference loading with fallback defaults
  - Chrome API error handling and resource URL resolution
  - Professional logging with emoji indicators for debugging

### 6. **Timer-Blocking Integration Orchestrator**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\unified-orchestrator.js`
- **Lines to Photograph**: Lines 1-60 (entire file - coordination logic)
- **Why Photograph**: Advanced system integration showing timer and blocking coordination
- **What Makes This Code Special**:
  - **System Integration Pattern**: Orchestrates multiple services (timer + blocking) seamlessly
  - **Event-Driven Architecture**: Responds to timer events to automatically manage blocking
  - **Business Logic Integration**: Translates user workflow (focus → block sites) into technical implementation
  - **State Management**: Coordinates complex state between timer sessions and website categories
  - **User Experience Design**: Invisible automation that enhances productivity workflow
- **Technical Highlights to Point Out**:
  - Service orchestration pattern between timer and blocking systems
  - Event handling for timer state changes
  - Category switching automation based on session types
  - Integration between background services without tight coupling
  - User workflow automation (unified mode implementation)

## **🚫 WEBSITE BLOCKING SYSTEM**

### 7. **Full-Screen Website Blocking Content Script**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\content\content.js`
- **Lines to Photograph**: Lines 1-140 (ContentBlocker class + checkCategoryBlockedSite method)
- **Why Photograph**: Advanced content script with sophisticated domain matching algorithms
- **What Makes This Code Special**:
  - **Content Script Architecture**: Injected into every webpage for real-time blocking
  - **Intelligent Domain Matching**: Handles exact matches, subdomains, and security edge cases
  - **DOM Manipulation**: Creates full-screen overlays that prevent all user interaction
  - **Security-Conscious Design**: Prevents domain spoofing attacks with careful URL validation
  - **Real-Time Communication**: Chrome messaging integration for dynamic blocking updates
- **Technical Highlights to Point Out**:
  - Comprehensive class JSDoc explaining content script injection
  - Domain matching algorithm with exact and subdomain support
  - Security considerations (prevents "malicious-example.com" matching "example.com")
  - Chrome messaging integration for real-time blocking status
  - State management for overlay creation and removal

### 8. **Category-Based Blocking Management System**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\categories.service.js`
- **Lines to Photograph**: Lines 1-80 (service header + core CRUD operations)
- **Why Photograph**: Clean service layer with comprehensive data management
- **What Makes This Code Special**:
  - **Service Layer Pattern**: Clean separation of data access from business logic
  - **URL Normalization**: Intelligent domain cleaning with protocol handling
  - **CRUD Operations**: Complete Create, Read, Update, Delete functionality
  - **Data Migration**: Handles legacy data format updates gracefully
  - **Chrome Storage Integration**: Persistent data management with error handling
- **Technical Highlights to Point Out**:
  - Service header JSDoc explaining category-based blocking architecture
  - Clean async/await patterns for Chrome Storage operations
  - URL normalization with cleanUrl utility integration
  - Error handling with fallback behaviors
  - Data structure design for category and site management

### 9. **URL Normalization & Domain Validation Utilities**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\url-utils.js`
- **Lines to Photograph**: Lines 1-60 (entire file - utility functions)
- **Why Photograph**: Essential utility functions with edge case handling for URL processing
- **What Makes This Code Special**:
  - **Robust URL Processing**: Handles various URL formats, protocols, and edge cases
  - **Security Focus**: Prevents common URL manipulation attacks
  - **www Normalization**: Treats "www.example.com" and "example.com" consistently
  - **Protocol Agnostic**: Works with http, https, and protocol-relative URLs
  - **Production-Ready**: Comprehensive error handling for malformed URLs
- **Technical Highlights to Point Out**:
  - URL parsing with native JavaScript URL constructor
  - Regular expressions for protocol detection and cleaning
  - www prefix normalization logic
  - Error handling for invalid URL formats
  - Utility function design for reusability across services

## **⚛️ REACT DASHBOARD (Advanced)**

### 10. **React 19 Application Entry Point & Component Mounting**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\react-dashboard\main.jsx`
- **Lines to Photograph**: Lines 1-80 (entire file - React entry point)
- **Why Photograph**: Modern React 19 integration with Chrome Extension architecture
- **What Makes This Code Special**:
  - **React 19 Features**: Uses latest React version with concurrent features
  - **Chrome Extension Integration**: Bridges React world with Chrome Extension APIs
  - **Global Function Exposure**: Makes React components accessible to Chrome Extension context
  - **Component Mounting Strategy**: Dynamic component loading for different dashboard sections
  - **Modern Build Integration**: Works with Vite and Chrome Extension manifest requirements
- **Technical Highlights to Point Out**:
  - React 19 import and usage patterns
  - Global function exposure for Chrome Extension integration
  - Component mounting system for different dashboard pages
  - Integration between React rendering and Chrome Extension context
  - Modern JavaScript module patterns

### 11. **Main Productivity Dashboard with Timer Integration**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\react-dashboard\pages\Dashboard.jsx`
- **Lines to Photograph**: Lines 1-140 (component header + utility functions + useState hooks)
- **Why Photograph**: Professional React component with comprehensive documentation and Chrome integration
- **What Makes This Code Special**:
  - **Modern React Patterns**: Uses React 19 hooks (useState, useEffect, useMemo, useCallback)
  - **Chrome Extension Integration**: Real-time messaging with background services
  - **Professional Documentation**: Comprehensive JSDoc with architecture explanation
  - **Utility Functions**: Well-documented helper functions with examples
  - **Performance Optimization**: Memoized calculations and stable function references
- **Technical Highlights to Point Out**:
  - Comprehensive React component JSDoc documentation
  - Modern React hooks with detailed inline comments
  - Chrome Extension messaging abstraction (send function)
  - Utility functions with JSDoc examples (formatHM, getCreditedDuration)
  - Performance patterns (useMemo, useCallback) with explanations

### 12. **Dynamic Blocklist Management Interface**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\react-dashboard\pages\Blocklist.jsx`
- **Lines to Photograph**: Lines 1-80 (component header + state management + core logic)
- **Why Photograph**: Advanced React component with complex state management and Chrome integration
- **What Makes This Code Special**:
  - **Complex State Management**: Multiple useState hooks coordinating category and site data
  - **Real-Time Updates**: Chrome messaging for live category updates
  - **Dynamic UI Generation**: Categories and sites rendered dynamically from state
  - **Form Handling**: Add/remove operations with optimistic updates
  - **Chrome Extension Integration**: Seamless communication with background services
- **Technical Highlights to Point Out**:
  - Multiple useState hooks for complex state management
  - Chrome messaging integration for real-time updates
  - Dynamic rendering patterns for categories and sites
  - Form handling with controlled components
  - React event handling and state updates

### 13. **Responsive Navigation with Authentication State**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\react-dashboard\components\Navigation.jsx`
- **Lines to Photograph**: Lines 1-100 (entire navigation component)
- **Why Photograph**: Professional navigation component with authentication integration
- **What Makes This Code Special**:
  - **Authentication Integration**: Dynamic navigation based on user login state
  - **Responsive Design**: Mobile-friendly navigation with proper accessibility
  - **Component Architecture**: Clean separation of navigation logic and presentation
  - **State-Driven Rendering**: Navigation items change based on authentication status
  - **Modern React Patterns**: Functional component with hooks and event handling
- **Technical Highlights to Point Out**:
  - Dynamic navigation rendering based on authentication state
  - React component composition and prop handling
  - Event handling for navigation interactions
  - Conditional rendering patterns for authenticated/unauthenticated states
  - Modern CSS-in-JS or className patterns for styling

## **📊 ANALYTICS & SERVICES**

### 14. **Session Analytics & Productivity Metrics Service**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\analytics.service.js`
- **Lines to Photograph**: Lines 1-60 (service header + core analytics functions)
- **Why Photograph**: Comprehensive analytics system with productivity metrics calculation
- **What Makes This Code Special**:
  - **Analytics Architecture**: Complete session tracking system for productivity metrics
  - **Data Structure Design**: Well-designed analytics data model for Chrome Storage
  - **Metrics Calculations**: Business logic for productivity insights and reporting
  - **Time-Based Analytics**: Session duration tracking with completion rates
  - **Chrome Storage Integration**: Persistent analytics data with performance optimization
- **Technical Highlights to Point Out**:
  - Analytics service architecture with comprehensive JSDoc
  - Session data structure design for productivity tracking
  - Metrics calculation algorithms for completion rates and time tracking
  - Chrome Storage integration for persistent analytics
  - Data aggregation patterns for weekly/monthly reporting

### 15. **React Dashboard Orchestration & Chrome Integration** ⭐
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\dashboard\dashboard-main.js`
- **Lines to Photograph**: Lines 1-100 (header + component mounting + Chrome messaging setup)
- **Why Photograph**: Sophisticated bridge between React world and Chrome Extension APIs
- **What Makes This Code Special**:
  - **React-Chrome Bridge**: Seamlessly connects React components with Chrome Extension background
  - **Component Orchestration**: Dynamic loading and mounting of React components
  - **Chrome Messaging Integration**: Real-time communication between dashboard and background services
  - **State Synchronization**: Keeps React state in sync with Chrome Extension state
  - **Production Architecture**: Handles complex integration between two different runtime environments
- **Technical Highlights to Point Out**:
  - React component mounting and orchestration system
  - Chrome Extension messaging bridge implementation
  - Real-time state synchronization patterns
  - Integration between React rendering and Chrome Extension context
  - Error handling for cross-context communication

### 16. **User Preferences & Configuration Management**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\settings.service.js`
- **Lines to Photograph**: Lines 1-50 (service header + core settings functions)
- **Why Photograph**: Clean settings management with comprehensive default handling
- **What Makes This Code Special**:
  - **Settings Architecture**: Clean separation of user preferences from application logic
  - **Default Value Strategy**: Comprehensive fallback system for missing or corrupted settings
  - **Type Safety**: Proper validation and type checking for user configuration
  - **Chrome Storage Integration**: Efficient settings persistence with error handling
  - **Migration Support**: Handles settings format changes across extension updates
- **Technical Highlights to Point Out**:
  - Settings service JSDoc with configuration management explanation
  - Default value handling with fallback strategies
  - Settings validation and type checking
  - Chrome Storage integration for persistent configuration
  - Settings migration logic for extension updates

## **☁️ CLOUD INTEGRATION (Optional)**

### 17. **Firebase Cloud Configuration & Environment Setup**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\shared\services\firebase-config.js`
- **Lines to Photograph**: Lines 1-60 (entire Firebase configuration)
- **Why Photograph**: Professional cloud service integration with environment management
- **What Makes This Code Special**:
  - **Cloud Integration**: Real Firebase configuration for production authentication
  - **Environment Management**: Proper use of environment variables for sensitive data
  - **Security Best Practices**: API keys and configuration handled securely
  - **OAuth2 Setup**: Complete Google OAuth integration configuration
  - **Production Ready**: Real cloud service configuration, not mock or demo setup
- **Technical Highlights to Point Out**:
  - Environment variable usage for sensitive configuration
  - Firebase SDK initialization with proper error handling
  - OAuth2 configuration for Google authentication
  - Security considerations for API key management
  - Cloud service integration patterns

### 18. **Google OAuth Authentication & User Management**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\shared\services\authService.js`
- **Lines to Photograph**: Lines 1-60 (authentication service header + core auth functions)
- **Why Photograph**: Complete OAuth2 implementation with production-level error handling
- **What Makes This Code Special**:
  - **OAuth2 Implementation**: Real Google OAuth integration, not simplified demo
  - **Authentication State Management**: Comprehensive user session handling
  - **Profile Management**: User data fetching and management from Google APIs
  - **Error Handling**: Production-level error scenarios and recovery strategies
  - **Chrome Extension OAuth**: Specialized OAuth flow for Chrome Extension environment
- **Technical Highlights to Point Out**:
  - OAuth2 flow implementation with Google APIs
  - Chrome Extension OAuth integration patterns
  - User authentication state management
  - Profile data fetching and caching
  - Authentication error handling and recovery

## **🔧 BUILD & CONFIGURATION**

### 19. **Custom Build System with Environment Injection**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\build.js`
- **Lines to Photograph**: Lines 1-80 (build system header + core build logic)
- **Why Photograph**: Professional build automation with environment variable injection
- **What Makes This Code Special**:
  - **Custom Build Pipeline**: Tailored build process for Chrome Extension requirements
  - **Environment Injection**: Secure handling of API keys and configuration during build
  - **Asset Management**: Automated copying and processing of extension assets
  - **Production Optimization**: Build-time optimizations for extension performance
  - **Development Workflow**: Streamlined development-to-production deployment process
- **Technical Highlights to Point Out**:
  - Custom build script with file processing automation
  - Environment variable injection for secure configuration
  - Asset copying and optimization logic
  - Chrome Extension specific build requirements
  - Production deployment preparation

### 20. **Vite Configuration for Chrome Extension Compatibility**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\vite.config.mjs`
- **Lines to Photograph**: Lines 1-40 (entire Vite configuration)
- **Why Photograph**: Advanced Vite configuration solving Chrome Extension + React integration challenges
- **What Makes This Code Special**:
  - **Chrome Extension Compatibility**: Specialized Vite config for extension environment
  - **IIFE Bundling**: Immediately Invoked Function Expression format required for extensions
  - **React Optimization**: Performance optimizations specific to Chrome Extension context
  - **Build System Integration**: Seamless integration between Vite and custom build pipeline
  - **Modern Tooling**: Uses latest build tools with Chrome Extension constraints
- **Technical Highlights to Point Out**:
  - Vite configuration with Chrome Extension specific settings
  - IIFE bundling format configuration for extension compatibility
  - React optimization settings for extension environment
  - Build output customization for Chrome Extension manifest
  - Integration between modern build tools and extension requirements

---

## **📸 Photography Priority Guide**

### **🔴 High Priority (Must Photograph):**
- Files 1-9 (Core Architecture + Timer + Blocking System)
- These demonstrate the fundamental Chrome extension patterns and core functionality

### **🟡 Medium Priority:**
- Files 10-16 (React Dashboard + Analytics)
- These show advanced React integration and analytics capabilities

### **🟢 Nice to Have:**
- Files 17-20 (Cloud Integration + Build System)
- These demonstrate production-ready deployment and cloud features

### **⭐ Complexity Indicators:**
- ⭐ = Advanced/Complex code patterns
- ⭐⭐ = Highly complex, production-ready implementations

---

## **📋 Photography Checklist**

### Before Photography:
- [ ] Ensure good lighting and screen clarity
- [ ] Set appropriate font size for readability
- [ ] Consider landscape orientation for wide code
- [ ] Focus on key function/class definitions
- [ ] Capture file headers and important comments

### What to Capture:
- [ ] File path and name clearly visible
- [ ] Key function signatures and class definitions
- [ ] Important comments explaining functionality
- [ ] Complex algorithms or patterns
- [ ] Integration points between components

### Key Code Patterns to Highlight:
- [ ] Chrome Extension API usage
- [ ] React hooks and modern patterns
- [ ] Async/await implementations
- [ ] Cross-context messaging
- [ ] Storage management
- [ ] Error handling patterns
- [ ] Service layer architecture

---

## **🎯 Technical Highlights for Documentation**

This codebase demonstrates:

1. **Modern Chrome Extension Development** (Manifest V3)
2. **React 19 Integration** with Chrome APIs
3. **Service Worker Architecture** with background processing
4. **Cross-Context Messaging** between components
5. **Real-Time State Synchronization** across interfaces
6. **Production Build Systems** with environment management
7. **Firebase Cloud Integration** with authentication
8. **Advanced Timer Logic** with notifications
9. **Content Script Injection** for website blocking
10. **Comprehensive Analytics** and data management

This represents **enterprise-level complexity** suitable for senior portfolios and capstone projects.

---

*Generated for Bolt Blocker Chrome Extension - A sophisticated productivity tool combining Pomodoro timers with intelligent website blocking.*