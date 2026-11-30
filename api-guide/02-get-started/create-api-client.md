---
title: "How to create a Quillfern Pay API client"
description: "Create an API client in the Dashboard, copy its client ID and secret, and keep the secret on your server only."
schema: HowTo
---

# How to create a Quillfern Pay API client

## Quick answer

Create an API client in the Dashboard, copy its client ID and secret, and keep the secret on your server only.

An API client holds the credentials and scopes for one integration.

1. In the Dashboard, select **Developers** > **API clients** > **Create client**.
2. Name the client after one integration, and select only the scopes it needs. See [Scopes](../04-authentication/use-scopes.md).
3. Copy the client ID and client secret. The secret appears once, so store it safely.

Create a separate client for each integration. This lets you rotate one without affecting the others.

## Frequently asked questions

### Can I view the client secret again?

No. Copy it when you create the client. If you lose it, rotate the secret to get a new one. See [Rotate credentials](../04-authentication/rotate-credentials.md).
