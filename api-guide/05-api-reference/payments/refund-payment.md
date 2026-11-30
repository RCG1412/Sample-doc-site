---
title: "How to refund a Quillfern Pay payment"
description: "Send POST /v1/payments/{payment_id}/refunds to refund all or part of a succeeded payment. Refund timing depends on the payment source."
schema: HowTo
---

# How to refund a Quillfern Pay payment

## Quick answer

Send POST /v1/payments/{payment_id}/refunds to refund all or part of a succeeded payment. Refund timing depends on the payment source.

Refunds all or part of a succeeded payment.

**Endpoint:** `POST /v1/payments/{payment_id}/refunds`. **Scope:** `payments.write`. **Required header:** `Idempotency-Key`.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `amount` | integer | No | Amount to refund. Omit to refund the full remaining amount. |
| `reason` | string | No | One of `customer_request`, `duplicate`, or `other`. |
| `metadata` | object | No | Up to 20 key-value pairs. |

## Refund timing

- **Wallet**: completes immediately.
- **Card**: usually appears within five to ten business days, depending on the issuer.
- **UPI**: completes within three business days.

## Response

`201 Created` with a refund object. The refund's `id` starts with `ref_`.

## Frequently asked questions

### Can I refund a payment more than once?

Yes, until the full amount is refunded. Each refund reduces the remaining amount. A refund larger than the remaining amount is rejected with `422`.
