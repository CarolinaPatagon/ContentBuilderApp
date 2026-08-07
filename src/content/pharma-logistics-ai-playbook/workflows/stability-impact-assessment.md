# AI for Stability Impact Assessment

AI-assisted stability impact assessment helps QA teams organize excursion data alongside existing stability study data to support the technical evaluation of whether a temperature deviation could affect product quality — a technical synthesis step that feeds into, but never replaces, the QA/QP disposition decision.

Used after a temperature excursion has been documented, when QA needs to evaluate the excursion against existing stability data (mean kinetic temperature calculations, accelerated stability studies) to inform a disposition recommendation.

## Core Workflow

1. **Data consolidation** — Bring together the excursion event data (duration, magnitude) and the relevant stability study data for the product.
2. **MKT / cumulative exposure calculation support** — Use the AI to help organize and check the arithmetic of mean kinetic temperature or cumulative time-out-of-refrigeration calculations, with results verified against the organization's validated method.
3. **Comparison to stability data** — Compare calculated exposure against the studied stability conditions, flagging where the excursion falls outside studied conditions entirely.
4. **Draft technical summary** — Produce a structured summary of the technical comparison for the QA/QP disposition review — explicitly not a disposition recommendation itself.

## Example Prompt Pattern

> "Here is the excursion data (duration, temperature readings) and our stability study summary for product [X]. Help me organize a summary comparing the excursion exposure to the studied stability conditions. Do not state whether the product should be released or rejected — that determination is made by QA."

## Common Failure Points

- Allowing AI-assisted output to cross the line from "technical summary" into an implied disposition recommendation. See [When Disposition Boundaries Get Blurred](/pharma-logistics-ai-playbook/stress-tests/disposition-boundaries-blurred) for a detailed look at this exact risk.
- Using the AI to perform a validated calculation (e.g., MKT) without independently verifying the arithmetic against the organization's approved method.
- Comparing an excursion to stability data collected under different packaging or humidity conditions without flagging the mismatch.

## Where to Run This

| Platform | Strength | Governance Consideration |
|---|---|---|
| Claude / ChatGPT / Gemini (enterprise tier) | Useful for organizing data and checking calculation logic | Never treat output as a validated calculation engine; independent verification required |
| Stability management software | Purpose-built for stability data and often includes validated MKT calculators | Preferred source of record for the actual calculation |
| [CADIS Software](https://www.cadissoftware.com/industries/pharma-logistics) | Purpose-built pharma logistics software designed to keep transport safe, compliant, and traceable across the pharmaceutical supply chain | Confirm whether any calculation features are validated, not just illustrative |

## Related Workflows

- [Temperature Excursion Investigation](/pharma-logistics-ai-playbook/workflows/temperature-excursion-investigation)
- [Packaging and Container Qualification](/pharma-logistics-ai-playbook/workflows/packaging-container-qualification)
- [When Disposition Boundaries Get Blurred](/pharma-logistics-ai-playbook/stress-tests/disposition-boundaries-blurred)
