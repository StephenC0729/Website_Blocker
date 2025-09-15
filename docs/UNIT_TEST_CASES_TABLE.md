# Bolt Blocker - Comprehensive Unit Test Cases Table

| TCNO | Action | Input/Condition | Expected Output | Actual Output | Result |
|------|--------|----------------|----------------|---------------|---------|
| **Background Services - Timer Service (20 tests)** |
| TS01 | TimerService class instantiation | Create new TimerService instance | Timer initialized with default pomodoro session (25min), state variables set | | |
| TS02 | Session type switching | Switch from pomodoro to short-break | Session duration changes to 5min, UI updates, session type stored | | |
| TS03 | Timer start functionality | Click start on paused timer | Timer begins countdown, isRunning=true, interval established | | |
| TS04 | Timer pause functionality | Click pause on running timer | Timer pauses, isRunning=false, current time preserved | | |
| TS05 | Timer resume functionality | Click start on paused timer | Timer resumes from paused time, countdown continues | | |
| TS06 | Timer reset functionality | Click reset on active timer | Timer resets to full duration, isRunning=false, time display updates | | |
| TS07 | Time calculation logic | Timer runs for 30 seconds | timeLeft decreases by 30, progress calculated correctly | | |
| TS08 | Session completion detection | Timer reaches 00:00 | Session marked complete, completion handlers triggered | | |
| TS09 | Notification triggering | Timer completes session | playBackgroundAudioNotification called, Chrome notification API used | | |
| TS10 | Analytics integration | Session completes successfully | Analytics service receives session data with correct duration/type | | |
| TS11 | Chrome TTS API calls | Audio notification triggered | TTS speaks completion message with correct parameters | | |
| TS12 | Chrome notifications API | Notification system activated | System notification created with icon, title, message | | |
| TS13 | Timer persistence | Timer state changes | Current state saved to Chrome storage immediately | | |
| TS14 | Timer restoration | Extension startup with saved timer | Timer state restored from storage, UI synchronized | | |
| TS15 | Session count increment | Complete pomodoro session | sessionCount incremented, pomodoroCount updated appropriately | | |
| TS16 | Pomodoro count tracking | Complete multiple pomodoros | pomodoroCount tracks completed work sessions accurately | | |
| TS17 | Long break scheduling | Complete 4th pomodoro | Next session automatically set to long-break (15min) | | |
| TS18 | Timer interval management | Start/stop timer multiple times | setInterval/clearInterval managed properly, no memory leaks | | |
| TS19 | Background sync messaging | Timer state changes | Message sent to all contexts (popup, dashboard) for sync | | |
| TS20 | Notification error handling | Notification API fails | Fallback mechanisms used (TTS-only), error logged gracefully | | |
| **Background Services - Categories Service (24 tests)** |
| CS01 | getCategorySites() success | Call with existing data | Returns stored category sites object correctly | | |
| CS02 | getCategorySites() empty | Call with no stored data | Returns empty object {}, no errors thrown | | |
| CS03 | getCategorySites() error | Storage API throws error | Error caught, empty object returned, error logged | | |
| CS04 | addCategorySite() success | Add "facebook.com" to "social" | URL cleaned, added to sites array, storage updated | | |
| CS05 | addCategorySite() duplicate | Add existing URL to category | Duplicate prevented, sites array unchanged, no error | | |
| CS06 | addCategorySite() new category | Add site to non-existent category | New category created with sites array, site added | | |
| CS07 | addCategorySite() URL cleaning | Add "https://www.facebook.com/path" | URL cleaned to "facebook.com" before storage | | |
| CS08 | removeCategorySite() success | Remove existing site from category | Site removed from array, storage updated | | |
| CS09 | removeCategorySite() non-existent URL | Remove URL not in category | No error, sites array unchanged | | |
| CS10 | removeCategorySite() non-existent category | Remove from non-existent category | No error, storage unchanged | | |
| CS11 | toggleCategoryBlocking() enable | Set category enabled=true | Category.enabled set to true, storage updated | | |
| CS12 | toggleCategoryBlocking() disable | Set category enabled=false | Category.enabled set to false, blocking stops | | |
| CS13 | toggleCategoryBlocking() non-existent | Toggle non-existent category | No error, storage unchanged | | |
| CS14 | deleteCategory() success | Delete existing category with sites | Category and all sites removed from storage | | |
| CS15 | deleteCategory() non-existent | Delete non-existent category | No error, storage unchanged | | |
| CS16 | deleteCategory() metadata cleanup | Delete category with metadata | Both category sites and metadata removed | | |
| CS17 | getCategoryMetadata() success | Get existing metadata | Returns stored metadata object | | |
| CS18 | getCategoryMetadata() defaults | Get with no stored metadata | Returns empty object with defaults | | |
| CS19 | setActiveCategory() success | Set valid category as active | activeCategory stored, blocking rules updated | | |
| CS20 | setActiveCategory() validation | Set invalid category ID | Error handled, activeCategory unchanged | | |
| CS21 | migrateCategoryData() old format | Storage has old enabled system | Data migrated to new active category system | | |
| CS22 | migrateCategoryData() already migrated | Storage already uses new format | No changes made, migration skipped | | |
| CS23 | Category storage persistence | Multiple category operations | All changes persisted correctly to Chrome storage | | |
| CS24 | Storage error handling | Chrome storage fails during operation | Errors caught gracefully, user notified appropriately | | |
| **Background Services - Analytics Service (17 tests)** |
| AS01 | trackSession() record | Complete 25min pomodoro | Session recorded with correct timestamp, duration, type | | |
| AS02 | trackSession() daily update | Complete session on new day | Daily metrics updated, byDay object contains new entry | | |
| AS03 | trackSession() validation | Invalid session data | Invalid sessions rejected, error logged | | |
| AS04 | getAnalytics() retrieval | Request analytics data | Returns stored analytics with sessions and byDay data | | |
| AS05 | getAnalytics() empty | No analytics data stored | Returns default structure: {sessions: [], byDay: {}} | | |
| AS06 | saveAnalytics() persistence | Save analytics data | Data correctly stored in Chrome storage | | |
| AS07 | ensureDay() new day | Access date not in byDay | New day entry created with default values | | |
| AS08 | ensureDay() existing day | Access existing date | Existing day data returned unchanged | | |
| AS09 | pruneData() session limit | Store 1001st session | Oldest session removed, only last 1000 retained | | |
| AS10 | pruneData() daily cleanup | Data older than 180 days | Old daily entries removed from byDay object | | |
| AS11 | Daily statistics calculation | Multiple sessions in one day | Total focus time, session count calculated correctly | | |
| AS12 | Focus time aggregation | Sessions of different types | Only pomodoro sessions counted toward focus time | | |
| AS13 | Session completion rate | Mix of complete/incomplete sessions | Completion percentage calculated accurately | | |
| AS14 | Data structure validation | Corrupted analytics data | Invalid data cleaned up, structure restored | | |
| AS15 | Timestamp handling | Sessions across time zones | Timestamps handled consistently, dates calculated correctly | | |
| AS16 | Analytics broadcast | Analytics data changes | Messages sent to UI components for real-time updates | | |
| AS17 | Corrupted data recovery | Invalid analytics in storage | Data sanitized, defaults applied, system continues functioning | | |
| **Background Services - Settings Service (15 tests)** |
| SS01 | getSettings() defaults | No settings in storage | Returns complete default settings object | | |
| SS02 | getSettings() merge | Partial settings in storage | Existing settings merged with defaults | | |
| SS03 | getSettings() error | Storage error during get | Error handled, defaults returned | | |
| SS04 | setSettings() success | Update notification preferences | Settings merged and saved to storage | | |
| SS05 | setSettings() partial | Update only unified mode setting | Only specified settings updated, others preserved | | |
| SS06 | setSettings() validation | Invalid setting values | Invalid values rejected or sanitized | | |
| SS07 | Unified mode configuration | Toggle unified mode on/off | unifiedModeEnabled setting saved correctly | | |
| SS08 | Notification preferences | Update sound/volume settings | Notification settings saved and applied | | |
| SS09 | Dark mode setting | Toggle dark mode | darkModeEnabled setting persisted | | |
| SS10 | Category assignment | Set focus/break categories | focusCategoryId and breakCategoryId validated and saved | | |
| SS11 | Sound notification settings | Enable/disable notifications | soundNotificationsEnabled setting controls audio | | |
| SS12 | Volume control settings | Set notification volume | notificationVolume setting between 0-100 | | |
| SS13 | Sync preferences | Enable/disable cloud sync | syncEnabled setting controls Firebase sync | | |
| SS14 | Settings persistence | Multiple setting changes | All settings changes saved to storage | | |
| SS15 | Default value fallbacks | Corrupted settings in storage | Invalid settings replaced with defaults | | |
| **Background Services - Unified Orchestrator (9 tests)** |
| UO01 | Timer-category integration init | Initialize with unified mode on | Focus category retrieved and ready for activation | | |
| UO02 | Category switching on start | Start timer with unified mode | Focus category automatically activated, sites blocked | | |
| UO03 | Focus category application | Timer starts pomodoro session | Configured focus category sites become active | | |
| UO04 | Break category application | Timer starts break session | Break category applied (if configured) or focus disabled | | |
| UO05 | Category restoration on stop | Stop timer manually | Previous category state restored or blocking disabled | | |
| UO06 | Component synchronization | Timer/category state changes | All components notified of state changes | | |
| UO07 | Unified mode validation | Settings missing required categories | Error handled gracefully, unified mode disabled | | |
| UO08 | Missing category handling | Configured category doesn't exist | Fallback behavior, user notified of missing category | | |
| UO09 | Enable/disable functionality | Toggle unified mode setting | Integration activated/deactivated accordingly | | |
| **Background Services - Storage Service (9 tests)** |
| ST01 | get() success | Request existing keys | Returns stored values correctly | | |
| ST02 | get() empty keys | Request non-existent keys | Returns empty object, no errors | | |
| ST03 | get() Chrome error | Chrome storage API fails | Error caught, empty object returned | | |
| ST04 | set() success | Store data object | Data saved to Chrome storage | | |
| ST05 | set() validation | Invalid data types | Data validated before storage | | |
| ST06 | set() Chrome error | Chrome storage API fails during save | Error caught and logged appropriately | | |
| ST07 | Default initialization | First extension run | Default values initialized in storage | | |
| ST08 | Storage listener setup | Register for storage changes | Listener attached, changes detected | | |
| ST09 | Error logging | Storage operation failures | Errors logged with appropriate detail level | | |
| **Background Services - Messaging Service (9 tests)** |
| MS01 | Message routing | Various action types | Messages routed to correct handler functions | | |
| MS02 | Action validation | Valid/invalid action names | Valid actions processed, invalid rejected | | |
| MS03 | Response formatting | Handler returns data | Responses formatted consistently with success/error structure | | |
| MS04 | Error response handling | Handler throws error | Error caught, formatted error response sent | | |
| MS05 | Cross-context communication | Messages from popup/dashboard/content | All contexts handled, responses sent correctly | | |
| MS06 | Message sender validation | Sender information | Sender context identified and validated | | |
| MS07 | Async response handling | Handlers return promises | Async responses handled correctly with sendResponse | | |
| MS08 | Invalid message handling | Malformed message objects | Invalid messages rejected gracefully | | |
| MS09 | Chrome runtime errors | Runtime.lastError during messaging | Runtime errors caught and handled | | |
| **Utility Functions - URL Utils (10 tests)** |
| UU01 | cleanUrl() HTTPS removal | "https://facebook.com" | Returns "facebook.com" | | |
| UU02 | cleanUrl() HTTP removal | "http://facebook.com" | Returns "facebook.com" | | |
| UU03 | cleanUrl() www removal | "www.facebook.com" | Returns "facebook.com" | | |
| UU04 | cleanUrl() path stripping | "facebook.com/path/to/page" | Returns "facebook.com" | | |
| UU05 | cleanUrl() query removal | "facebook.com?param=value" | Returns "facebook.com" | | |
| UU06 | cleanUrl() hash removal | "facebook.com#section" | Returns "facebook.com" | | |
| UU07 | cleanUrl() empty string | "" | Returns "" without error | | |
| UU08 | cleanUrl() malformed URL | "not-a-url" | Returns cleaned string or handles gracefully | | |
| UU09 | cleanUrl() subdomain preservation | "m.facebook.com" | Returns "m.facebook.com" (subdomain kept) | | |
| UU10 | URL normalization consistency | Multiple formats of same URL | All variations return identical result | | |
| **Utility Functions - Dashboard Utils (10 tests)** |
| DU01 | escapeHtml() basic | "Hello <world>" | Returns "Hello &lt;world&gt;" | | |
| DU02 | escapeHtml() ampersand | "Tom & Jerry" | Returns "Tom &amp; Jerry" | | |
| DU03 | escapeHtml() quotes | 'Say "hello"' | Returns "Say &quot;hello&quot;" | | |
| DU04 | escapeHtml() spaces | "Hello world" | Returns "Hello&nbsp;world" | | |
| DU05 | escapeHtml() empty | "" | Returns "" without error | | |
| DU06 | sendMessagePromise() success | Valid message object | Promise resolves with response | | |
| DU07 | sendMessagePromise() Chrome error | Runtime.lastError occurs | Promise rejects with error | | |
| DU08 | sendMessagePromise() timeout | No response from background | Promise handles timeout appropriately | | |
| DU09 | sendMessagePromise() rejection | Background sends error response | Promise rejects with error details | | |
| DU10 | normalizeDomain() valid | "example.com" | Returns normalized domain string | | |
| **Content Script - Content Blocker (14 tests)** |
| CB01 | ContentBlocker initialization | Load on any webpage | ContentBlocker instance created, init() called | | |
| CB02 | Site blocking detection | Current URL in blocked sites | checkCategoryBlockedSite() identifies block requirement | | |
| CB03 | URL matching exact | Visit "facebook.com" (exact match) | Site identified as blocked, overlay triggered | | |
| CB04 | URL matching subdomain | Visit "m.facebook.com" | Subdomain correctly matched against "facebook.com" rule | | |
| CB05 | Subdomain logic | "facebook.com" blocks "*.facebook.com" | Subdomain pattern matching works correctly | | |
| CB06 | Wildcard patterns | Complex URL patterns | Pattern matching handles wildcards appropriately | | |
| CB07 | Overlay creation | Blocked site detected | Full-screen overlay element created and injected | | |
| CB08 | Overlay styling | Overlay displayed | Overlay positioned correctly, covers entire viewport | | |
| CB09 | Event listener attachment | Overlay created | Click/key event listeners attached to prevent interaction | | |
| CB10 | User interaction prevention | User tries to interact with page | All clicks, keys, scrolling blocked effectively | | |
| CB11 | Overlay removal | Site unblocked via settings | Overlay element removed from DOM completely | | |
| CB12 | Background communication | Check blocking status | Message sent to background, response handled | | |
| CB13 | DOM manipulation errors | DOM modification fails | Errors caught gracefully, fallback behavior | | |
| CB14 | Multiple overlay prevention | Multiple block checks | Only one overlay created, duplicates prevented | | |
| **Popup Interface - Pomodoro Timer (16 tests)** |
| PT01 | PomodoroTimer initialization | Popup opens | Timer class instantiated, UI elements found and bound | | |
| PT02 | Timer UI synchronization | Background timer active | Popup displays current timer state accurately | | |
| PT03 | Session tab switching | Click on different session tabs | Active tab changes, timer duration updates | | |
| PT04 | Start button handling | Click start on stopped timer | Button changes to pause, timer starts, background notified | | |
| PT05 | Pause button handling | Click pause on running timer | Button changes to start, timer pauses, state saved | | |
| PT06 | Reset button handling | Click reset on any timer | Timer resets to full duration, UI updates | | |
| PT07 | Time display formatting | Timer runs | Display shows MM:SS format, updates every second | | |
| PT08 | Progress bar calculation | Timer counts down | Progress percentage calculated correctly | | |
| PT09 | Progress bar updates | Timer active | Progress bar visual updates smoothly | | |
| PT10 | Unified mode toggle | Toggle unified mode checkbox | Setting saved, background notified, UI feedback | | |
| PT11 | Background messaging | Send messages to background | Messages sent correctly, responses handled | | |
| PT12 | Storage listener updates | Background changes timer | Storage listener detects changes, UI updates | | |
| PT13 | Session completion | Timer reaches zero | Completion handled, session type switches | | |
| PT14 | Timer state persistence | Close/reopen popup | Timer state maintained, UI reflects current state | | |
| PT15 | UI responsiveness | Rapid user interactions | Interface responds appropriately to quick actions | | |
| PT16 | Chrome API failures | API calls fail | Errors handled gracefully, user feedback provided | | |
| **Popup Interface - UI Helper Functions (7 tests)** |
| PH01 | formatTime() standard | formatTime(1500) | Returns "25:00" | | |
| PH02 | formatTime() zero padding | formatTime(305) | Returns "05:05" | | |
| PH03 | formatTime() edge cases | formatTime(0), formatTime(-1) | Handles edge cases without errors | | |
| PH04 | Progress calculation | calculateProgress(300, 1500) | Returns correct percentage (20%) | | |
| PH05 | Button state management | setButtonState("pause") | Button text/class updated appropriately | | |
| PH06 | Tab switching | switchActiveTab("short-break") | Tab classes updated, only one active | | |
| PH07 | Visual feedback | User interactions | Visual feedback provided for all actions | | |
| **React Dashboard - Navigation Component (12 tests)** |
| NV01 | Navigation rendering | Component mounts | Navigation renders with all menu items | | |
| NV02 | Navigation state | State initialization | Initial state set correctly (page, dropdowns) | | |
| NV03 | Page routing | Click navigation item | Page changes, URL updates, active item highlighted | | |
| NV04 | Help dropdown | Click help dropdown | Dropdown opens/closes, items visible | | |
| NV05 | Guest dropdown | Click guest dropdown | User menu opens with auth options | | |
| NV06 | Active page from hash | URL has #summary | Active page detected from URL hash | | |
| NV07 | Active page from localStorage | Saved page preference | Page restored from localStorage | | |
| NV08 | Page navigation updates | Navigate between pages | localStorage updated, UI reflects changes | | |
| NV09 | Auth state display | User logged in/out | User display name and email updated | | |
| NV10 | Nav link clicks | Click nav links | Proper navigation and state management | | |
| NV11 | Outside click detection | Click outside dropdowns | Dropdowns close automatically | | |
| NV12 | Component cleanup | Component unmounts | Event listeners removed, no memory leaks | | |
| **React Dashboard - Dashboard Page (7 tests)** |
| DH01 | Dashboard rendering | Component loads | Dashboard renders with timer display | | |
| DH02 | Timer integration | Active timer in background | Timer display syncs with background state | | |
| DH03 | Real-time updates | Timer state changes | UI updates automatically when timer changes | | |
| DH04 | Quick action buttons | Click timer controls | Actions trigger background timer operations | | |
| DH05 | Component state | State management | Local component state managed correctly | | |
| DH06 | Props handling | Props passed to component | Props processed and used appropriately | | |
| DH07 | Error boundaries | Component errors | Error boundary catches and handles errors | | |
| **React Dashboard - Summary Page (10 tests)** |
| SU01 | Summary rendering | Component loads | Summary page renders with analytics section | | |
| SU02 | Analytics data fetching | Request analytics | Data fetched from background service | | |
| SU03 | Chart.js integration | Data available | Charts render with session data | | |
| SU04 | Chart data preparation | Process analytics | Data formatted correctly for charts | | |
| SU05 | Date filtering | Select date range | Chart updates to show filtered data | | |
| SU06 | Session statistics | Calculate metrics | Statistics computed correctly (total time, sessions) | | |
| SU07 | Data visualization | Chart updates | Visual updates when data changes | | |
| SU08 | Empty data handling | No analytics data | Empty state displayed appropriately | | |
| SU09 | Loading state | Data being fetched | Loading indicators shown during fetch | | |
| SU10 | Chart error handling | Chart.js failures | Chart errors handled, fallback displayed | | |
| **React Dashboard - Blocklist Page (11 tests)** |
| BL01 | Blocklist rendering | Component loads | Blocklist page renders with categories | | |
| BL02 | Category creation | Create new category form | Form validates, category created successfully | | |
| BL03 | Category editing | Edit existing category | Category name/icon updated, changes saved | | |
| BL04 | Category deletion | Delete category | Category removed, confirmation dialog shown | | |
| BL05 | Site addition | Add website to category | Site added to category, URL validated | | |
| BL06 | Site removal | Remove site from category | Site removed from category list | | |
| BL07 | Category metadata | Icon selection, naming | Metadata saved with category | | |
| BL08 | Icon selection | Choose category icon | Icon picker works, selection saved | | |
| BL09 | Form validation | Invalid inputs | Validation messages shown, submission prevented | | |
| BL10 | Bulk operations | Select multiple items | Bulk delete/edit operations work | | |
| BL11 | Background sync | Changes made | Changes synchronized with background service | | |
| **React Dashboard - Settings Page (10 tests)** |
| SE01 | Settings rendering | Component loads | Settings page renders with all options | | |
| SE02 | Settings form | Load current settings | Form populated with existing settings | | |
| SE03 | Unified mode config | Toggle unified mode | Setting updates, categories selection enabled/disabled | | |
| SE04 | Notification preferences | Update notification settings | Sound/volume settings saved | | |
| SE05 | Dark mode toggle | Toggle dark mode | Theme changes immediately, setting saved | | |
| SE06 | Form validation | Invalid setting values | Validation prevents invalid saves | | |
| SE07 | Settings persistence | Save settings | Changes saved to background service | | |
| SE08 | Real-time preview | Change settings | UI provides immediate feedback | | |
| SE09 | Invalid settings handling | Corrupted settings | Invalid settings handled gracefully | | |
| SE10 | Reset to defaults | Reset button clicked | Settings restored to default values | | |
| **React Dashboard - Account Page (10 tests)** |
| AC01 | Account rendering | Component loads | Account page renders with auth options | | |
| AC02 | Firebase integration | Firebase initialized | Firebase auth service available | | |
| AC03 | User profile display | User logged in | Profile information displayed correctly | | |
| AC04 | Sign in functionality | Click sign in | Google OAuth flow initiated | | |
| AC05 | Sign out functionality | Click sign out | User signed out, UI reverts to guest | | |
| AC06 | OAuth2 flow | Complete authentication | Auth token received, user profile loaded | | |
| AC07 | User data management | Profile updates | User data saved to Firebase | | |
| AC08 | Auth state changes | Login/logout events | UI updates based on auth state | | |
| AC09 | Auth failure handling | Authentication fails | Error messages displayed, graceful fallback | | |
| AC10 | Profile updates | Change user information | Profile changes saved and reflected | | |
| **React Dashboard - Contact Page (10 tests)** |
| CO01 | Contact rendering | Component loads | Contact page renders with form | | |
| CO02 | Form validation | Submit empty form | Validation errors displayed | | |
| CO03 | Required fields | Missing required data | Specific field errors shown | | |
| CO04 | Email validation | Invalid email format | Email format validation works | | |
| CO05 | Form submission | Valid form data | EmailJS API called with form data | | |
| CO06 | EmailJS integration | Send email request | Email service receives data correctly | | |
| CO07 | Success message | Email sent successfully | Success message displayed, form reset | | |
| CO08 | Error handling | EmailJS fails | Error message displayed, form not reset | | |
| CO09 | Rate limiting | Multiple submissions | Rate limiting prevents spam submissions | | |
| CO10 | Form reset | After successful submission | Form fields cleared, ready for new input | | |
| **React Dashboard - FAQ & About Pages (5 tests)** |
| FA01 | FAQ rendering | Component loads | FAQ page renders with questions | | |
| FA02 | Accordion functionality | Click FAQ items | Accordion opens/closes questions | | |
| FA03 | Content display | FAQ content | All FAQ content displays correctly | | |
| FA04 | About page rendering | Navigate to About | About page renders with app information | | |
| FA05 | Responsive layout | Various screen sizes | Pages adapt to different screen sizes | | |
| **Shared Services - Email Service (10 tests)** |
| ES01 | sendContactEmail() success | Valid form data | Email sent successfully via EmailJS | | |
| ES02 | Form validation | Missing required fields | Validation error thrown for missing fields | | |
| ES03 | Missing fields handling | Incomplete form data | Error message specifies missing fields | | |
| ES04 | EmailJS API integration | API call made | EmailJS service called with correct parameters | | |
| ES05 | Template parameters | Form data mapping | Form data mapped correctly to email template | | |
| ES06 | Network error handling | EmailJS API fails | Network errors caught and handled | | |
| ES07 | Rate limiting | Multiple rapid requests | Rate limiting prevents abuse | | |
| ES08 | Retry logic | Temporary failures | Failed requests retried appropriately | | |
| ES09 | Configuration validation | Invalid EmailJS config | Configuration errors detected and reported | | |
| ES10 | Error message formatting | Various error types | Error messages formatted consistently | | |
| **Shared Services - Firebase Services (10 tests)** |
| FS01 | Firebase initialization | Initialize Firebase | Firebase services initialized correctly | | |
| FS02 | Authentication functions | Auth operations | Sign in/out functions work correctly | | |
| FS03 | Firestore integration | Database operations | Firestore read/write operations succeed | | |
| FS04 | OAuth2 token handling | Token management | OAuth tokens stored and refreshed | | |
| FS05 | User session management | Session state | User sessions maintained across browser sessions | | |
| FS06 | Database read operations | Fetch user data | Data retrieved from Firestore correctly | | |
| FS07 | Database write operations | Save user data | Data written to Firestore successfully | | |
| FS08 | Real-time listeners | Data changes | Real-time updates received and processed | | |
| FS09 | Connection monitoring | Network status | Connection state monitored and reported | | |
| FS10 | Network error handling | Offline scenarios | Network errors handled gracefully | | |
| **Shared Services - Sync Service (12 tests)** |
| SY01 | Sync initialization | Service startup | Sync service initializes with proper state | | |
| SY02 | Local storage sync | Local changes made | Local changes detected and queued for sync | | |
| SY03 | Firestore bidirectional | Remote changes | Remote changes pulled and applied locally | | |
| SY04 | Conflict resolution | Simultaneous changes | Conflicts resolved using timestamp precedence | | |
| SY05 | Connection management | Network state changes | Connection state tracked and managed | | |
| SY06 | Debounced updates | Rapid changes | Multiple rapid changes debounced appropriately | | |
| SY07 | Sync path configuration | Different data types | Different sync paths handled correctly | | |
| SY08 | User auth integration | Auth state changes | Sync activated/deactivated based on auth | | |
| SY09 | Data stamping | Data modifications | updatedAt timestamps applied to all changes | | |
| SY10 | Sync error handling | Sync failures | Sync errors handled, retry logic applied | | |
| SY11 | Offline mode | No network connection | Offline mode activated, local changes queued | | |
| SY12 | Sync queue management | Queue operations | Sync queue managed efficiently, no data loss | | |
| **Testing Framework Setup (10 tests)** |
| TF01 | Jest configuration | Setup Jest environment | Jest configured for Chrome extension testing | | |
| TF02 | Chrome API mocking | Mock Chrome APIs | Chrome extension APIs mocked correctly | | |
| TF03 | React Testing Library | Setup React testing | React components testable with proper setup | | |
| TF04 | Firebase mocking | Mock Firebase services | Firebase services mocked for testing | | |
| TF05 | EmailJS mocking | Mock EmailJS API | EmailJS API mocked for isolated testing | | |
| TF06 | Test utilities | Helper functions | Test utility functions available and working | | |
| TF07 | Mock data factories | Generate test data | Mock data factories produce consistent test data | | |
| TF08 | Async testing | Async operations | Async operations tested with proper patterns | | |
| TF09 | Error simulation | Error scenarios | Error conditions simulated effectively | | |
| TF10 | Performance testing | Performance metrics | Performance testing tools configured | | |
| **Integration Points Testing (8 tests)** |
| IT01 | Timer-Analytics integration | Timer completes session | Session data passed correctly to analytics service | | |
| IT02 | Timer-Categories integration | Unified mode active | Timer state changes trigger category switching | | |
| IT03 | Background-Popup communication | State synchronization | Timer state synchronized between background and popup | | |
| IT04 | Background-Content communication | Blocking state changes | Content script receives blocking updates from background | | |
| IT05 | Background-Dashboard communication | Real-time updates | Dashboard receives real-time updates from background | | |
| IT06 | Storage-Sync integration | Data changes | Local storage changes trigger sync operations | | |
| IT07 | Auth-Sync integration | Authentication state | Sync service responds to authentication changes | | |
| IT08 | Settings-UI synchronization | Settings changes | UI updates reflect settings changes immediately | | |
| **Edge Cases and Error Scenarios (10 tests)** |
| ER01 | Chrome API unavailable | Extension APIs missing | Graceful degradation when APIs unavailable | | |
| ER02 | Storage quota exceeded | Storage limit reached | Quota exceeded errors handled, data cleaned up | | |
| ER03 | Network failures | No internet connection | Network failures handled, offline mode activated | | |
| ER04 | Malformed data recovery | Corrupted stored data | Corrupted data detected and recovered | | |
| ER05 | Permission denied | User revokes permissions | Permission errors handled, features disabled gracefully | | |
| ER06 | Extension context invalidation | Context becomes invalid | Context invalidation detected and handled | | |
| ER07 | Background script restart | Service worker restarts | State restored correctly after restart | | |
| ER08 | Memory leak prevention | Long-running operations | Memory leaks prevented, resources cleaned up | | |
| ER09 | Performance degradation | System under load | Performance issues detected and mitigated | | |
| ER10 | Data corruption recovery | Data integrity issues | Data corruption detected and recovered | | |

