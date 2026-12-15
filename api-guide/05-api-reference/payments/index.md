---
title: "xyz Pay API payments endpoints"
description: "Create, retrieve, list, cancel, and refund payments with the xyz Pay API."
schema: CollectionPage
---

# xyz Pay API payments endpoints

Create, retrieve, list, cancel, and refund payments with the xyz Pay API.

| Operation | Endpoint | Scope |
|---|---|---|
| [Create a payment](create-payment.md) | `POST /v1/payments` | payments.write |
| [Retrieve a payment](retrieve-payment.md) | `GET /v1/payments/{payment_id}` | payments.read |
| [List payments](list-payments.md) | `GET /v1/payments` | payments.read |
| [Cancel a payment](cancel-payment.md) | `POST /v1/payments/{payment_id}/cancel` | payments.write |
| [Refund a payment](refund-payment.md) | `POST /v1/payments/{payment_id}/refunds` | payments.write |
