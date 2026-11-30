---
title: "How Quillfern Pay webhook delivery and retries work"
description: "Respond with 2xx within 10 seconds. Quillfern Pay retries for up to 72 hours. Events can arrive out of order, so store processed IDs."
schema: WebPage
---

# How Quillfern Pay webhook delivery and retries work

## Quick answer

Respond with 2xx within 10 seconds. Quillfern Pay retries for up to 72 hours. Events can arrive out of order, so store processed IDs.

- **Respond quickly.** Return a 2xx status within 10 seconds. Process slow work asynchronously.
- **Retries.** If your endpoint doesn't return a 2xx status, Quillfern Pay retries with increasing delays for up to 72 hours.
- **Ordering.** Events can arrive out of order. Use the object's `status` and `created_at` fields to decide which update to apply.
- **Duplicates.** Each event has a unique `id`. Store processed IDs, and ignore duplicates.

## Frequently asked questions

### What should my endpoint return for an event I already processed?

Return a 2xx status. Quillfern Pay retries events that don't receive a 2xx response, so acknowledging a duplicate stops further retries.
