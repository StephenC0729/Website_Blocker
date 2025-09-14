# Chrome Timer State Schema - Table Format

## Timer State Document Schema (Local Only)

| Field Name | Data Type | Required | Validation | Description |
|------------|-----------|----------|------------|-------------|
| isRunning | Boolean | Yes | - | Whether timer is currently active |
| currentSession | String | Yes | Enum: pomodoro, short-break, long-break, custom | Current session type |
| timeLeft | Integer | Yes | Min: 0 | Remaining time in seconds |
| totalTime | Integer | Yes | Min: 1 | Total session duration in seconds |
| startTimestamp | Date/Null | No | - | Session start time (null when not running) |
| endTimestamp | Date/Null | No | - | Calculated session end time |
| sessionCount | Integer | Yes | Min: 1 | Current session number in cycle |
| pomodoroCount | Integer | Yes | Min: 0 | Completed pomodoro sessions today |
| sessions | Object | Yes | - | Session type configurations |

## Session Configuration Structure

| Session Type | Data Type | Required | Description |
|-------------|-----------|----------|-------------|
| pomodoro | Object | Yes | Pomodoro session settings |
| short-break | Object | Yes | Short break session settings |
| long-break | Object | Yes | Long break session settings |
| custom | Object | Yes | Custom session settings |

## Individual Session Object Structure

| Session Field | Data Type | Required | Validation | Description |
|--------------|-----------|----------|------------|-------------|
| duration | Integer | Yes | Min: 1 | Session duration in seconds |
| label | String | Yes | - | Display label for session type |

## Example Document
```json
{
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
}
```