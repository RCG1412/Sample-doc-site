---
title: "Error handling patterns for the Quillfern Pay API"
description: "Retry 429 and 500 with the same idempotency key, don't retry 402 or 422 automatically, and read the current state after a 409."
schema: HowTo
---

# Error handling patterns for the Quillfern Pay API

## Quick answer

Retry 429 and 500 with the same idempotency key, don't retry 402 or 422 automatically, and read the current state after a 409.

- **Retry 429 and 500 errors.** Use the same idempotency key with an increasing delay.
- **Don't retry 402 or 422 automatically.** Show the payer a clear message and let them choose another action.
- **Read state after 409.** Check the current object before you act.
- **Log the request ID.** Record the `request_id` with every error.

## Frequently asked questions

### How long should I keep retrying?

Set a maximum number of attempts. If the request still fails, stop, log the `request_id`, and contact support.