---

**Total Test Cases: 300**

**Test Categories Breakdown:**
- **Background Services**: 103 tests (Timer: 20, Categories: 24, Analytics: 17, Settings: 15, Unified: 9, Storage: 9, Messaging: 9)
- **Utility Functions**: 20 tests (URL Utils: 10, Dashboard Utils: 10)
- **Content Script**: 14 tests (Content Blocker functionality)
- **Popup Interface**: 23 tests (Timer: 16, UI Helpers: 7)
- **React Dashboard**: 80 tests (Navigation: 12, Dashboard: 7, Summary: 10, Blocklist: 11, Settings: 10, Account: 10, Contact: 10, FAQ/About: 5)
- **Shared Services**: 32 tests (Email: 10, Firebase: 10, Sync: 12)
- **Testing Framework**: 10 tests (Configuration and utilities)
- **Integration**: 8 tests (Cross-component communication)
- **Error Handling**: 10 tests (Edge cases and error scenarios)

**Testing Instructions:**
1. Fill in "Actual Output" column during test execution
2. Mark "Result" as PASS/FAIL based on expected vs actual output
3. Use Chrome DevTools and Extension Developer Mode for testing
4. Test with both authenticated and guest user states
5. Verify cross-browser compatibility (Chrome/Edge)
6. Use mocking for external services (Firebase, EmailJS) during unit testing
7. Test error scenarios by simulating API failures and network issues

**Coverage Goals:**
- **Statements**: 95%+
- **Branches**: 90%+
- **Functions**: 95%+
- **Lines**: 95%+