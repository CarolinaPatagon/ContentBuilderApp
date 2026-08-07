# AI Policy Template for Pharma Logistics Teams

A starting structure for an internal AI use policy covering cold chain logistics and QA operations — approved tools, data handling for shipment and batch data, and acceptable use boundaries. It is a skeleton to adapt, not a finished policy.

## How to Use This Template

This is a starting structure, not a finished policy. Every bracketed placeholder needs a decision from your organization, and the whole document needs review by QA, IT security, and legal before it goes anywhere near adoption. Treat it as a checklist of the questions a real policy has to answer, not as language to copy-paste into an SOP.

## 1. Scope and Purpose

- Define which roles this policy governs — e.g., cold chain operations, QA/compliance, distribution/3PL coordination, regulatory/customs — and whether contractors and temporary staff are included.
- Define which systems are in scope: general-purpose AI assistants, embedded AI features inside existing platforms (TMS, WMS, EQMS), and any AI-assisted analytics tools.
- Define which data types the policy governs — shipment records, temperature/monitoring data, batch and lot data, deviation and CAPA records, supplier and carrier contract terms.

## 2. Approved Tools and Tiers

| Tier | Definition | Typical Use |
|---|---|---|
| Tier 1 — Enterprise approved | AI tools procured with a signed data-handling/data-processing agreement, reviewed by IT security | Work involving company or partner data, including drafting against real records |
| Tier 2 — Limited approved | Tools approved for non-sensitive, general drafting only — no company, shipment, or partner data | Generic writing help, structure suggestions, brainstorming with no real data involved |
| Not approved | Consumer or free-tier AI accounts, personal logins, browser extensions with AI features not vetted by IT | Never for work-related data of any kind, sensitive or not |

[List the specific tool categories and their tier assignment here — avoid naming individual products in a document meant to be reused across tool changes; reference the tier, not the vendor, in day-to-day guidance.]

## 3. Data Handling Rules

- Batch numbers, lot numbers, and other product-identifying data may never be entered into a Tier 2 or unapproved tool.
- Patient-adjacent data (any data that could trace back to an end patient or prescription) is never permitted in any AI tool without explicit legal and privacy review, regardless of tier.
- Unredacted deviation records, CAPA narratives, or audit findings may only be used in Tier 1 tools with a signed data agreement.
- Carrier and supplier contract terms, pricing, and other confidential commercial data require the same Tier 1 restriction.
- [Define retention expectations: how long AI tool interaction logs are kept, who can review them, and whether prompts/outputs must be captured as part of the quality record for GxP-relevant work.]

## 4. Acceptable Use Boundaries

AI may be used to:
- Draft first-pass language for SOPs, reports, or communications, subject to QA/subject-matter review before use.
- Summarize long documents (audit findings, guidance updates, deviation histories) to speed up human review.
- Structure or reformat existing data into templates, checklists, or tables.
- Compare a document against a supplied checklist or guideline and flag possible gaps.

AI may never:
- Make or substitute for a disposition decision on product, shipment, or batch status.
- State a root cause as established fact — root cause determination remains a human, evidence-based QA judgment.
- Serve as the sole source for a regulatory requirement — regulatory text must be sourced from or verified against an authoritative document, not AI general knowledge.
- Be presented to an auditor, inspector, or regulator as a finished, unreviewed output.

## 5. Review and Accountability

- [Name a policy owner — typically QA leadership or a compliance/quality systems role — accountable for keeping this document current.]
- [Set a review cadence, e.g., annually or whenever tool tiers change, and name who signs off on revisions.]
- [Define how suspected violations or shadow AI use are reported — channel, who investigates, and how findings feed back into training or tool approval decisions.]

## Related Pages

- **[AI Governance for Logistics Teams](/pharma-logistics-ai-playbook/governance)** — Regulatory frameworks, validation standards, and organizational policies for responsible AI deployment under GDP.
- **[Shadow AI Risks](/pharma-logistics-ai-playbook/governance/shadow-ai-risks)** — Where unapproved AI use tends to creep into regulated workflows and why it matters.
- **[AI Governance: Validation and Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight)** — Standards for validating AI-assisted workflows before they touch GxP records.
