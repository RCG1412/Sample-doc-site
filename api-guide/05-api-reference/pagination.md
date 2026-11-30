---
title: "How pagination works in the Quillfern Pay API"
description: "List endpoints return 50 items by default and up to 100 with the limit parameter. Use next_cursor with starting_after to get the next page."
schema: WebPage
---

# How pagination works in the Quillfern Pay API

## Quick answer

List endpoints return 50 items by default and up to 100 with the limit parameter. Use next_cursor with starting_after to get the next page.

List endpoints return up to 50 items per page by default. Use the `limit` parameter to request up to 100 items.

Each list response includes a `has_more` flag and a `next_cursor` value when more results exist. To get the next page, pass the cursor in the `starting_after` parameter.

## Example

```bash
curl "https://sandbox.api.quillfernpay.example/v1/payments?limit=20&starting_after=pay_7Qd82kLx" \
  -H "Authorization: Bearer $ACCESS_TOKEN"
```

## Frequently asked questions

### What if has_more is false but I expect more results?

Check your filters. The list returns only the items that match your query parameters.
