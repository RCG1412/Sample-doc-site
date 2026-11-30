---
title: "Quillfern Pay API payment method endpoints"
description: "Tokenize cards and verify UPI IDs with the Quillfern Pay API before you create payments."
schema: CollectionPage
---

# Quillfern Pay API payment method endpoints

## Quick answer

Tokenize cards and verify UPI IDs with the Quillfern Pay API before you create payments.

| Operation | Endpoint | Scope |
|---|---|---|
| [Tokenize a card](tokenize-card.md) | `POST /v1/cards` | methods.write |
| [Verify a UPI ID](verify-upi-id.md) | `GET /v1/upi/ids/{upi_id}/verify` | methods.write |
