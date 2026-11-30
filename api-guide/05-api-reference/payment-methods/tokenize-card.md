---
title: "How to tokenize a card with the Quillfern Pay API"
description: "Collect card details in Quillfern Pay's hosted fields, then send POST /v1/cards to receive a card token. Your server never receives the full card number."
schema: HowTo
---

# How to tokenize a card with the Quillfern Pay API

## Quick answer

Collect card details in Quillfern Pay's hosted fields, then send POST /v1/cards to receive a card token. Your server never receives the full card number.

Stores a card and returns a card token.

**Endpoint:** `POST /v1/cards`. **Scope:** `methods.write`.

Card details are collected by Quillfern Pay's hosted fields in your web or mobile app. Your server never receives the full card number or security code.

## Response

`201 Created` with:

- `card_token`: use this as the `source` in payment requests.
- `brand`
- `last4`
- `expiry_month`
- `expiry_year`

## Frequently asked questions

### Can I store the full card number on my server?

No. Quillfern Pay tokenizes the card in hosted fields, so your server only handles the token.
