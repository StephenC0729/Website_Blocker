# Chrome Settings Schema - Table Format

## Settings Document Schema (Synced with Firebase)

| Field Name | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| unifiedModeEnabled | Boolean | Yes | - | Whether timer-blocking integration is active |
| focusCategoryId | String | Yes | - | Category ID to activate during focus sessions |
| breakCategoryId | String/Null | No | - | Optional category ID for break periods |
| soundNotificationsEnabled | Boolean | Yes | - | Whether audio notifications are enabled |
| notificationVolume | Integer | Yes | 0-100 | Notification volume percentage |
| darkModeEnabled | Boolean | No | - | Whether dark mode UI is enabled |
| syncEnabled | Boolean | No | - | Whether cloud synchronization is enabled |
| lastSyncTimestamp | Date/Null | No | - | Timestamp of last successful sync |

## Sync Status

| Property | Value |
|----------|-------|
| Storage Location | chrome.storage.local |
| Sync Target | Firebase users/{uid}/data/settings |
| Conflict Resolution | Last-write-wins (timestamp-based) |
| Local-Only Fields | lastSyncTimestamp |

## Example Document
```json
{
  "unifiedModeEnabled": false,
  "focusCategoryId": "work-focus",
  "breakCategoryId": null,
  "soundNotificationsEnabled": true,
  "notificationVolume": 70,
  "darkModeEnabled": false,
  "syncEnabled": true,
  "lastSyncTimestamp": "2024-01-15T10:30:00Z"
}
```