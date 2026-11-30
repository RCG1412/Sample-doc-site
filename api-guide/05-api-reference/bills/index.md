---
title: "Quillfern Pay API bill payment endpoints"
description: "List billers, look up bills, and pay electricity and gas bills with the Quillfern Pay API."
schema: CollectionPage
---

# Quillfern Pay API bill payment endpoints

## Quick answer

List billers, look up bills, and pay electricity and gas bills with the Quillfern Pay API.

Use these endpoints in order: list billers, look up the bill, then pay it.

| Step | Operation | Endpoint | Scope |
|---|---|---|---|
| 1 | [List billers](list-billers.md) | `GET /v1/billers` | bills.read |
| 2 | [Look up a bill](lookup-bill.md) | `POST /v1/bills/lookup` | bills.read |
| 3 | [Pay a bill](pay-bill.md) | `POST /v1/bills/{bill_id}/payments` | bills.write |
