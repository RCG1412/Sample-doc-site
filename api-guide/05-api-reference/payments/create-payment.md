---
title: "How to create a payment with the Quillfern Pay API"
description: "Send POST /v1/payments with amount, currency, and source, plus an Idempotency-Key header. A payment returns 201 Created or 202 Accepted with requires_action."
schema: HowTo
---

# How to create a payment with the Quillfern Pay API

## Quick answer

Send POST /v1/payments with amount, currency, and source, plus an Idempotency-Key header. A payment returns 201 Created or 202 Accepted with requires_action.

Creates a payment from a payment source.

**Endpoint:** `POST /v1/payments`. **Scope:** `payments.write`. **Required header:** `Idempotency-Key`.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `amount` | integer | Yes | Amount in the smallest currency unit. Must be greater than 0. |
| `currency` | string | Yes | Three-letter ISO 4217 code. |
| `source` | object | Yes | The payment source. Set `type` to `wallet`, `card`, or `upi`, and include the matching ID field. |
| `description` | string | No | Up to 255 characters. Shown on the payer's receipt. |
| `metadata` | object | No | Up to 20 key-value pairs. |

## Example

```bash
curl https://sandbox.api.quillfernpay.example/v1/payments \
  -H "Authorization: Bearer $ACCESS_TOKEN" \
  -H "Idempotency-Key: 9b1d6c2e-41f0-4a77-8e0c-2f5a7c1d9e10" \
  -H "Content-Type: application/json" \
  -d '{"amount": 2500, "currency": "USD", "source": {"type": "wallet", "wallet_id": "wal_test_2001"}, "description": "Order 1042", "metadata": {"order_id": "1042"}}'
```

## Responses

- `201 Created`: the payment succeeded immediately.
- `202 Accepted`: the payment needs customer action. The status is `requires_action`, and the response includes a `next_action` object. Redirect the customer to `next_action.url`, or show the instructions in your app.

## Frequently asked questions

### What if the payment is declined?

The API returns `402 payment_declined`. Ask the payer to choose another method. Don't retry automatically.
