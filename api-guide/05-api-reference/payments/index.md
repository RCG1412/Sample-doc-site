---
title: "Quillfern Pay API payments endpoints"
description: "Create, retrieve, list, cancel, and refund payments with the Quillfern Pay API."
schema: CollectionPage
---

# Quillfern Pay API payments endpoints

## Quick answer

Create, retrieve, list, cancel, and refund payments with the Quillfern Pay API.

| Operation | Endpoint | Scope |
|---|---|---|
| [Create a payment](create-payment.md) | `POST /v1/payments` | payments.write |
| [Retrieve a payment](retrieve-payment.md) | `GET /v1/payments/{payment_id}` | payments.read |
| [List payments](list-payments.md) | `GET /v1/payments` | payments.read |
| [Cancel a payment](cancel-payment.md) | `POST /v1/payments/{payment_id}/cancel` | payments.write |
| [Refund a payment](refund-payment.md) | `POST /v1/payments/{payment_id}/refunds` | payments.write |
