---
title: "How to make your first Quillfern Pay API call"
description: "Create a test payment with curl in the sandbox. A successful call returns 201 Created with the status set to succeeded."
schema: HowTo
---

# How to make your first Quillfern Pay API call

## Quick answer

Create a test payment with curl in the sandbox. A successful call returns 201 Created with the status set to succeeded.

Send this request from your server to create a test payment in the sandbox.

```bash
curl https://sandbox.api.quillfernpay.example/v1/payments \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 9b1d6c2e-41f0-4a77-8e0c-2f5a7c1d9e10" \
  -H "Content-Type: application/json" \
  -d '{"amount": 2500, "currency": "USD", "source": {"type": "wallet", "wallet_id": "wal_test_2001"}, "description": "Order 1042"}'
```

## What to check

- The response is `201 Created`.
- The `status` field is `succeeded`.
- The response includes an `id` that starts with `pay_`.

If the call fails, check the `error` object. Log the `request_id` before you contact support. See [Errors](../05-api-reference/errors-and-status-codes.md).
