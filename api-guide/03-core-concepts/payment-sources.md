---
title: "Quillfern Pay payment sources: wallet, card, and UPI"
description: "Each payment is funded by a wallet, a card token, or a UPI ID linked to a bank account. UPI is available only where supported."
schema: WebPage
---

# Quillfern Pay payment sources: wallet, card, and UPI

## Quick answer

Each payment is funded by a wallet, a card token, or a UPI ID linked to a bank account. UPI is available only where supported.

Each payment names a source that funds it.

- **Wallet**: uses the balance in a Quillfern Pay wallet. Set `type` to `wallet` and include `wallet_id`.
- **Card**: uses a card token from the tokenization endpoint. Set `type` to `card` and include `card_token`. See [Tokenize a card](../05-api-reference/payment-methods/tokenize-card.md).
- **UPI**: uses a UPI ID linked to a bank account. Set `type` to `upi` and include `upi_id`. Available where UPI is supported. See [Verify a UPI ID](../05-api-reference/payment-methods/verify-upi-id.md).

## Example source objects

```json
{"type": "wallet", "wallet_id": "wal_test_2001"}
{"type": "card", "card_token": "tok_card_8Vw3kP"}
{"type": "upi", "upi_id": "testpayer@quillfern-test"}
```
