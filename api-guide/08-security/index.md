---
title: "Quillfern Pay API security"
description: "All calls require TLS 1.2 or later. Card data is tokenized, and each integration uses its own client with the fewest scopes it needs."
schema: WebPage
---

# Quillfern Pay API security

## Quick answer

All calls require TLS 1.2 or later. Card data is tokenized, and each integration uses its own client with the fewest scopes it needs.

Quillfern Pay protects the API with these controls:

- [TLS and secrets](tls-and-secrets.md): encrypted connections and secret handling.
- [Card data](card-data.md): hosted fields and tokenization.
- [Least privilege](least-privilege.md): one client per integration, with only the scopes it needs.
- [Audit logs](audit-logs.md): a record of every API call.
