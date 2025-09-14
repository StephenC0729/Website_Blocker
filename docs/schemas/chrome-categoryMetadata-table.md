# Chrome Category Metadata Schema - Table Format

## Category Metadata Document Schema (Synced with Firebase)

| Field Name | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| {categoryId} | Object | No | Pattern: ^[a-zA-Z0-9_-]+$ | Dynamic category key containing metadata |
| {categoryId}.name | String | Yes | Length: 1-50 characters | Human-readable category name |
| {categoryId}.description | String | Yes | Max 200 characters | Category description for users |
| {categoryId}.icon | String | Yes | Length: 1-4 characters | Emoji or Unicode icon character |
| {categoryId}.color | String | Yes | Pattern: ^#[0-9a-fA-F]{6}$ | Hex color code for category theming |
| lastModified | Date | Yes | - | Last modification timestamp for sync tracking |

## Category Metadata Structure Details

| Metadata Field | Data Type | Required | Validation | Description |
|---------------|-----------|----------|------------|-------------|
| name | String | Yes | 1-50 chars | Display name for category |
| description | String | Yes | Max 200 chars | User-friendly description |
| icon | String | Yes | 1-4 chars | Visual icon (emoji/unicode) |
| color | String | Yes | Hex format | Theme color (#RRGGBB) |

## Sync Status

| Property | Value |
|----------|-------|
| Storage Location | chrome.storage.local |
| Sync Target | Firebase users/{uid}/data/categoryMetadata |
| Conflict Resolution | Last-write-wins (timestamp-based) |
| Local-Only Fields | None (all fields sync) |

## Example Document
```json
{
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
```