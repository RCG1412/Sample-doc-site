---
title: "How to test the Quillfern Pay API"
description: "Test every payment method, QR code, bill, and error path in the sandbox using the test data and scenarios."
schema: HowTo
---

# How to test the Quillfern Pay API

## Quick answer

Test every payment method, QR code, bill, and error path in the sandbox using the test data and scenarios.

Use the sandbox to test every payment method, QR code, and bill flow before you go live.

1. Run each scenario in [Test scenarios](test-scenarios.md) using the values in [Sandbox test data](sandbox-test-data.md).
2. Confirm your server handles failures and retries correctly. See [Error handling patterns](error-handling-patterns.md).
3. Confirm your webhook endpoint receives and verifies each event.

No test value represents a real account.
