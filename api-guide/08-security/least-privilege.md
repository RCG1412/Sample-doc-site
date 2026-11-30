---
title: "Least privilege for Quillfern Pay API clients"
description: "Create a separate API client for each integration and request only the scopes it needs."
schema: WebPage
---

# Least privilege for Quillfern Pay API clients

## Quick answer

Create a separate API client for each integration and request only the scopes it needs.

- Create a separate API client for each integration.
- Request only the scopes that integration needs. See [Scopes](../04-authentication/use-scopes.md).
- Rotate a client's secret without affecting other clients.

A separate client per integration limits the damage if one secret is exposed.
