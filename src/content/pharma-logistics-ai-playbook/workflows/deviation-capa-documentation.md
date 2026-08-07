# AI for Deviation and CAPA Documentation

AI-assisted deviation and CAPA documentation helps QA teams turn raw investigation notes and event data into structured, well-written deviation records and CAPA plans — improving clarity and consistency without making the root-cause or corrective-action decision itself.

Used after an investigation has gathered the facts (excursion data, interview notes, process records) and the team needs to translate that material into a formal deviation report with a clearly stated root cause, impact assessment, and corrective and preventive action plan.

## What This Solves

Deviation records are frequently inconsistent in structure and clarity across investigators, which slows QA review and can weaken the record during an audit. AI can standardize structure and improve the writing, but it cannot substitute for the investigator's actual determination of root cause — that determination must come from a human who reviewed the evidence.

## Core Workflow

1. **Structure the record** — Convert investigation notes into the standard deviation record format (description, immediate actions, investigation findings, root cause, impact assessment, CAPA).
2. **Root cause language check** — Ask the AI to flag any place in the draft where a root cause is stated without a clear evidentiary basis in the supplied notes.
3. **CAPA drafting** — Draft corrective and preventive actions tied specifically to the stated root cause, for QA review.
4. **Consistency pass** — Compare terminology and severity classification against recent similar deviations for consistency.

## Example Prompt Pattern

> "Here are my raw investigation notes for deviation [ID]. Structure them into our standard deviation report format. Do not add any root cause or conclusion that isn't explicitly stated in my notes — if the notes don't identify a clear root cause, say so rather than inferring one."

## Common Failure Points

- Letting the AI infer or "fill in" a plausible root cause when the investigator's notes are inconclusive — this is one of the most common and highest-risk failure modes in deviation writing. See [When Deviation Root Causes Get Invented](/pharma-logistics-ai-playbook/stress-tests/deviation-root-causes-invented) for a detailed breakdown.
- Accepting AI-generated CAPA language that sounds thorough but doesn't specifically address the stated root cause.
- Using inconsistent severity classification because the AI wasn't given the organization's actual classification criteria.

## Where to Run This

| Platform | Strength | Governance Consideration |
|---|---|---|
| Claude / ChatGPT / Gemini (enterprise tier) | Strong structural writing and consistency checking from supplied notes | Redact patient/batch-identifying data before use in consumer-tier tools |
| EQMS platforms with AI features | Direct integration with deviation and CAPA records | Stronger audit trail; validate AI-suggested root causes are reviewer-editable |
| [CADIS Software](https://www.cadissoftware.com/industries/pharma-logistics) | Purpose-built pharma logistics software designed to keep transport safe, compliant, and traceable across the pharmaceutical supply chain | Confirm the platform does not auto-populate root cause without human review |

## Related Workflows

- [Temperature Excursion Investigation](/pharma-logistics-ai-playbook/workflows/temperature-excursion-investigation)
- [GDP Audit Preparation](/pharma-logistics-ai-playbook/workflows/gdp-audit-preparation)
- [SOP and Batch Record Review](/pharma-logistics-ai-playbook/workflows/sop-batch-record-review)
- [When Deviation Root Causes Get Invented](/pharma-logistics-ai-playbook/stress-tests/deviation-root-causes-invented)
