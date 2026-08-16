# 4PILLARS Civic Pledge Platform

A compliance-first open specification for transparent contributor-intent pledges and lawful, conditioned political-fundraising workflows.

> **Status: research and design only.** This repository does not accept, hold, route, invest, escrow, or disburse money. It is not a PAC, payment processor, bank, charity, or legal service.

## Why this exists

People should be able to express support for concrete public commitments without opaque fundraising practices. The design question is how to document that intent transparently while preserving contributor protections, campaign-finance compliance, privacy, and independent decision-making.

## Non-negotiable launch gates

No live fundraising, payment collection, escrow, or political disbursement may be enabled until the operating entity has, at minimum:

1. jurisdiction-specific campaign-finance counsel and a written compliance opinion;
2. the required committee registration, treasurer, designated depository, reporting, and recordkeeping structure;
3. contributor eligibility, limits, source-prohibition, refund, and disclosure controls;
4. a licensed or otherwise authorized custody/payment architecture that never commingles personal and committee funds;
5. a published condition, deadline, default recipient or refund path, and dispute process; and
6. security, privacy, fraud-prevention, audit-log, and incident-response controls independently reviewed before launch.

## Design constraint: conditions must be objective and independent

For a federal-law example, the FEC has approved a narrow arrangement for contributions conditioned on an **objective, easily determinable trigger outside the intermediary’s control**, with a date certain, a disclosed lawful default distribution or refund, and clear contributor communication. See [FEC Advisory Opinion 2019-01](https://www.fec.gov/updates/ao-2019-01/). Whether a proposed policy-decision condition meets that standard is fact-specific and requires counsel; the platform itself must not manufacture or control the triggering decision.

## Initial modules

- Contributor-intent and disclosure schema
- Objective-condition and deadline registry
- Eligibility, limit, and prohibited-source screening requirements
- Treasurer review queue and audit trail
- Refund/default-recipient decision logic
- Public reporting and privacy-minimization rules
- Red-team tests for coordination, coercion, bribery, and commingling risks

## Current contribution scope

Contributions are welcome only for research, policy, design, security, and compliance documentation. Do not submit payment credentials, contributor data, candidate coordination instructions, or code intended to move funds.

This is not legal advice. Any live system must be separately reviewed for the precise jurisdiction, election type, entity structure, and payment flow.
