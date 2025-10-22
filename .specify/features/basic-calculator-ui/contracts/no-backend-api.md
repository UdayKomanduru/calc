# Contracts — No Backend API

## Summary
- The feature requires no server endpoints. All computation and state (history) happen locally in the browser.
- Future-proofing: If a backend is later required, design will expose a small library API surface for server-side usage.

## Local API (in-browser module)
- evaluate(expression: string) -> { value: string, isError: boolean, errorMessage?: string }
- format(value: string | Decimal) -> formatted string for display
- history methods: list(), push(entry), clear()

No network contracts (OpenAPI) are required for this release.