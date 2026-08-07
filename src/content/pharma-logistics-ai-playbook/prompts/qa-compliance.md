# Prompts for QA & Compliance

The prompts below are starting-point templates for common QA and compliance tasks — deviation structuring, audit prep, SOP review, supplier assessment, and CAPA effectiveness. Always attach the real source documents (investigation notes, checklists, SOP text, qualification files) rather than describing them, and never ask the AI to state a root cause or conclusion it wasn't given evidence for. Each prompt is paired with the workflow guide that covers its governance context in more depth.

### Structuring a Deviation Narrative from Raw Notes

Use this to convert unstructured investigation notes into the standard deviation report format without letting the AI invent a root cause.

> "Here are my raw investigation notes for deviation [DEVIATION ID]: [PASTE NOTES]. Structure them into our standard deviation report format — description, immediate actions, investigation findings, root cause, impact assessment. Do not infer, guess, or state a root cause or conclusion that isn't explicitly written in these notes. If the notes don't identify a clear root cause, say so explicitly rather than filling in a plausible one."

Related workflow: [Deviation & CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation)

### Audit Evidence Gap Check

Use this before an audit to identify which checklist items lack supporting documentation, based only on what's provided.

> "Here is our audit readiness checklist: [PASTE CHECKLIST]. Here are the evidence documents we currently have on file: [PASTE OR LIST DOCUMENTS]. Compare the two and list only the checklist items for which no matching evidence document was provided. Do not assume a document exists or is adequate unless it was included in what I gave you."

Related workflow: [GDP Audit Preparation](/pharma-logistics-ai-playbook/workflows/gdp-audit-preparation)

### SOP Language Consistency Review

Use this to catch terminology, tense, and severity-classification inconsistencies across SOPs before they become audit findings.

> "Here are excerpts from [NUMBER] SOPs covering [PROCESS AREA]: [PASTE EXCERPTS]. Review them for inconsistent terminology, conflicting instructions, or inconsistent use of defined terms across documents. List each inconsistency with the specific SOP sections involved. Do not recommend which version is correct — just flag the discrepancies for QA to resolve."

Related workflow: [SOP & Batch Record Review](/pharma-logistics-ai-playbook/workflows/sop-batch-record-review)

### Supplier/Vendor Qualification File Gap Analysis

Use this to check a supplier or 3PL qualification file against your required documentation set before renewal or requalification.

> "Here is our supplier qualification requirements list for [SUPPLIER/3PL TYPE]: [PASTE REQUIREMENTS]. Here is the qualification file we have on hand for [SUPPLIER NAME]: [PASTE OR LIST FILE CONTENTS]. Identify which required items are missing, expired, or not clearly addressed in the file. Do not assess whether the supplier is qualified overall — only report the documentation gaps."

Related workflow: [Supplier & Vendor Quality Assessment](/pharma-logistics-ai-playbook/workflows/supplier-vendor-quality-assessment)

### CAPA Effectiveness Draft from Closed-Deviation Data

Use this to draft an effectiveness-check summary from closed CAPA records, as a starting point for QA review rather than a finished conclusion.

> "Here is data on closed CAPA [CAPA ID], including the original deviation, the corrective actions taken, and deviation/incident data from the [TIME PERIOD] since closure: [PASTE DATA]. Draft an effectiveness-check summary that describes whether similar deviations have recurred since the CAPA was implemented, based only on the data provided. Do not conclude that the CAPA was effective or ineffective — present the recurrence data and let QA make that determination."

## A Note on Using These Prompts

- These prompts produce drafts for QA review, not final records. Root cause determinations and disposition decisions must always come from a qualified human who reviewed the underlying evidence — never from the AI.
- See [AI Governance for Logistics Teams: Validation Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight) for how these outputs fit into a validated quality process.
- See [When Deviation Root Causes Get Invented](/pharma-logistics-ai-playbook/stress-tests/deviation-root-causes-invented) for a detailed look at what goes wrong when this boundary isn't enforced.
- Before relying on any of these templates in a live investigation or audit, review [Common Prompting Mistakes](/pharma-logistics-ai-playbook/stress-tests/prompting-mistakes) to avoid the failure patterns that most often produce unreliable output.

## Related Pages

- **[AI for QA & Compliance Teams](/pharma-logistics-ai-playbook/roles/qa-compliance)** — The full set of workflows, intelligence playbooks, and prompts for quality teams.
- **[AI Training for Audit Response Teams](/pharma-logistics-ai-playbook/featured-workflows/ai-training-cold-chain-operators)** — Scenario simulation workflows for regulatory inspection questions and deviation defense.
