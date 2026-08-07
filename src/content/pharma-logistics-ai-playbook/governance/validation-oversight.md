# AI Governance: Validation and Oversight

"Validating" an AI tool in a GDP/GxP context does not mean validating the AI model itself the way a piece of equipment or software system would be validated end-to-end. Most general-purpose AI tools (Claude, ChatGPT, Gemini) are not GxP-validated systems, and vendors do not typically offer that validation. What can and must be validated is the *workflow* — the defined process by which AI output is produced, reviewed, corrected, and approved by a human before it has any operational or regulatory consequence.

## The Core Principle

AI output is a draft, not a record, until a qualified human has reviewed it against source data and approved it. Governance exists to make sure that review step is real — documented, consistent, and performed by someone with the authority and knowledge to catch errors — rather than a rubber stamp.

## What Needs Oversight

- **Data going in** — What data is being pasted into the tool, and is it appropriate for that tool's data-handling tier (consumer vs. enterprise)?
- **Output review** — Is there a defined, documented step where a qualified person reviews AI output against source data before it's used?
- **Decision boundaries** — Is it clear, and enforced, that certain decisions (disposition, root cause determination, regulatory interpretation) cannot be made by the AI output alone, regardless of how confident or well-written it appears?
- **Change over time** — AI tools update their underlying models periodically. Behavior that was validated for a workflow six months ago may not perform identically today. Oversight includes periodic re-checks, not just initial sign-off.

## Where Oversight Commonly Breaks Down

- A team defines a good review process for a new AI-assisted workflow, but the review step erodes over time as trust builds and output "looks right" often enough that reviewers start skimming rather than checking.
- An individual staff member adopts an AI tool for a task informally, without the workflow ever going through the oversight process at all — this is the shadow AI problem, covered in [AI Governance: Shadow AI Risks](/pharma-logistics-ai-playbook/governance/shadow-ai-risks).
- A workflow is approved for one specific use case, and staff extend it to adjacent use cases (e.g., approved for SOP formatting, then informally used for root cause drafting) without re-evaluating oversight requirements for the new use case.

## A Practical Oversight Structure

1. **Define the workflow narrowly** — What specific task is AI being used for, with what specific inputs, producing what specific output?
2. **Assign the reviewer** — Name the role (not just "QA will review") accountable for checking AI output against source data before it's used.
3. **Document the review** — The review step should leave a record, even if lightweight, so that "was this checked by a human" is answerable during an audit.
4. **Set a re-evaluation cadence** — Revisit whether the workflow definition still matches actual practice, and whether the AI tool's behavior has changed, on a defined schedule (e.g., annually, or after a known model update).

## Related

- [AI Governance: Hidden Compliance Risks](/pharma-logistics-ai-playbook/governance/hidden-compliance-risks)
- [AI for GDP Audit Preparation](/pharma-logistics-ai-playbook/workflows/gdp-audit-preparation)
