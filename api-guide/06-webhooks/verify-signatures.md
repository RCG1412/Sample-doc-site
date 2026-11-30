---
title: "How to verify Quillfern Pay webhook signatures"
description: "Check the Quillfern-Signature header with HMAC-SHA256 and your webhook secret, then reject requests with timestamps more than five minutes old."
schema: HowTo
---

# How to verify Quillfern Pay webhook signatures

## Quick answer

Check the Quillfern-Signature header with HMAC-SHA256 and your webhook secret, then reject requests with timestamps more than five minutes old.

Each webhook request includes a `Quillfern-Signature` header in this format:

```
t=<timestamp>,v1=<signature>
```

The signature is an HMAC-SHA256 hash of the timestamp, a period, and the raw request body, signed with your webhook secret.

## Verify a webhook

1. Read the raw request body before parsing JSON.
2. Compute the HMAC-SHA256 of `<timestamp>.<raw body>` using your webhook secret.
3. Compare the result with `v1` using a constant-time comparison.
4. Reject the request if the timestamp is more than five minutes old.

## Frequently asked questions

### Why must I use the raw body?

JSON parsing changes whitespace and key order, so the signature won't match a re-serialized body. Verify the bytes exactly as they were sent.
