# Bolt Blocker - Comprehensive Unit Testing Plan

## Background Services Unit Tests

### 1. Timer Service Tests (`src/background/timer.service.js`)
1. TimerService class instantiation and initialization
2. Session type switching (pomodoro → short-break → long-break)
3. Timer state management - start functionality
4. Timer state management - pause functionality
5. Timer state management - resume functionality
6. Timer state management - reset functionality
7. Time calculation and countdown logic
8. Session completion detection
9. Notification triggering (`playBackgroundAudioNotification`)
10. Analytics integration on session completion
11. Chrome TTS API calls
12. Chrome notifications API calls
13. Timer persistence to Chrome storage
14. Timer restoration from Chrome storage
15. Session count increment logic
16. Pomodoro count tracking
17. Long break scheduling (after 4 pomodoros)
18. Timer interval management
19. Background sync message handling
20. Error handling for notification failures

### 2. Categories Service Tests (`src/background/categories.service.js`)
21. `getCategorySites()` - successful retrieval
22. `getCategorySites()` - empty storage handling
23. `getCategorySites()` - error handling
24. `addCategorySite(url, categoryId)` - successful addition
25. `addCategorySite(url, categoryId)` - duplicate URL prevention
26. `addCategorySite(url, categoryId)` - new category creation
27. `addCategorySite(url, categoryId)` - URL cleaning integration
28. `removeCategorySite(url, categoryId)` - successful removal
29. `removeCategorySite(url, categoryId)` - non-existent URL handling
30. `removeCategorySite(url, categoryId)` - non-existent category handling
31. `toggleCategoryBlocking(categoryId, enabled)` - enable category
32. `toggleCategoryBlocking(categoryId, enabled)` - disable category
33. `toggleCategoryBlocking(categoryId, enabled)` - non-existent category
34. `deleteCategory(categoryId)` - successful deletion
35. `deleteCategory(categoryId)` - non-existent category handling
36. `deleteCategory(categoryId)` - metadata cleanup
37. `getCategoryMetadata()` - successful retrieval
38. `getCategoryMetadata()` - default values
39. `setActiveCategory(categoryId)` - successful setting
40. `setActiveCategory(categoryId)` - validation
41. `migrateCategoryData()` - old format migration
42. `migrateCategoryData()` - already migrated data
43. Category storage persistence
44. Error handling for storage failures

### 3. Analytics Service Tests (`src/background/analytics.service.js`)
45. `trackSession()` - session recording
46. `trackSession()` - daily metrics update
47. `trackSession()` - session validation
48. `getAnalytics()` - data retrieval
49. `getAnalytics()` - empty analytics handling
50. `saveAnalytics()` - data persistence
51. `ensureDay()` - new day creation
52. `ensureDay()` - existing day handling
53. `pruneData()` - session limit enforcement (1000)
54. `pruneData()` - daily data cleanup (180 days)
55. Daily statistics calculation
56. Focus time aggregation
57. Session completion rate calculation
58. Data structure validation
59. Timestamp handling
60. Analytics broadcast messaging
61. Error handling for corrupted data

### 4. Settings Service Tests (`src/background/settings.service.js`)
62. `getSettings()` - default values return
63. `getSettings()` - existing settings merge
64. `getSettings()` - error handling
65. `setSettings(newSettings)` - successful update
66. `setSettings(newSettings)` - partial updates
67. `setSettings(newSettings)` - validation
68. Unified mode configuration
69. Notification preferences handling
70. Dark mode setting management
71. Category assignment validation
72. Sound notification settings
73. Volume control settings
74. Sync preferences
75. Settings persistence
76. Default value fallbacks

### 5. Unified Orchestrator Tests (`src/background/unified-orchestrator.js`)
77. Timer-category integration initialization
78. Automatic category switching on session start
79. Focus category application
80. Break category application
81. Category restoration on timer stop
82. State synchronization between components
83. Settings validation for unified mode
84. Error handling for missing categories
85. Unified mode enable/disable functionality

### 6. Storage Service Tests (`src/background/storage.js`)
86. `get(keys)` - successful retrieval
87. `get(keys)` - empty keys handling
88. `get(keys)` - Chrome storage errors
89. `set(data)` - successful storage
90. `set(data)` - validation
91. `set(data)` - Chrome storage errors
92. Default value initialization
93. Storage listener setup
94. Error logging functionality

