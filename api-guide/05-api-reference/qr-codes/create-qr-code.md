---
title: "How to create a QR code with the Quillfern Pay API"
description: "Send POST /v1/qr-codes with type static or dynamic. Render qr_payload or display image_url. Dynamic codes expire after 15 minutes by default."
schema: HowTo
---

# How to create a QR code with the Quillfern Pay API

## Quick answer

Send POST /v1/qr-codes with type static or dynamic. Render qr_payload or display image_url. Dynamic codes expire after 15 minutes by default.

Creates a QR code that a customer scans to pay.

**Endpoint:** `POST /v1/qr-codes`. **Scope:** `qr.write`.

Quillfern Pay supports two types:

- **Static** codes display on a counter or sign. They can be reused. The customer enters the amount unless you set one.
- **Dynamic** codes are tied to one amount and one order. They can be used once and expire after 15 minutes by default.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `type` | string | Yes | `static` or `dynamic`. |
| `amount` | integer | Dynamic only | Amount in the smallest currency unit. |
| `currency` | string | Dynamic only | Three-letter ISO 4217 code. |
| `payment_methods` | array | No | Any of `wallet` or `upi`. Defaults to the methods available in your region. |
| `expires_in` | integer | No | Seconds until a dynamic code expires. Maximum 3600. Default 900. |
| `metadata` | object | No | Up to 20 key-value pairs. |

## Response

`201 Created` with `qr_payload`, `image_url`, and `expires_at`.

Render `qr_payload` as a QR code in your own app, or display the image at `image_url`. When a customer scans the code, Quillfern Pay creates a payment and sends a `qr.payment_received` webhook.

## Frequently asked questions

### Can a dynamic code be paid twice?

No. A dynamic code is single-use. After one payment, it stops accepting payments.
