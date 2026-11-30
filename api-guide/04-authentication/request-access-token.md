---
title: "How to request a Quillfern Pay access token"
description: "Send your client ID and secret to POST /v1/oauth/token with the client_credentials grant. The token expires after 3600 seconds."
schema: HowTo
---

# How to request a Quillfern Pay access token

## Quick answer

Send your client ID and secret to POST /v1/oauth/token with the client_credentials grant. The token expires after 3600 seconds.

Request an access token from your server by using the client credentials grant.

**Endpoint:** `POST /v1/oauth/token`. Send the client ID and secret with HTTP Basic authentication.

```bash
curl https://sandbox.api.quillfernpay.example/v1/oauth/token \
  -u "client_id:client_secret" \
  -d "grant_type=client_credentials" \
  -d "scope=payments.write payments.read"
```

The response contains an access token that expires in 3600 seconds:

```json
{"access_token": "qfp_at_live_4f9c2e7a1b8d", "token_type": "Bearer", "expires_in": 3600, "scope": "payments.write payments.read"}
```

## Send the token

Include the token in the `Authorization` header:

```
Authorization: Bearer qfp_at_live_4f9c2e7a1b8d
```

Request a new token before the current one expires.

## Frequently asked questions

### What happens if I use an expired token?

The API returns `401 Unauthorized`. Request a new token and retry.
