---
title: "Quillfern Pay API endpoint summary"
description: "A table of all 13 Quillfern Pay API endpoints with method, path, purpose, and required scope."
schema: WebPage
---

# Quillfern Pay API endpoint summary

## Quick answer

A table of all 13 Quillfern Pay API endpoints with method, path, purpose, and required scope.

All paths are relative to the base URL for your environment: `https://sandbox.api.quillfernpay.example/v1` for the sandbox, or `https://api.quillfernpay.example/v1` for production.

| Method | Path | Purpose | Scope |
|---|---|---|---|
| POST | /oauth/token | Request an access token. | Client credentials |
| POST | /payments | Create a payment. | payments.write |
| GET | /payments | List payments. | payments.read |
| GET | /payments/{payment_id} | Retrieve a payment. | payments.read |
| POST | /payments/{payment_id}/cancel | Cancel a payment that requires action. | payments.write |
| POST | /payments/{payment_id}/refunds | Refund all or part of a payment. | payments.write |
| POST | /qr-codes | Create a static or dynamic QR code. | qr.write |
| POST | /qr-codes/{qr_id}/deactivate | Stop a QR code from accepting payments. | qr.write |
| GET | /billers | List billers for a category. | bills.read |
| POST | /bills/lookup | Look up the amount due on a bill. | bills.read |
| POST | /bills/{bill_id}/payments | Pay a bill returned by a lookup. | bills.write |
| POST | /cards | Tokenize a card. | methods.write |
| GET | /upi/ids/{upi_id}/verify | Verify that a UPI ID is active. | methods.write |

Webhook endpoints aren't part of the API. You configure them in the Dashboard. See [Webhooks](../06-webhooks/index.md).

Every endpoint requires an `Authorization` header with a Bearer token. Endpoints that create objects also accept an `Idempotency-Key` header. It's required for `POST /payments`, `POST /payments/{payment_id}/refunds`, and `POST /bills/{bill_id}/payments`.
