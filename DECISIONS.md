# DECISIONS

## 1. Tenant + Role

JWT stores:

- userId
- tenantId
- role

Every database query is scoped by tenantId.

---

## 2. N+1

Product search uses a single query.

Compound index:

{
tenantId: 1,
name: 1
}

tenantId is first because every query is tenant scoped.

---

## 3. Client Trust

Client sends only:

- productId
- quantity

Server re-fetches:

- salePrice
- costPrice
- stock

Totals are always recalculated server-side.

---

## 4. No Oversell

Orders are created inside MongoDB transactions.

Stock is decremented using:

stock >= quantity

conditional updates.

Concurrent purchases cannot push stock below zero.

---

## 5. Margin Protection

Cashier APIs use DTOs that never serialize costPrice or margin.

Protection is enforced at the API/data layer.

---

## 6. Webhook Idempotency

Processed eventIds are stored in PaymentEvents.

Duplicate webhooks have no additional effect.

---

## 7. Missing Tenant

Requests with missing or unknown tenant are rejected with 401 Unauthorized.

System follows fail-closed behavior.

---

## 8. Priorities

Prioritized:

- tenant isolation
- stock correctness
- margin protection
- webhook idempotency

Would push back on:

Redis key invalidation strategy should be clarified for large-scale production workloads.
