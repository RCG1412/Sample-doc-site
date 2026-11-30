---
title: "How to list Quillfern Pay payments"
description: "Send GET /v1/payments to list payments, newest first. Filter by status, source type, and creation date."
schema: HowTo
---

# How to list Quillfern Pay payments

## Quick answer

Send GET /v1/payments to list payments, newest first. Filter by status, source type, and creation date.

Returns payments, newest first.

**Endpoint:** `GET /v1/payments`. **Scope:** `payments.read`.

## Query parameters

| Parameter | Type | Description |
|---|---|---|
| `limit` | integer | Items per page. Default 50, maximum 100. |
| `starting_after` | string | Cursor from the previous page's `next_cursor`. |
| `status` | string | Filter by payment status. |
| `source_type` | string | Filter by `wallet`, `card`, or `upi`. |
| `created_after` | timestamp | Return payments created after this time. |
| `created_before` | timestamp | Return payments created before this time. |

## Response

The response returns `200 OK` with a `data` array, a `has_more` flag, and a `next_cursor` value. See [Pagination](../pagination.md).

## Frequently asked questions

### How do I list only failed payments?

Set `status=failed` in the query.
