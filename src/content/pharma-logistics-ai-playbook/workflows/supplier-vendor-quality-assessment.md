# AI for Supplier and Vendor Quality Assessment

AI-assisted supplier and vendor quality assessment helps QA teams review supplier audit responses, quality agreements, and historical performance data to support supplier qualification and periodic requalification decisions — organizing evidence for the QA reviewer rather than issuing a qualification verdict.

Used when qualifying a new supplier or vendor (packaging materials, transport equipment, cold chain monitoring devices), or during periodic requalification review of an existing supplier relationship.

## Core Workflow

1. **Questionnaire and evidence review** — Compare supplier-submitted quality questionnaire responses against required evidence (certifications, audit reports, quality agreement terms).
2. **Historical performance check** — Summarize the supplier's documented complaint, deviation, and corrective action history from internal records.
3. **Gap flagging** — Identify questionnaire responses lacking supporting documentation or appearing inconsistent with historical performance data.
4. **Summary drafting** — Structure findings into the qualification or requalification summary for QA sign-off.

## Example Prompt Pattern

> "Here is the supplier's completed quality questionnaire, their quality certifications, and our internal record of complaints and deviations linked to this supplier over the past 2 years. Identify any questionnaire response not supported by an attached document, and any historical issue not addressed in their response."

## Common Failure Points

- Accepting a supplier's self-reported certification status without independently verifying it against the certifying body or a current certificate.
- Using an informal AI tool to store or process supplier quality agreements without governance oversight — a pattern covered in [AI Governance: Shadow AI Risks](/pharma-logistics-ai-playbook/governance/shadow-ai-risks).
- Treating a clean questionnaire review as sufficient for qualification without the required on-site or documented audit where applicable.

## Where to Run This

| Platform | Strength | Governance Consideration |
|---|---|---|
| Claude / ChatGPT / Gemini (enterprise tier) | Strong at cross-referencing questionnaire responses against supporting documents | Confirm supplier quality agreements are handled under an approved data-governance tier |
| Supplier quality management (SQM) systems | Native workflow for qualification, scorecards, and CAPA tracking | Stronger recordkeeping and audit trail |
| [CADIS Software](https://www.cadissoftware.com/industries/pharma-logistics) | Purpose-built pharma logistics software designed to keep transport safe, compliant, and traceable across the pharmaceutical supply chain | Evaluate data-handling practices for third-party supplier information specifically |

## Related Workflows

- [3PL and Warehouse Qualification](/pharma-logistics-ai-playbook/workflows/3pl-warehouse-qualification)
- [AI for Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment)
- [AI Governance: Shadow AI Risks](/pharma-logistics-ai-playbook/governance/shadow-ai-risks)
