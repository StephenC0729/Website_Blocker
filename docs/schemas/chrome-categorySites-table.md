# Chrome Category Sites Schema - Table Format

## Category Sites Document Schema (Synced with Firebase)

| Field Name | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| {categoryId} | Object | No | Pattern: ^[a-zA-Z0-9_-]+$ | Dynamic category key containing sites data |
| {categoryId}.sites | Array[String] | Yes | Domain pattern: ^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ | Array of website domains in this category |
| {categoryId}.enabled | Boolean | Yes | - | Whether this category is currently blocking sites |
| lastModified | Date | Yes | - | Last modification timestamp for sync tracking |

## Category Structure Details

| Category Field | Data Type | Required | Description |
|---------------|-----------|----------|-------------|
| sites | String Array | Yes | List of blocked domain names |
| enabled | Boolean | Yes | Category activation status |

## Sync Status

| Property | Value |
|----------|-------|
| Storage Location | chrome.storage.local |
| Sync Target | Firebase users/{uid}/data/categorySites |
| Conflict Resolution | Last-write-wins (timestamp-based) |
| Local-Only Fields | None (all fields sync) |

## Example Document
```json
{
  "work-focus": {
    "sites": ["facebook.com", "twitter.com", "instagram.com"],
    "enabled": true
  },
  "study-mode": {
    "sites": ["reddit.com", "youtube.com", "tiktok.com"],
    "enabled": false
  },
  "lastModified": "2024-01-15T10:30:00Z"
}
```