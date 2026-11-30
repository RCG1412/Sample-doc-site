---
title: "How to set up a Quillfern Pay webhook endpoint"
description: "Configure an HTTPS webhook endpoint in the Dashboard to receive payment and bill events from Quillfern Pay."
schema: HowTo
---

# How to set up a Quillfern Pay webhook endpoint

## Quick answer

Configure an HTTPS webhook endpoint in the Dashboard to receive payment and bill events from Quillfern Pay.

Webhooks notify your server when events occur, so your system can react without polling.

1. In the Dashboard, select **Developers** > **Webhooks** > **Add endpoint**.
2. Enter an HTTPS URL on your server.
3. Select the events you want to receive, such as payment.succeeded. See [Event types](../06-webhooks/event-types.md).
4. Copy the webhook secret and store it on your server.

Verify every request before you process it. See [Verify signatures](../06-webhooks/verify-signatures.md).

## Frequently asked questions

### Does my endpoint need to respond quickly?

Yes. Respond with a 2xx status within 10 seconds. Process slow work asynchronously. See [Delivery and retries](../06-webhooks/delivery-and-retries.md).
