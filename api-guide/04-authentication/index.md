---
title: "How to authenticate with the Quillfern Pay API"
description: "The Quillfern Pay API uses OAuth 2.0 client credentials. Exchange your client ID and secret for an access token, then send it as a Bearer token."
schema: HowTo
---

# How to authenticate with the Quillfern Pay API

## Quick answer

The Quillfern Pay API uses OAuth 2.0 client credentials. Exchange your client ID and secret for an access token, then send it as a Bearer token.

The API uses OAuth 2.0 with the client credentials grant. Your server exchanges its client ID and secret for a short-lived access token, then sends that token with each request.

1. Request an access token from your server. See [Request an access token](request-access-token.md).
2. Send the token in the `Authorization` header with each request.
3. Request a new token before the current one expires. Don't request a token for every API call.

Scopes limit what each token can do. See [Use scopes](use-scopes.md). Rotate secrets when you suspect exposure. See [Rotate credentials](rotate-credentials.md).

## Frequently asked questions

### Can I call the API from a mobile app?

Don't put client secrets in a mobile app or browser. Call the API from your server, and let your app talk to your server.
