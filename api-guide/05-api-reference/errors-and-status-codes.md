---
title: "Quillfern Pay API errors and status codes"
description: "Errors return a standard HTTP status and a JSON body with a code and message. Retry 429 and 500 with the same idempotency key; don't retry 402 or 422 automatically."
schema: FAQPage
---

# Quillfern Pay API errors and status codes

## Quick answer

Errors return a standard HTTP status and a JSON body with a code and message. Retry 429 and 500 with the same idempotency key; don't retry 402 or 422 automatically.

Errors use standard HTTP status codes. The response body is a JSON object with a machine-readable `code` and a human-readable `message`.

```json
{"error": {"type": "invalid_request", "code": "amount_too_large", "message": "The amount exceeds the limit for this payment method.", "request_id": "req_9d2f1a7c"}}
```

| HTTP status | Type | Typical cause | What to do |
|---|---|---|---|
| 400 | `invalid_request` | A required field is missing or a value is invalid. | Correct the request and send it again. |
| 401 | `authentication_error` | The token is missing, expired, or invalid. | Request a new token. |
| 402 | `payment_declined` | The payer's method was declined. | Ask the payer to choose another method. Don't retry automatically. |
| 403 | `permission_error` | The token lacks the required scope. | Request a token with the correct scope. |
| 404 | `not_found` | The object doesn't exist or belongs to another account. | Check the ID. |
| 409 | `idempotency_conflict` or `state_conflict` | The key was reused with a different body, or the object's status doesn't allow the action. | Check the object's status before you retry. |
| 422 | `unprocessable` | The request is valid, but a business rule blocks it. | Read the `code` and correct the input. |
| 429 | `rate_limit_error` | You exceeded the rate limit. | Retry after the reset time. |
| 500 | `api_error` | An internal error occurred. | Retry with the same idempotency key. Contact support if it continues. |
| 503 | `unavailable` | A payment method is temporarily unavailable. | Retry later, or offer another method. |

Always log the `request_id`. Support can use it to trace your request.

## Frequently asked questions

### Which errors should I retry?

Retry 429 and 500 errors with the same idempotency key and an increasing delay. Don't retry 402 or 422 errors automatically.
