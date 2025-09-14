# Chrome Local Storage Schema - PlantUML Format

## Storage Architecture Overview

```plantuml
@startjson ChromeStorageArchitecture
{
  "chrome.storage.local": {
    "capacity": "~5MB",
    "type": "key-value pairs",
    "primary_keys": [
      "timerState",
      "settings", 
      "categorySites",
      "categoryMetadata",
      "analytics"
    ]
  },
  "chrome.storage.sync": {
    "capacity": "~100KB", 
    "type": "lightweight settings",
    "usage": "basic preferences only"
  }
}
@endjson
```

## Timer State Schema (Local Only)

```plantuml
@startjson TimerStateSchema
{
  "key": "timerState",
  "value": {
    "isRunning": "boolean",
    "currentSession": "enum[pomodoro,short-break,long-break,custom]",
    "timeLeft": "int(seconds)",
    "totalTime": "int(seconds)",
    "startTimestamp": "date|null",
    "endTimestamp": "date|null",
    "sessionCount": "int(>=1)",
    "pomodoroCount": "int(>=0)",
    "sessions": {
      "pomodoro": {
        "duration": "int(seconds)",
        "label": "string"
      },
      "short-break": {
        "duration": "int(seconds)",
        "label": "string"
      },
      "long-break": {
        "duration": "int(seconds)",
        "label": "string"
      },
      "custom": {
        "duration": "int(seconds)",
        "label": "string"
      }
    }
  }
}
@endjson
```

## Settings Schema (Synced with Firebase)

```plantuml
@startjson ChromeSettingsSchema
{
  "key": "settings",
  "value": {
    "unifiedModeEnabled": "boolean",
    "focusCategoryId": "string",
    "breakCategoryId": "string|null",
    "soundNotificationsEnabled": "boolean",
    "notificationVolume": "int(0-100)",
    "darkModeEnabled": "boolean",
    "syncEnabled": "boolean",
    "lastSyncTimestamp": "date|null"
  }
}
@endjson
```

## Category Sites Schema (Synced with Firebase)

```plantuml
@startjson ChromeCategorySitesSchema
{
  "key": "categorySites",
  "value": {
    "{categoryId}": {
      "sites": ["string[]"],
      "enabled": "boolean"
    },
    "lastModified": "date"
  }
}
@endjson
```

## Category Metadata Schema (Synced with Firebase)

```plantuml
@startjson ChromeCategoryMetadataSchema
{
  "key": "categoryMetadata", 
  "value": {
    "{categoryId}": {
      "name": "string(1-50)",
      "description": "string(max 200)",
      "icon": "string(1-4 chars)",
      "color": "string(#RRGGBB)"
    },
    "lastModified": "date"
  }
}
@endjson
```

## Analytics Schema (Synced with Firebase)

```plantuml
@startjson ChromeAnalyticsSchema
{
  "key": "analytics",
  "value": {
    "sessions": [
      {
        "id": "string(timestamp-hash)",
        "start": "date",
        "end": "date|null",
        "type": "enum[pomodoro,short-break,long-break,custom]",
        "plannedSec": "int|null",
        "actualSec": "int|null",
        "completed": "boolean"
      }
    ],
    "byDay": {
      "YYYY-MM-DD": {
        "focusSeconds": "int",
        "sessionsStarted": "int", 
        "sessionsCompleted": "int",
        "sitesBlocked": "int"
      }
    },
    "lastModified": "date"
  }
}
@endjson
```

## Storage Key Map

```plantuml
@startjson StorageKeyMap
{
  "Local-Only Keys": {
    "timerState": "Real-time timer data, not synced",
    "tempBlockedSites": "Temporary blocking overrides",
    "uiState": "Dashboard UI preferences"
  },
  "Synced Keys": {
    "settings": "User preferences → Firebase settings doc",
    "categorySites": "Website lists → Firebase categorySites doc", 
    "categoryMetadata": "Category info → Firebase categoryMetadata doc",
    "analytics": "Usage data → Firebase analytics doc"
  },
  "Cache Keys": {
    "lastSyncTime": "Timestamp of last successful sync",
    "syncQueue": "Pending changes awaiting sync",
    "offlineChanges": "Changes made while offline"
  }
}
@endjson
```

## Example Chrome Storage Data

```plantuml
@startjson ExampleChromeData
{
  "timerState": {
    "isRunning": false,
    "currentSession": "pomodoro", 
    "timeLeft": 1500,
    "totalTime": 1500,
    "startTimestamp": null,
    "endTimestamp": null,
    "sessionCount": 1,
    "pomodoroCount": 0,
    "sessions": {
      "pomodoro": {
        "duration": 1500,
        "label": "Time to focus!"
      },
      "short-break": {
        "duration": 300,
        "label": "Time for a short break!"
      },
      "long-break": {
        "duration": 900,
        "label": "Time for a long break!"
      },
      "custom": {
        "duration": 1800,
        "label": "Custom timer session"
      }
    }
  },
  "settings": {
    "unifiedModeEnabled": false,
    "focusCategoryId": "work-focus",
    "breakCategoryId": null,
    "soundNotificationsEnabled": true,
    "notificationVolume": 70,
    "darkModeEnabled": false,
    "syncEnabled": true,
    "lastSyncTimestamp": "2024-01-15T10:30:00Z"
  },
  "categorySites": {
    "work-focus": {
      "sites": ["facebook.com", "twitter.com", "instagram.com"],
      "enabled": true
    },
    "study-mode": {
      "sites": ["reddit.com", "youtube.com", "tiktok.com"], 
      "enabled": false
    },
    "lastModified": "2024-01-15T10:30:00Z"
  },
  "categoryMetadata": {
    "work-focus": {
      "name": "Work Focus",
      "description": "Block social media during work",
      "icon": "💼",
      "color": "#FF5722"
    },
    "study-mode": {
      "name": "Study Mode",
      "description": "Block entertainment sites", 
      "icon": "📚",
      "color": "#4CAF50"
    },
    "lastModified": "2024-01-15T10:30:00Z"
  }
}
@endjson
```

## Sync Relationship Mapping

```plantuml
@startjson SyncMapping
{
  "Chrome Storage": "↔ Firebase Firestore",
  "Mappings": {
    "chrome.storage.local.settings": "→ users/{uid}/data/settings",
    "chrome.storage.local.categorySites": "→ users/{uid}/data/categorySites",
    "chrome.storage.local.categoryMetadata": "→ users/{uid}/data/categoryMetadata", 
    "chrome.storage.local.analytics": "→ users/{uid}/data/analytics"
  },
  "Local-Only": {
    "chrome.storage.local.timerState": "→ No Firebase equivalent"
  },
  "Conflict Resolution": "Last-write-wins based on updatedAt timestamp"
}
@endjson
```