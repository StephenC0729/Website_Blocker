# Firebase Category Metadata Schema - Table Format

## Category Metadata Document Schema

| Field Name | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| _id | ObjectId | Yes | - | Document identifier |
| {categoryId} | Object | No | Pattern: ^[a-zA-Z0-9_-]+$ | Dynamic category key containing metadata |
| {categoryId}.name | String | Yes | Length: 1-50 characters | Human-readable category name |
| {categoryId}.description | String | Yes | Max 200 characters | Category description for users |
| {categoryId}.icon | String | Yes | Length: 1-4 characters | Emoji or Unicode icon character |
| {categoryId}.color | String | Yes | Pattern: ^#[0-9a-fA-F]{6}$ | Hex color code for category theming |
| updatedAt | Date | Yes | - | Last modification timestamp for sync resolution |

## Category Metadata Structure Details

| Metadata Field | Data Type | Required | Validation | Description |
|---------------|-----------|----------|------------|-------------|
| name | String | Yes | 1-50 chars | Display name for category |
| description | String | Yes | Max 200 chars | User-friendly description |
| icon | String | Yes | 1-4 chars | Visual icon (emoji/unicode) |
| color | String | Yes | Hex format | Theme color (#RRGGBB) |

## Example Document
```json
{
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
}
```