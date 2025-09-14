# Firebase Category Sites Schema - Table Format

## Category Sites Document Schema

| Field Name | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| _id | ObjectId | Yes | - | Document identifier |
| {categoryId} | Object | No | Pattern: ^[a-zA-Z0-9_-]+$ | Dynamic category key containing sites data |
| {categoryId}.sites | Array[String] | Yes | Domain pattern: ^[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$ | Array of website domains in this category |
| {categoryId}.enabled | Boolean | Yes | - | Whether this category is currently blocking sites |
| updatedAt | Date | Yes | - | Last modification timestamp for sync resolution |

## Category Structure Details

| Category Field | Data Type | Required | Description |
|---------------|-----------|----------|-------------|
| sites | String Array | Yes | List of blocked domain names |
| enabled | Boolean | Yes | Category activation status |

## Example Document
```json
{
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
}
```