# Firebase Firestore Schema - PlantUML Format

## Collection Hierarchy

```plantuml
@startjson FirestoreHierarchy
{
  "firestore": {
    "users": {
      "{uid}": {
        "data": {
          "settings": "document",
          "categorySites": "document", 
          "categoryMetadata": "document",
          "analytics": "document"
        }
      }
    }
  }
}
@endjson
```

## Settings Document Schema

```plantuml
@startjson SettingsSchema
{
  "_id": "objectId",
  "syncEnabled": "boolean",
  "unifiedModeEnabled": "boolean", 
  "focusCategoryId": "string",
  "breakCategoryId": "string|null",
  "soundNotificationsEnabled": "boolean",
  "notificationVolume": "int(0-100)",
  "darkModeEnabled": "boolean",
  "updatedAt": "date"
}
@endjson
```

## Category Sites Document Schema

```plantuml
@startjson CategorySitesSchema
{
  "_id": "objectId",
  "{categoryId}": {
    "sites": ["string[]"],
    "enabled": "boolean"
  },
  "updatedAt": "date"
}
@endjson
```

## Category Metadata Document Schema

```plantuml
@startjson CategoryMetadataSchema
{
  "_id": "objectId",
  "{categoryId}": {
    "name": "string(1-50)",
    "description": "string(max 200)",
    "icon": "string(1-4 chars)",
    "color": "string(#RRGGBB)"
  },
  "updatedAt": "date"
}
@endjson
```

## Analytics Document Schema

```plantuml
@startjson AnalyticsSchema
{
  "_id": "objectId",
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
  "updatedAt": "date"
}
@endjson
```

## Document Relationships

```plantuml
@startjson DocumentRelationships
{
  "Settings": {
    "focusCategoryId": "→ references categoryId in CategorySites",
    "breakCategoryId": "→ references categoryId in CategorySites"
  },
  "CategorySites": {
    "{categoryId}": "→ matches key in CategoryMetadata"
  },
  "CategoryMetadata": {
    "{categoryId}": "→ matches key in CategorySites"
  },
  "Analytics": {
    "sessions[].categoryUsed": "→ references categoryId (optional)"
  }
}
@endjson
```

## Example Data Structure

```plantuml
@startjson ExampleData
{
  "users": {
    "user123": {
      "data": {
        "settings": {
          "_id": "user_settings",
          "syncEnabled": true,
          "unifiedModeEnabled": false,
          "focusCategoryId": "work-focus",
          "breakCategoryId": null,
          "soundNotificationsEnabled": true,
          "notificationVolume": 70,
          "darkModeEnabled": false,
          "updatedAt": "2024-01-15T10:30:00Z"
        },
        "categorySites": {
          "_id": "category_sites",
          "work-focus": {
            "sites": ["facebook.com", "twitter.com", "instagram.com"],
            "enabled": true
          },
          "study-mode": {
            "sites": ["reddit.com", "youtube.com", "tiktok.com"],
            "enabled": false
          },
          "updatedAt": "2024-01-15T10:30:00Z"
        },
        "categoryMetadata": {
          "_id": "category_metadata",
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
          "updatedAt": "2024-01-15T10:30:00Z"
        },
        "analytics": {
          "_id": "analytics_data",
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
          "updatedAt": "2024-01-15T10:55:00Z"
        }
      }
    }
  }
}
@endjson
```