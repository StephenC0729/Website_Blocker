# Firebase Settings Schema - Table Format

## Settings Document Schema

| Field Name | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| _id | ObjectId | Yes | - | Document identifier |
| syncEnabled | Boolean | Yes | - | Whether cloud synchronization is enabled |
| unifiedModeEnabled | Boolean | Yes | - | Whether timer-blocking integration is active |
| focusCategoryId | String | Yes | - | Category ID to activate during focus sessions |
| breakCategoryId | String/Null | No | - | Optional category ID for break periods |
| soundNotificationsEnabled | Boolean | Yes | - | Whether audio notifications are enabled |
| notificationVolume | Integer | Yes | 0-100 | Notification volume percentage |
| darkModeEnabled | Boolean | Yes | - | Whether dark mode UI is enabled |
| updatedAt | Date | Yes | - | Last modification timestamp for sync resolution |

## Example Document
```json
{
  "_id": "user_settings",
  "syncEnabled": true,
  "unifiedModeEnabled": false,
  "focusCategoryId": "work-focus",
  "breakCategoryId": null,
  "soundNotificationsEnabled": true,
  "notificationVolume": 70,
  "darkModeEnabled": false,
  "updatedAt": "2024-01-15T10:30:00Z"
}
```