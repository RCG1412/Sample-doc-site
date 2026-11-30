---
title: "How to verify a UPI ID with the Quillfern Pay API"
description: "Send GET /v1/upi/ids/{upi_id}/verify to confirm a UPI ID is active and return the account holder's name before you pay."
schema: HowTo
---

# How to verify a UPI ID with the Quillfern Pay API

## Quick answer

Send GET /v1/upi/ids/{upi_id}/verify to confirm a UPI ID is active and return the account holder's name before you pay.

Checks that a UPI ID is active and returns the account holder's name for confirmation.

**Endpoint:** `GET /v1/upi/ids/{upi_id}/verify`. **Scope:** `methods.write`. Available where UPI is supported.

## Responses

- `200 OK`: the UPI ID is active. The response includes the account holder's name.
- `404 Not Found`: the UPI ID doesn't exist.

Show the account holder's name to your user before they send money, so they can confirm the recipient.
