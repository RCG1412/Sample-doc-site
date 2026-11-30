---
title: "Quillfern Pay API payment methods by capability"
description: "Wallet, UPI, and card availability for payments, QR codes, and bills. UPI depends on region; the API returns an error for unavailable methods."
schema: FAQPage
---

# Quillfern Pay API payment methods by capability

## Quick answer

Wallet, UPI, and card availability for payments, QR codes, and bills. UPI depends on region; the API returns an error for unavailable methods.

Availability depends on the method and on your region. The API returns an error if you request a method that isn't available.

| Method | Payments | QR codes | Bills |
|---|---|---|---|
| Wallet | Available in all regions | Available in all regions | Available in all regions |
| UPI | Available where UPI is supported | Available where UPI is supported | Available where UPI is supported |
| Card | Available in all regions | Not available | Available in all regions |

## Frequently asked questions

### Can I use UPI in every region?

No. UPI is available only where it's supported. Request a wallet or card payment in other regions.

### What happens if I request an unavailable method?

The API returns an error. Check the method before you create the payment, or handle the error and offer another method.
