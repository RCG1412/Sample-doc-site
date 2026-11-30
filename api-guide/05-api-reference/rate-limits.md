---
title: "Quillfern Pay API rate limits"
description: "Each client can make 200 requests per second in production and 20 in the sandbox. Exceeding the limit returns 429 with a reset time."
schema: WebPage
---

# Quillfern Pay API rate limits

## Quick answer

Each client can make 200 requests per second in production and 20 in the sandbox. Exceeding the limit returns 429 with a reset time.

Each API client can make up to 200 requests per second in production and 20 requests per second in the sandbox. Each response includes these headers:

| Header | Meaning |
|---|---|
| `X-RateLimit-Limit` | Maximum requests allowed in the current window. |
| `X-RateLimit-Remaining` | Requests left in the current window. |
| `X-RateLimit-Reset` | Seconds until the window resets. |

When you exceed a limit, the API returns a `429` error. Wait for the number of seconds in `X-RateLimit-Reset`, and then retry with the same idempotency key.

## Frequently asked questions

### Does a 429 error mean my payment failed?

No. The request wasn't processed. Retry it with the same idempotency key after the reset time.
