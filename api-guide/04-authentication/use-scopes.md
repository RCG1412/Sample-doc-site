---
title: "Quillfern Pay API scopes explained"
description: "Scopes limit what an access token can do. Request only the scopes your integration needs. A missing scope returns 403."
schema: WebPage
---

# Quillfern Pay API scopes explained

## Quick answer

Scopes limit what an access token can do. Request only the scopes your integration needs. A missing scope returns 403.

Scopes limit what a token can do. Request only the scopes your integration needs.

| Scope | Allows |
|---|---|
| `payments.read` | Retrieve and list payments and refunds. |
| `payments.write` | Create, cancel, and refund payments. |
| `qr.write` | Create and deactivate QR codes. |
| `bills.read` | Look up billers and bills. |
| `bills.write` | Pay bills. |
| `methods.write` | Tokenize cards and verify UPI IDs. |

A request that uses a token without the required scope returns a `403` error.

## Frequently asked questions

### Can I add scopes to an existing token?

No. Request a new token that includes the scopes you need.
