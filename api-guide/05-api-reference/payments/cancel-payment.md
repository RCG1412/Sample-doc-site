---
title: "How to cancel a Quillfern Pay payment"
description: "Send POST /v1/payments/{payment_id}/cancel to cancel a payment in requires_action status. Refund completed payments instead."
schema: HowTo
---

# How to cancel a Quillfern Pay payment

## Quick answer

Send POST /v1/payments/{payment_id}/cancel to cancel a payment in requires_action status. Refund completed payments instead.

Cancels a payment that's waiting for customer action.

**Endpoint:** `POST /v1/payments/{payment_id}/cancel`. **Scope:** `payments.write`.

Only payments in `requires_action` status can be canceled. Payments in `processing` or `succeeded` status return `409 Conflict`. Refund those payments instead. See [Refund a payment](refund-payment.md).

## Responses

- `200 OK`: the payment is canceled.
- `409 Conflict`: the payment's status doesn't allow cancellation.
