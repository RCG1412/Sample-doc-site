---
title: "Quillfern Pay payment statuses and lifecycle"
description: "A payment starts as requires_action or processing and is final only at succeeded, failed, or canceled. Show customers a pending state until then."
schema: WebPage
---

# Quillfern Pay payment statuses and lifecycle

## Quick answer

A payment starts as requires_action or processing and is final only at succeeded, failed, or canceled. Show customers a pending state until then.

Every payment moves through a set of statuses. React to status changes through webhooks rather than polling.

| Status | Meaning | Next possible statuses |
|---|---|---|
| `requires_action` | The payer must approve the payment, such as in their bank's app or with a UPI PIN. | `processing`, `failed`, `canceled` |
| `processing` | Quillfern Pay accepted the payment and is completing it. | `succeeded`, `failed` |
| `succeeded` | The payment completed, and the funds are reserved for settlement. | `refunded`, `partially_refunded` |
| `failed` | The payment didn't complete. The payer's funds weren't moved. | None |
| `canceled` | You canceled the payment before it succeeded. | None |
| `refunded` | The full amount was refunded. | None |
| `partially_refunded` | Part of the amount was refunded. | `refunded` |

**Product owner note:** a payment isn't final until it reaches `succeeded`. Show customers a pending state for payments in `requires_action` or `processing`.

## Frequently asked questions

### Can a succeeded payment go back to processing?

No. Once a payment reaches `succeeded`, you can only refund it.
