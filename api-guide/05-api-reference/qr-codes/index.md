---
title: "xyz Pay API QR code endpoints"
description: "Create and deactivate static and dynamic QR codes for in-person payments with the xyz Pay API."
schema: CollectionPage
---

# xyz Pay API QR code endpoints

Create and deactivate static and dynamic QR codes for in-person payments with the xyz Pay API.

| Operation | Endpoint | Scope |
|---|---|---|
| [Create a QR code](create-qr-code.md) | `POST /v1/qr-codes` | qr.write |
| [Deactivate a QR code](deactivate-qr-code.md) | `POST /v1/qr-codes/{qr_id}/deactivate` | qr.write |
