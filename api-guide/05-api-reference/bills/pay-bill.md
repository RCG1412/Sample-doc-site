---
title: "How to pay a bill with the Quillfern Pay API"
description: "Send POST /v1/bills/{bill_id}/payments with an amount and source, plus an Idempotency-Key header. The amount must match amount_due unless the biller accepts partial payments."
schema: HowTo
---

# How to pay a bill with the Quillfern Pay API

## Quick answer

Send POST /v1/bills/{bill_id}/payments with an amount and source, plus an Idempotency-Key header. The amount must match amount_due unless the biller accepts partial payments.

Pays a bill returned by a lookup.

**Endpoint:** `POST /v1/bills/{bill_id}/payments`. **Scope:** `bills.write`. **Required header:** `Idempotency-Key`.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `amount` | integer | Yes | Must match `amount_due`, unless the biller accepts partial payments. |
| `source` | object | Yes | Same source types as [payments](../payments/create-payment.md). |

## Response

`201 Created`. The response is a payment object with `object` set to `bill_payment`. It returns the same statuses as payments.

Bill payments trigger `bill.paid` or `bill.failed` webhooks. See [Event types](../../06-webhooks/event-types.md).

## Frequently asked questions

### Can I pay a bill twice by accident?

Not if you use the same idempotency key for retries. Quillfern Pay returns the original result instead of creating a second payment.
