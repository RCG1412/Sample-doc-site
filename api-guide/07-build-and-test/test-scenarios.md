---
title: "Quillfern Pay API test scenarios by payment method"
description: "End-to-end test cases for wallet, card, UPI, QR code, and bill flows in the sandbox, including the duplicate-payment check."
schema: HowTo
---

# Quillfern Pay API test scenarios by payment method

## Quick answer

End-to-end test cases for wallet, card, UPI, QR code, and bill flows in the sandbox, including the duplicate-payment check.

- **Wallet.** Test a successful payment with `wal_test_2001`, then an insufficient-funds failure with `wal_test_2002`.
- **Card.** Test a successful payment with the first test card, and a declined payment with the second.
- **UPI.** Test the full flow with the test UPI ID, including a wrong PIN to confirm your error handling.
- **QR codes.** Create a dynamic code, scan it in the sandbox, and confirm that your server receives `qr.payment_received`. Then let a second code expire to confirm `qr.expired`.
- **Bills.** Look up a bill, pay it, and then pay it again with the same idempotency key to confirm that no duplicate payment is created.
