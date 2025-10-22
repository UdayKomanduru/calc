# Data Model — Basic Calculator

## Entities

1. Expression
- Fields:
  - id: string (UUID or incremental id)
  - text: string (user-entered expression)
  - createdAt: ISO timestamp
- Validation:
  - Non-empty when persisted to history
  - Max length: 1000 chars (reasonable cap)

2. Result
- Fields:
  - expressionId: string
  - value: string (formatted numeric result or error code)
  - isError: boolean
  - errorMessage?: string
  - computedAt: ISO timestamp
- Validation:
  - value is stringified numeric or standardized error label

3. HistoryEntry
- Fields:
  - id: string
  - expression: Expression.text
  - result: Result.value
  - timestamp: ISO timestamp
- Behavior:
  - Stored session-scoped (sessionStorage)
  - Max entries: 50 (default); evict oldest when exceeding limit

## State transitions
- Draft expression → Evaluated result (success) → optionally saved to history
- Draft expression → Evaluated result (error) → displayed with recovery path (edit)