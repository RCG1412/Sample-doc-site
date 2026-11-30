---
title: "How to retrieve a Quillfern Pay payment"
description: "Send GET /v1/payments/{payment_id} with the payments.read scope to get one payment. Returns 404 if it doesn't belong to your account."
schema: HowTo
---

# How to retrieve a Quillfern Pay payment

## Quick answer

Send GET /v1/payments/{payment_id} with the payments.read scope to get one payment. Returns 404 if it doesn't belong to your account.

Returns one payment.

**Endpoint:** `GET /v1/payments/{payment_id}`. **Scope:** `payments.read`.

## Responses

- `200 OK`: the payment object.
- `404 Not Found`: the payment doesn't exist or belongs to another account.

## Frequently asked questions

### Should I poll this endpoint to check a payment's status?

No. Use webhooks to receive status changes. Poll only when you need to check a payment after a missed webhook.
