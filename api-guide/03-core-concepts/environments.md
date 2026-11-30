---
title: "Quillfern Pay sandbox and production environments"
description: "The sandbox is for development and testing with no real money. Production is for live transactions after account activation."
schema: WebPage
---

# Quillfern Pay sandbox and production environments

## Quick answer

The sandbox is for development and testing with no real money. Production is for live transactions after account activation.

The API has two environments. Each one has its own credentials, webhook endpoints, and data.

| Environment | Base URL | Purpose |
|---|---|---|
| Sandbox | https://sandbox.api.quillfernpay.example/v1 | Development and testing. No real money moves. |
| Production | https://api.quillfernpay.example/v1 | Live transactions. Requires an activated account. |

Sandbox and production use separate credentials, separate webhook endpoints, and separate data. Test data doesn't carry over to production.

## Frequently asked questions

### Can I use the same credentials in both environments?

No. Create credentials for each environment in the Dashboard.
