---
title: "How to get started with the Quillfern Pay API"
description: "Create a sandbox account, create an API client, request an access token, make a test payment, and set up a webhook endpoint."
schema: HowTo
---

# How to get started with the Quillfern Pay API

## Quick answer

Create a sandbox account, create an API client, request an access token, make a test payment, and set up a webhook endpoint.

Complete these steps to make your first successful call in the sandbox.

1. Create a sandbox account in the Quillfern Pay Dashboard.
2. Create an API client, and copy the client ID and client secret. Store the secret on your server only. Never place it in a mobile app or a browser.
3. Request an access token by using the client credentials flow. See [Request an access token](../04-authentication/request-access-token.md).
4. Create a test payment. See [Create a payment](../05-api-reference/payments/create-payment.md).
5. Configure a webhook endpoint to receive the payment.succeeded event. See [Set up a webhook](set-up-webhook.md).

## Create your first payment

Send this request from your server:

```bash
curl https://sandbox.api.quillfernpay.example/v1/payments \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 9b1d6c2e-41f0-4a77-8e0c-2f5a7c1d9e10" \
  -H "Content-Type: application/json" \
  -d '{"amount": 2500, "currency": "USD", "source": {"type": "wallet", "wallet_id": "wal_test_2001"}, "description": "Order 1042"}'
```

A successful call returns `201 Created` with the payment status set to `succeeded`.
