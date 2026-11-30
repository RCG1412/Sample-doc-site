---
title: "Quillfern Pay webhook event types"
description: "Quillfern Pay sends events for successful, failed, and refunded payments, QR code payments and expirations, and bill payments."
schema: WebPage
---

# Quillfern Pay webhook event types

## Quick answer

Quillfern Pay sends events for successful, failed, and refunded payments, QR code payments and expirations, and bill payments.

| Event | Sent when |
|---|---|
| `payment.succeeded` | A payment reaches `succeeded`. |
| `payment.failed` | A payment reaches `failed`. |
| `payment.refunded` | A refund completes. |
| `qr.payment_received` | A customer pays a QR code. |
| `qr.expired` | A dynamic QR code expires without a payment. |
| `bill.paid` | A bill payment succeeds. |
| `bill.failed` | A bill payment fails. |

## Payload structure

A webhook payload has this structure:

```json
{"id": "evt_5Lx20qWb", "object": "event", "type": "payment.succeeded", "created_at": "2026-11-26T10:15:31Z", "data": {"object": {"id": "pay_7Qd82kLx", "status": "succeeded", "amount": 2500, "currency": "USD"}}}
```

Use the `type` field to route the event, and use `data.object` to read the affected object.

## Frequently asked questions

### Can I receive only some events?

Yes. Select the events you want when you configure the endpoint in the Dashboard. Ignore event types your system doesn't handle.
