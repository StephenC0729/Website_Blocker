# Bolt Blocker - Sample Code Photography Guide 📸

This document provides a comprehensive list of key code files to photograph for documentation, presentation, or portfolio purposes. Files are organized by priority and technical complexity.

## **🏗️ CORE ARCHITECTURE (Must-Have)**

### 1. **`manifest.json`** (Root Directory)
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\manifest.json`
- **Lines**: 50 lines
- **Why Photograph**: Shows Chrome Extension V3 configuration, permissions, OAuth setup
- **Key Features**:
  - Service worker configuration
  - Content scripts setup
  - Firebase API permissions
  - OAuth2 client configuration
  - Host permissions for external APIs

### 2. **`src/background/index.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\index.js`
- **Lines**: 23 lines
- **Why Photograph**: Main extension entry point, lifecycle management
- **Key Features**:
  - Extension installation handling
  - Message routing setup
  - Storage initialization
  - Category data migration

### 3. **`src/background/messaging.js`** ⭐
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\messaging.js`
- **Lines**: 321 lines
- **Why Photograph**: Central communication hub between all extension components
- **Key Features**:
  - Cross-context messaging
  - Request routing
  - Async response handling
  - Service orchestration

## **⏰ TIMER & PRODUCTIVITY CORE**

### 4. **`src/popup/popup.js`** ⭐⭐
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\popup\popup.js`
- **Lines**: 863 lines
- **Why Photograph**: Complete Pomodoro timer implementation with advanced features
- **Key Features**:
  - Timer management class
  - Session switching (Pomodoro/Short Break/Long Break)
  - Chrome storage synchronization
  - Real-time UI updates
  - Cross-interface state management

### 5. **`src/background/timer.service.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\timer.service.js`
- **Lines to Photograph**: First 100-150 lines
- **Why Photograph**: Background timer logic with notifications and analytics
- **Key Features**:
  - Chrome notifications API
  - TTS audio notifications
  - Session completion handling
  - Analytics integration
  - Background timing precision

### 6. **`src/background/unified-orchestrator.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\unified-orchestrator.js`
- **Lines**: Full file
- **Why Photograph**: Coordinates timer sessions with automatic website blocking
- **Key Features**:
  - Timer-blocking integration
  - Session state management
  - Category switching automation
  - Unified mode coordination

## **🚫 WEBSITE BLOCKING SYSTEM**

### 7. **`src/content/content.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\content\content.js`
- **Lines**: Full file
- **Why Photograph**: Website blocking overlay implementation
- **Key Features**:
  - Full-screen blocking interface
  - Interaction prevention
  - Content script injection
  - Real-time blocking checks

### 8. **`src/background/categories.service.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\categories.service.js`
- **Lines to Photograph**: First 80 lines
- **Why Photograph**: Category-based website blocking management
- **Key Features**:
  - CRUD operations for categories
  - URL normalization
  - Storage management
  - Site validation

### 9. **`src/background/url-utils.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\url-utils.js`
- **Lines**: Full file
- **Why Photograph**: Domain cleaning and validation utilities
- **Key Features**:
  - URL normalization
  - Subdomain handling
  - Domain validation
  - Clean URL extraction

## **⚛️ REACT DASHBOARD (Advanced)**

### 10. **`src/react-dashboard/main.jsx`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\react-dashboard\main.jsx`
- **Lines**: Full file
- **Why Photograph**: React 19 entry point with global mount functions
- **Key Features**:
  - Component mounting system
  - Chrome extension integration
  - Global function exposure
  - React 19 patterns

### 11. **`src/react-dashboard/pages/Dashboard.jsx`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\react-dashboard\pages\Dashboard.jsx`
- **Lines to Photograph**: First 80 lines
- **Why Photograph**: Main productivity dashboard with timer integration
- **Key Features**:
  - React hooks usage
  - Real-time state management
  - Chrome messaging integration
  - Component composition

### 12. **`src/react-dashboard/pages/Blocklist.jsx`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\react-dashboard\pages\Blocklist.jsx`
- **Lines to Photograph**: First 80 lines
- **Why Photograph**: Category and website management interface
- **Key Features**:
  - Dynamic UI components
  - Category CRUD operations
  - Form handling
  - State management patterns

### 13. **`src/react-dashboard/components/Navigation.jsx`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\react-dashboard\components\Navigation.jsx`
- **Lines**: Full file
- **Why Photograph**: Sidebar navigation with authentication
- **Key Features**:
  - Dynamic navigation rendering
  - User authentication state
  - Component composition
  - Event handling

## **📊 ANALYTICS & SERVICES**

### 14. **`src/background/analytics.service.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\analytics.service.js`
- **Lines to Photograph**: First 60 lines
- **Why Photograph**: Session tracking and productivity metrics
- **Key Features**:
  - Data collection patterns
  - Chrome storage usage
  - Metrics calculation
  - Analytics data structure

### 15. **`src/dashboard/dashboard-main.js`** ⭐
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\dashboard\dashboard-main.js`
- **Lines**: 478 lines
- **Why Photograph**: React dashboard orchestration and Chrome integration
- **Key Features**:
  - Component mounting logic
  - Messaging utilities
  - Real-time updates
  - Chrome API integration

### 16. **`src/background/settings.service.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\background\settings.service.js`
- **Lines to Photograph**: First 50 lines
- **Why Photograph**: User preferences and configuration management
- **Key Features**:
  - Settings storage patterns
  - Default value handling
  - Configuration management
  - State persistence

## **☁️ CLOUD INTEGRATION (Optional)**

### 17. **`src/shared/services/firebase-config.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\shared\services\firebase-config.js`
- **Lines**: Full file
- **Why Photograph**: Firebase setup and authentication configuration
- **Key Features**:
  - Environment variable usage
  - OAuth2 configuration
  - Firebase initialization
  - Security configuration

### 18. **`src/shared/services/authService.js`**
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\src\shared\services\authService.js`
- **Lines to Photograph**: First 60 lines
- **Why Photograph**: Google authentication and user management
- **Key Features**:
  - OAuth2 implementation
  - Profile management
  - Authentication state
  - Error handling

## **🔧 BUILD & CONFIGURATION**

### 19. **`build.js`** (Root Directory)
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\build.js`
- **Lines**: Full file
- **Why Photograph**: Custom build system with environment variable injection
- **Key Features**:
  - File copying automation
  - Environment variable substitution
  - Production build process
  - Asset management

### 20. **`vite.config.mjs`** (Root Directory)
- **File Path**: `D:\steph\Downloads\Code\Local (VS Code)\Website_Blocker\vite.config.mjs`
- **Lines**: Full file
- **Why Photograph**: React build configuration for Chrome extension compatibility
- **Key Features**:
  - IIFE bundling configuration
  - React optimization
  - Chrome extension compatibility
  - Build customization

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