---
title: "Quillfern Pay API QR code endpoints"
description: "Create and deactivate static and dynamic QR codes for in-person payments with the Quillfern Pay API."
schema: CollectionPage
---

# Quillfern Pay API QR code endpoints

## Quick answer

Create and deactivate static and dynamic QR codes for in-person payments with the Quillfern Pay API.

| Operation | Endpoint | Scope |
|---|---|---|
| [Create a QR code](create-qr-code.md) | `POST /v1/qr-codes` | qr.write |
| [Deactivate a QR code](deactivate-qr-code.md) | `POST /v1/qr-codes/{qr_id}/deactivate` | qr.write |
