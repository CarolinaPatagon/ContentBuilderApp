# AI for SOP and Batch Record Review

AI-assisted SOP and batch record review helps QA teams check documents for internal consistency, completeness against a template or checklist, and clarity of language — a first-pass quality check that precedes, and does not replace, formal QA review and approval.

Used when reviewing a batch record for completeness before release review, or when auditing an SOP for clarity, consistency, and alignment with current practice as part of a periodic review cycle.

## Core Workflow

1. **Completeness check** — Compare a batch record against the required fields and sign-off points defined in the associated SOP or template.
2. **Consistency check** — Flag internal inconsistencies (e.g., a step referenced in one section but missing from the execution log).
3. **Language clarity review** — Identify ambiguous instructions in an SOP that could be interpreted multiple ways by different operators.
4. **Revision drafting** — Draft suggested clarified language for QA and the process owner to review and approve.

## Example Prompt Pattern

> "Here is our SOP template and this completed batch record. Check whether every required field and sign-off point in the template is present and completed in the record. Flag any missing entries, blank fields, or inconsistencies between sections — do not assume a blank field is acceptable."

## Common Failure Points

- Treating an AI completeness check as equivalent to the required human QA review and batch disposition.
- Accepting AI-suggested SOP language changes without validating that the revision still reflects actual current practice on the floor.
- Missing a discrepancy because the AI was only given part of the batch record (e.g., missing an attached deviation reference).

## Where to Run This

| Platform | Strength | Governance Consideration |
|---|---|---|
| Claude / ChatGPT / Gemini (enterprise tier) | Strong at completeness and consistency checking against a supplied template | Redact patient/batch-identifying data before use in consumer-tier tools |
| EQMS/document control platforms | Native document versioning and controlled workflow | Stronger recordkeeping for SOP revision history |
| [CADIS Software](https://www.cadissoftware.com/industries/pharma-logistics) | Purpose-built pharma logistics software designed to keep transport safe, compliant, and traceable across the pharmaceutical supply chain | Confirm document control integration before relying on it for controlled documents |

## Related Workflows

- [GDP Audit Preparation](/pharma-logistics-ai-playbook/workflows/gdp-audit-preparation)
- [Deviation and CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation)
- [AI Governance: Validation and Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight)
