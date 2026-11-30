---
title: "Quillfern Pay API request and response conventions"
description: "The API uses JSON, integer amounts in the smallest currency unit, ISO 4217 currency codes, ISO 8601 UTC timestamps, and snake_case fields."
schema: WebPage
---

# Quillfern Pay API request and response conventions

## Quick answer

The API uses JSON, integer amounts in the smallest currency unit, ISO 4217 currency codes, ISO 8601 UTC timestamps, and snake_case fields.

These rules apply to every endpoint.

- **Format.** Requests and responses use JSON. Send `Content-Type: application/json` with every request that has a body.
- **Amounts.** Amounts are integers in the smallest currency unit. For example, 2500 means 25.00 in a currency with two decimal places. The API doesn't accept decimal amounts.
- **Currency.** Currencies use three-letter ISO 4217 codes, such as `USD`.
- **Timestamps.** Timestamps use ISO 8601 format in UTC, such as `2026-11-26T10:15:30Z`.
- **Identifiers.** Each object has a prefixed ID. Examples include `pay_` for payments, `ref_` for refunds, `qr_` for QR codes, and `bill_` for bills.
- **Field names.** Field names use `snake_case`.
- **Metadata.** Most objects accept a `metadata` object with up to 20 string key-value pairs. Use it to store your own order or invoice IDs. Quillfern Pay returns metadata unchanged.

## Frequently asked questions

### Can I send amounts with decimals?

No. Convert the amount to the smallest currency unit first. For example, send 2500 for 25.00.
