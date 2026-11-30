---
title: "How to list billers in the Quillfern Pay API"
description: "Send GET /v1/billers?category=electricity or gas to list billers available for your account's region."
schema: HowTo
---

# How to list billers in the Quillfern Pay API

## Quick answer

Send GET /v1/billers?category=electricity or gas to list billers available for your account's region.

Returns the billers available for a category.

**Endpoint:** `GET /v1/billers`. **Scope:** `bills.read`.

| Query parameter | Type | Required | Description |
|---|---|---|---|
| `category` | string | Yes | `electricity` or `gas`. |

The list depends on the region of your account. The response is `200 OK`.

## Frequently asked questions

### Why is a biller missing from the list?

The biller may not serve your account's region. Check the category, and contact support if a biller you need is missing.
