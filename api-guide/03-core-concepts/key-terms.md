---
title: "Quillfern Pay API key terms"
description: "Definitions of access token, scope, idempotency key, dynamic and static QR code, tokenization, and webhook terms used in the API."
schema: WebPage
---

# Quillfern Pay API key terms

## Quick answer

Definitions of access token, scope, idempotency key, dynamic and static QR code, tokenization, and webhook terms used in the API.

| Term | Meaning |
|---|---|
| Access token | A short-lived credential that your server sends with each request. Tokens expire after 3600 seconds. |
| Amount | An integer in the smallest currency unit. For example, 2500 means 25.00 in a currency with two decimal places. |
| API client | The credentials you create in the Dashboard for one integration. |
| Bearer token | The token type used in the Authorization header, in the format `Bearer` followed by the access token. |
| Bill | An amount due from a customer to a biller. Bills are valid for 24 hours after lookup. |
| Biller | A utility company or service provider that accepts bill payments through Quillfern Pay. |
| Card token | An identifier that represents a stored card. Use it as the source in payment requests. |
| Client credentials | The OAuth 2.0 grant type that exchanges a client ID and secret for an access token. |
| Consumer number | The customer's account number with a biller. It appears on the customer's bill. |
| Cursor | A value returned in `next_cursor` that you pass in `starting_after` to get the next page. |
| Dynamic QR code | A single-use QR code tied to one amount and one order. |
| Environment | A separate copy of the API for development (sandbox) or live transactions (production). |
| Hosted fields | Secure input fields that Quillfern Pay provides to collect card details. |
| HMAC-SHA256 | The hashing method used to create webhook signatures. |
| Idempotency key | A unique value that prevents a repeated request from creating a duplicate. |
| Metadata | Up to 20 key-value pairs that store your own reference data, such as an order ID. |
| Partial refund | A refund for less than the full payment amount. |
| Payment | A request to move money from a payment source to your account. |
| Payment source | The wallet, card token, or UPI ID that funds a payment. |
| Payment status | The current state of a payment. |
| PCI DSS scope | The set of systems that handle card data and must meet PCI DSS requirements. |
| Rate limit | The maximum number of requests your API client can make per second. |
| Refund | A return of all or part of a successful payment to the payer's original source. |
| Request ID | A unique identifier returned in every error response. |
| Sandbox | The test environment, where no real money moves. |
| Scope | A permission attached to an access token. |
| Settlement | The transfer of collected funds to your account. |
| Static QR code | A reusable QR code displayed at a location. |
| Tokenization | Replacing sensitive card data with a token that represents the card. |
| UPI ID | An address linked to a bank account that a payer uses to send money. |
| Webhook | An HTTP request that Quillfern Pay sends to your server when an event occurs. |
| Webhook secret | The key you use to verify the signature on each webhook request. |
