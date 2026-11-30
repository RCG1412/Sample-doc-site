---
title: "Quillfern Pay API TLS and secret requirements"
description: "Requests over plain HTTP are rejected. Keep client and webhook secrets on your server only."
schema: WebPage
---

# Quillfern Pay API TLS and secret requirements

## Quick answer

Requests over plain HTTP are rejected. Keep client and webhook secrets on your server only.

- **TLS.** All API calls require TLS 1.2 or later. Requests over plain HTTP are rejected.
- **Secrets.** Keep client secrets and webhook secrets on your server. Never place them in a mobile app or browser.
- **Rotation.** Rotate secrets from the Dashboard if you suspect exposure. Rotation takes effect immediately. See [Rotate credentials](../04-authentication/rotate-credentials.md).

## Frequently asked questions

### Can I use TLS 1.0 or 1.1?

No. Use TLS 1.2 or later.