### 7. Messaging Service Tests (`src/background/messaging.js`)
95. Message routing to correct handlers
96. Action validation and processing
97. Response formatting
98. Error response handling
99. Cross-context communication
100. Message sender validation
101. Async response handling
102. Invalid message handling
103. Chrome runtime error handling

## Utility Functions Unit Tests

### 8. URL Utils Tests (`src/background/url-utils.js`)
104. `cleanUrl()` - protocol removal (https://)
105. `cleanUrl()` - protocol removal (http://)
106. `cleanUrl()` - www prefix removal
107. `cleanUrl()` - path stripping
108. `cleanUrl()` - query parameter removal
109. `cleanUrl()` - hash fragment removal
110. `cleanUrl()` - empty string handling
111. `cleanUrl()` - malformed URL handling
112. `cleanUrl()` - subdomain preservation
113. URL normalization consistency

### 9. Dashboard Utils Tests (`src/dashboard/dashboard-utils.js`)
114. `escapeHtml()` - basic HTML escaping
115. `escapeHtml()` - special character handling (&, <, >, ")
116. `escapeHtml()` - space handling
117. `escapeHtml()` - empty string handling
118. `sendMessagePromise()` - successful message sending
119. `sendMessagePromise()` - Chrome runtime error handling
120. `sendMessagePromise()` - response timeout handling
121. `sendMessagePromise()` - promise rejection
122. `normalizeDomain()` - valid domain processing
123. `normalizeDomain()` - invalid input handling

## Content Script Unit Tests

### 10. Content Blocker Tests (`src/content/content.js`)
124. ContentBlocker class initialization
125. Site blocking detection logic
126. URL matching against blocked sites
127. Exact domain matching
128. Subdomain matching logic
129. Wildcard pattern matching
130. Overlay creation and DOM injection
131. Overlay styling and positioning
132. Event listener attachment
133. User interaction prevention
134. Overlay removal functionality
135. Message communication with background
136. Error handling for DOM manipulation
137. Multiple overlay prevention

## Popup Interface Unit Tests

### 11. Pomodoro Timer Tests (`src/popup/popup.js`)
138. PomodoroTimer class initialization
139. Timer UI synchronization
140. Session tab switching functionality
141. Start button event handling
142. Pause button event handling
143. Reset button event handling
144. Time display formatting
145. Progress bar calculation
146. Progress bar visual updates
147. Unified mode toggle integration
148. Background message communication
149. Storage listener updates
150. Session completion handling
151. Timer state persistence
152. UI responsiveness
153. Error handling for Chrome API failures

### 12. UI Helper Functions Tests
154. `formatTime()` - minutes and seconds formatting
155. `formatTime()` - zero padding
156. `formatTime()` - edge cases (0, negative values)
157. Progress percentage calculation
158. Button state management
159. Tab active state switching
160. Visual feedback for user actions

## React Dashboard Component Tests

### 13. Navigation Component Tests (`src/react-dashboard/components/Navigation.jsx`)
161. Navigation component rendering
162. Navigation state management
163. Page routing functionality
164. Help dropdown toggle
165. Guest dropdown toggle
166. Active page detection from hash
167. Active page detection from localStorage
168. Page navigation updates
169. User authentication state display
170. Nav link click handling
171. Dropdown outside click detection
172. Component cleanup on unmount

### 14. Dashboard Page Tests (`src/react-dashboard/pages/Dashboard.jsx`)
173. Dashboard component rendering
174. Timer display integration
175. Real-time state updates
176. Quick action button functionality
177. Component state management
178. Props handling
179. Error boundary behavior

### 15. Summary Page Tests (`src/react-dashboard/pages/Summary.jsx`)
180. Summary component rendering
181. Analytics data fetching
182. Chart.js integration
183. Chart data preparation
184. Date filtering functionality
185. Session statistics calculation
186. Data visualization updates
187. Empty data state handling
188. Loading state management
189. Error handling for chart failures

### 16. Blocklist Page Tests (`src/react-dashboard/pages/Blocklist.jsx`)
190. Blocklist component rendering
191. Category creation functionality
192. Category editing functionality
193. Category deletion functionality
194. Site addition to categories
195. Site removal from categories
196. Category metadata management
197. Icon selection functionality
198. Form validation
199. Bulk operations handling
200. State synchronization with background

### 17. Settings Page Tests (`src/react-dashboard/pages/Settings.jsx`)
201. Settings component rendering
202. Settings form handling
203. Unified mode configuration
204. Notification preferences updates
205. Dark mode toggle functionality
206. Form validation
207. Settings persistence
208. Real-time preview updates
209. Error handling for invalid settings
210. Reset to defaults functionality

### 18. Account Page Tests (`src/react-dashboard/pages/Account.jsx`)
211. Account component rendering
212. Firebase authentication integration
213. User profile display
214. Sign in functionality
215. Sign out functionality
216. OAuth2 flow handling
217. User data management
218. Authentication state changes
219. Error handling for auth failures
220. Profile update functionality

### 19. Contact Page Tests (`src/react-dashboard/pages/Contact.jsx`)
221. Contact component rendering
222. Contact form validation
223. Required field validation
224. Email format validation
225. Form submission handling
226. EmailJS integration
227. Success message display
228. Error message handling
229. Rate limiting enforcement
230. Form reset functionality

### 20. FAQ Page Tests (`src/react-dashboard/pages/FAQ.jsx`)
231. FAQ component rendering
232. FAQ accordion functionality
233. Content display
234. Search functionality (if present)
235. Responsive layout

### 21. About Page Tests (`src/react-dashboard/pages/About.jsx`)
236. About component rendering
237. Version information display
238. Feature list presentation
239. Links functionality
240. Content accuracy

## Shared Services Unit Tests

### 22. Email Service Tests (`src/shared/services/emailService.js`)
241. `sendContactEmail()` - successful email sending
242. `sendContactEmail()` - form data validation
243. `sendContactEmail()` - missing fields handling
244. `sendContactEmail()` - EmailJS API integration
245. `sendContactEmail()` - template parameter preparation
246. `sendContactEmail()` - network error handling
247. `sendContactEmail()` - rate limiting
248. `sendContactEmail()` - retry logic
249. Configuration validation
250. Error message formatting

### 23. Firebase Services Tests
251. Firebase initialization
252. Authentication service functions
253. Firestore integration
254. OAuth2 token handling
255. User session management
256. Database read operations
257. Database write operations
258. Real-time listener setup
259. Connection state monitoring
260. Error handling for network issues

### 24. Sync Service Tests (`src/shared/services/sync.service.js`)
261. Sync service initialization
262. Local storage synchronization
263. Firestore bidirectional sync
264. Data conflict resolution
265. Connection state management
266. Debounced update functionality
267. Sync path configuration
268. User authentication integration
269. Data stamping (updatedAt)
270. Error handling for sync failures
271. Offline mode handling
272. Sync queue management

## Testing Framework Setup

### 25. Test Configuration and Utilities
273. Jest configuration setup
274. Chrome Extension API mocking
275. React Testing Library setup
276. Firebase mock setup
277. EmailJS mock setup
278. Test utilities and helpers
279. Mock data factories
280. Async testing patterns
281. Error simulation utilities
282. Performance testing setup

## Integration Points Testing

### 26. Cross-Component Integration Tests
283. Timer-Analytics integration
284. Timer-Categories (Unified Mode) integration
285. Background-Popup communication
286. Background-Content script communication
287. Background-Dashboard communication
288. Storage-Sync service integration
289. Authentication-Sync integration
290. Settings-UI synchronization

## Edge Cases and Error Scenarios

### 27. Error Handling Tests
291. Chrome API unavailable scenarios
292. Storage quota exceeded handling
293. Network connectivity failures
294. Malformed data recovery
295. Permission denied scenarios
296. Extension context invalidation
297. Background script restart scenarios
298. Memory leak prevention
299. Performance degradation scenarios
300. Data corruption recovery

---

**Total Unit Tests: 300**

**Testing Framework Recommendations:**
- **Jest** for all JavaScript logic testing
- **React Testing Library** for React component testing
- **Chrome Extension Testing Library** for Chrome API mocking
- **MSW (Mock Service Worker)** for Firebase/EmailJS API mocking
- **@testing-library/user-event** for user interaction simulation

**Test Coverage Goals:**
- **Statements**: 95%+
- **Branches**: 90%+
- **Functions**: 95%+
- **Lines**: 95%+