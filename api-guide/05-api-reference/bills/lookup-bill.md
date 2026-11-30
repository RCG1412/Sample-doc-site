---
title: "How to look up a bill with the Quillfern Pay API"
description: "Send POST /v1/bills/lookup with a biller ID and consumer number to get the amount due. Bills are valid for 24 hours."
schema: HowTo
---

# How to look up a bill with the Quillfern Pay API

## Quick answer

Send POST /v1/bills/lookup with a biller ID and consumer number to get the amount due. Bills are valid for 24 hours.

Retrieves the amount due for a customer's account with a biller.

**Endpoint:** `POST /v1/bills/lookup`. **Scope:** `bills.read`.

## Parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `biller_id` | string | Yes | ID returned by `GET /v1/billers`. |
| `consumer_number` | string | Yes | The customer's account number with the biller. |

## Response

`200 OK` with `bill_id`, `amount_due`, `due_date`, `billing_period`, and `customer_name`.

Show the customer the name and amount before you collect payment. Bills are valid for 24 hours. Look up the bill again after that.

## Frequently asked questions

### What if the amount due changes after lookup?

Look up the bill again. A payment with an amount that doesn't match the current `amount_due` is rejected unless the biller accepts partial payments.
