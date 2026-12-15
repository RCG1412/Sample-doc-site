---
title: "How xyz Pay protects card data in the API"
description: "xyz Pay collects card details in hosted fields and returns a token. Don't send raw card numbers or security codes to your server."
schema: WebPage
---

# How xyz Pay protects card data in the API

## Quick answer

xyz Pay collects card details in hosted fields and returns a token. Don't send raw card numbers or security codes to your server.

xyz Pay collects card details in hosted fields in your web or mobile app. The API returns a token that represents the card.

- Don't send raw card numbers or security codes to your server.
- Don't store card numbers or security codes.
- Using tokens keeps your integration out of scope for card data storage requirements.

## Frequently asked questions

### What if my server receives a card number by mistake?

Don't store it. Remove it from your logs and tell your security team. Then update the integration to use hosted fields.
