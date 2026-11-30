---
title: "How to deactivate a QR code in the Quillfern Pay API"
description: "Send POST /v1/qr-codes/{qr_id}/deactivate to stop a QR code from accepting new payments. Payments in progress continue."
schema: HowTo
---

# How to deactivate a QR code in the Quillfern Pay API

## Quick answer

Send POST /v1/qr-codes/{qr_id}/deactivate to stop a QR code from accepting new payments. Payments in progress continue.

Stops a QR code from accepting new payments.

**Endpoint:** `POST /v1/qr-codes/{qr_id}/deactivate`. **Scope:** `qr.write`.

Payments already in progress continue. The response is `200 OK`.

## Frequently asked questions

### Does deactivating a code refund anything?

No. Deactivation only stops new payments. Refund completed payments separately.
