---
title: "How to use idempotency keys in the Quillfern Pay API"
description: "Send a unique Idempotency-Key header with every POST request. Reuse the key when you retry to prevent duplicate payments."
schema: HowTo
---

# How to use idempotency keys in the Quillfern Pay API

## Quick answer

Send a unique Idempotency-Key header with every POST request. Reuse the key when you retry to prevent duplicate payments.

Send an `Idempotency-Key` header with every `POST` request. If a request fails because of a network issue, send it again with the same key to avoid a duplicate payment.

1. Use a unique value for each logical operation, such as a UUID.
2. Quillfern Pay stores the result of each key for 24 hours.
3. If you reuse a key with a different request body, the API returns a `409` error with the code `idempotency_conflict`.

**Product owner note:** idempotency protects customers from double charges during retries. It's required for payment creation, refunds, and bill payments.

## Frequently asked questions

### What if I lose the response to a payment request?

Send the same request again with the same idempotency key. If the first request succeeded, you get the original result back. No second payment is created.
