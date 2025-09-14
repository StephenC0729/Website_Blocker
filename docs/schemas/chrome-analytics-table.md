# Chrome Analytics Schema - Table Format

## Analytics Document Schema (Synced with Firebase)

| Field Name | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| sessions | Array[Object] | Yes | Max 1000 items | Array of timer session records |
| byDay | Object | Yes | - | Daily aggregated metrics by date |
| lastModified | Date | Yes | - | Last modification timestamp for sync tracking |

## Session Object Structure

| Session Field | Data Type | Required | Validation | Description |
|--------------|-----------|----------|------------|-------------|
| id | String | Yes | Pattern: ^[0-9]+-[a-zA-Z0-9]{6}$ | Unique session identifier |
| start | Date | Yes | - | Session start timestamp |
| end | Date/Null | No | - | Session end timestamp (null if incomplete) |
| type | String | Yes | Enum: pomodoro, short-break, long-break, custom | Type of timer session |
| plannedSec | Integer/Null | No | Min: 1 | Planned session duration in seconds |
| actualSec | Integer/Null | No | Min: 1 | Actual session duration in seconds |
| completed | Boolean | Yes | - | Whether session was completed successfully |

## Daily Metrics Structure (byDay)

| Daily Field | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| {YYYY-MM-DD} | Object | No | Date format: YYYY-MM-DD | Daily metrics for specific date |
| focusSeconds | Integer | Yes | Min: 0 | Total focus time in seconds for this day |
| sessionsStarted | Integer | Yes | Min: 0 | Number of sessions started this day |
| sessionsCompleted | Integer | Yes | Min: 0 | Number of sessions completed this day |
| sitesBlocked | Integer | Yes | Min: 0 | Number of site blocking events this day |

## Sync Status

| Property | Value |
|----------|-------|
| Storage Location | chrome.storage.local |
| Sync Target | Firebase users/{uid}/data/analytics |
| Conflict Resolution | Last-write-wins (timestamp-based) |
| Local-Only Fields | None (all fields sync) |

## Example Document
```json
{
  "sessions": [
    {
      "id": "1705315800000-abc123",
      "start": "2024-01-15T10:30:00Z",
      "end": "2024-01-15T10:55:00Z",
      "type": "pomodoro",
      "plannedSec": 1500,
      "actualSec": 1500,
      "completed": true
    }
  ],
  "byDay": {
    "2024-01-15": {
      "focusSeconds": 3600,
      "sessionsStarted": 3,
      "sessionsCompleted": 2,
      "sitesBlocked": 15
    }
  },
  "lastModified": "2024-01-15T11:15:00Z"
}
```