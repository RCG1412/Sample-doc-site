---
title: "Quillfern Pay API versioning policy"
description: "The version appears in the URL, such as /v1. Adding optional fields and event types doesn't require a new version. Removing or renaming fields does."
schema: WebPage
---

# Quillfern Pay API versioning policy

## Quick answer

The version appears in the URL, such as /v1. Adding optional fields and event types doesn't require a new version. Removing or renaming fields does.

The API version appears in the URL, such as `/v1`.

## Changes without a new version

- Adding new optional request parameters.
- Adding new response fields.
- Adding new event types. Ignore events you don't handle.

## Changes that need a new version

- Removing or renaming fields.
- Changing the meaning of an existing value.
- Making an optional parameter required.

## Frequently asked questions

### Will my integration break if new fields appear?

No, if your code ignores unknown fields. Build parsers that accept fields you don't use.
