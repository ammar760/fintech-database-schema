# Enterprise FinTech Relational Database Schema (PostgreSQL / Prisma)

This repository demonstrates the baseline database architecture and schema design I utilize for high-volume FinTech gateways and payment routing systems.

While my production database architectures (involving T24 Core Banking mappings, ISO 8583 normalization, and ATM switch routing) are proprietary and under NDA, this schema illustrates my standard practices for maintaining absolute data integrity in financial systems.

### 🛡️ Architectural Principles Demonstrated
* **ACID Compliance & Data Integrity:** Strict relational constraints and foreign keys to prevent orphaned records.
* **Floating-Point Avoidance:** Utilizing `BigInt` for all financial amounts to eliminate IEEE 754 rounding errors.
* **Idempotency Support:** Built-in `idempotencyKey` constraints to prevent duplicate transaction execution during network retries.
* **Optimistic Locking:** Implementation of `version` control columns to prevent race conditions during concurrent transaction updates.
* **High-Performance Indexing:** Strategic use of `@@index` on high-cardinality lookup columns for millisecond query performance.
* **Flexible Audit Trails:** Utilizing `JSONB` columns in immutable audit logs to store raw third-party banking API payloads without breaking the relational model.

### ⚙️ Tech Stack
* **Database:** PostgreSQL
* **ORM:** Prisma
* **Language:** TypeScript