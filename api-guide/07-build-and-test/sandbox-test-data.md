---
title: "Quillfern Pay sandbox test data"
description: "Test wallets, test cards, a test UPI ID, and a test biller for the sandbox. None of them represent real accounts."
schema: WebPage
---

# Quillfern Pay sandbox test data

## Quick answer

Test wallets, test cards, a test UPI ID, and a test biller for the sandbox. None of them represent real accounts.

Use these values in the sandbox. They don't represent real accounts.

| Item | Test value | Result |
|---|---|---|
| Wallet `wal_test_2001` | Balance is sufficient. | Payments succeed. |
| Wallet `wal_test_2002` | Balance is insufficient. | Payments return `failed` with `insufficient_funds`. |
| Card `9000 0000 0000 0001` | Any future expiry, any CVV. | Payments succeed. |
| Card `9000 0000 0000 0002` | Any future expiry, any CVV. | Payments return `payment_declined`. |
| UPI ID `testpayer@quillfern-test` | Active. | Payments succeed after a test PIN of `123456`. |
| Biller `bil_test_elec` | Returns a sample bill for any consumer number that starts with 1. | Bill lookups and payments succeed. |

## Frequently asked questions

### Can I use real card numbers in the sandbox?

No. Use only the test card numbers in this table.
