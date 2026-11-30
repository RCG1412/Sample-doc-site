---
title: "How to rotate Quillfern Pay API credentials"
description: "Rotate client and webhook secrets from the Dashboard if you suspect exposure. Update your server first, because rotation takes effect immediately."
schema: HowTo
---

# How to rotate Quillfern Pay API credentials

## Quick answer

Rotate client and webhook secrets from the Dashboard if you suspect exposure. Update your server first, because rotation takes effect immediately.

Rotate client secrets and webhook secrets from the Dashboard if you suspect exposure. Rotation takes effect immediately, so update your server first.

1. Update your server with the new secret before you rotate.
2. In the Dashboard, select the client or webhook, and then select **Rotate secret**.
3. Confirm the change.

Create a separate API client for each integration so that you can rotate one without affecting the others.

## Frequently asked questions

### What happens to requests that use the old secret after rotation?

They fail. Update all servers that use the secret before you rotate it.
