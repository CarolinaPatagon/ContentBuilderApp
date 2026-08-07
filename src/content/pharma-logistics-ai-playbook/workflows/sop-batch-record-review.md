# AI for SOP & Batch Record Review

_Using AI as a background reviewer of SOPs and completed batch/shipment records to catch inconsistencies and gaps before they become audit findings._

This workflow covers two related but distinct review tasks. The first is reviewing standard operating procedures for internal consistency, alignment with current regulatory guidance, and version-control accuracy — making sure an SOP says what the organization actually does and doesn't contradict itself or a related procedure. The second is reviewing completed batch and shipment records — temperature logs, chain-of-custody forms, handoff signatures — for completeness and compliance gaps before they're filed or before an audit pulls them. Both are high-volume, detail-heavy tasks where AI is useful as a first-pass reader, not as the reviewer of record.

## When to Use This Workflow

- A new or revised SOP is ready for pre-approval review and needs a consistency check against related procedures before it goes to QA sign-off.
- Periodic SOP review cycles require checking whether procedures still reflect current practice, current regulatory references, and current organizational roles.
- A batch or shipment record is complete and needs a pre-filing check for missing signatures, gaps in the temperature log, or unresolved excursion flags.
- A backlog of records needs triage ahead of a scheduled or announced audit, and staff need to know which files require attention first.
- A cross-reference check is needed between an SOP's stated steps and what the corresponding batch record actually documents.
- An internal quality metric (e.g., right-first-time rate) is trending down and management wants a systematic look at where records are commonly incomplete.

## Workflow Steps

1. **Gather the source documents.** Collect the SOP (and any versions it references or supersedes), or the completed batch/shipment record set including temperature logs, chain-of-custody forms, and signature pages. Confirm you have the current approved version, not a draft.
2. **Define the review criteria.** Decide what "complete" or "consistent" means for this document: required fields, required signatures, cross-references to other SOPs, applicable regulatory citations, or internal formatting standards. Feed these criteria to the AI explicitly rather than assuming it knows your internal standard.
3. **Ask the AI to flag discrepancies, not resolve them.** Have the AI compare the document against the stated criteria and list specific line items, page numbers, or field references where something looks missing, contradictory, or out of date. Do not ask it to conclude compliance status.
4. **Cross-check SOP steps against actual records when relevant.** For batch record review specifically, ask the AI to check whether the record documents every step the corresponding SOP requires, and flag any step referenced in the SOP with no matching entry in the record.
5. **Verify every flagged item against the source document.** A human reviewer must open the actual page or field the AI cites and confirm the gap is real — AI models can misread scanned handwriting, misattribute a signature line, or flag a field as missing when it's present but in an unexpected location.
6. **Route confirmed gaps to the appropriate owner.** Missing signatures go back to the responsible operator; SOP inconsistencies go to the document owner for a formal change control; unresolved excursions on a record route to [deviation and CAPA documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation) rather than being closed out silently.
7. **Log the review.** Record what was reviewed, what tool assisted, what was flagged, and how each item was resolved, so the review itself is traceable if questioned later.

## Example AI Prompt

> Review the attached batch shipment record against the attached SOP-014 (Cold Chain Handoff Procedure, current version). List every step required by the SOP that does not have a corresponding entry, signature, or timestamp in the record. Separately, list any field in the record that appears incomplete, contradictory, or out of sequence. Cite the specific SOP section and record page/field for each item. Do not assess whether the record is compliant overall — only list the specific gaps you find.

## What Good Output Looks Like

- A structured list of discrete findings, each tied to a specific SOP section or record field/page — not a general summary judgment.
- Findings separated by type: missing entries, contradictory entries, out-of-sequence entries, and formatting or reference errors.
- No overall compliance verdict ("this record is/isn't compliant") — that determination stays with the human reviewer.
- Direct quotes or close paraphrases of the flagged text, so a human can locate and verify each item quickly.
- An explicit note of any section the AI could not evaluate (e.g., poor scan quality, ambiguous handwriting) rather than a silent guess.

## Limitations & Common Failure Modes

- AI can misread scanned or handwritten entries and report a field as missing or inconsistent when it isn't — always verify against the source page.
- Long documents can cause the AI to lose track of earlier sections, missing genuine inconsistencies between distant parts of the same SOP.
- A model may soften its findings into a reassuring summary rather than a flat list of gaps, which obscures issues a reviewer needs to see explicitly.
- AI has no authority to make a disposition or compliance determination, and prompts that ask it to do so risk producing false confidence — see [Disposition Boundaries, Blurred](/pharma-logistics-ai-playbook/stress-tests/disposition-boundaries-blurred) for how this goes wrong in practice.
- Version confusion is common: if given the wrong SOP version or an outdated template, the AI will flag correct entries as errors without knowing the reference itself was stale.

## Governance Considerations

Every AI-assisted SOP or batch record review must end with a named human reviewer confirming each flagged item against the original document — the AI's output is a checklist of things to look at, not a review record in itself. Documents and records containing product, batch, or partner-identifying information should only be processed through tools approved under your organization's [AI policy](/pharma-logistics-ai-playbook/governance/ai-policy-template), not general-purpose consumer AI assistants. The review log — what was checked, what was flagged, who resolved it — should be retained as part of the batch or document history to preserve GxP traceability if the record is later pulled for audit.

## Related Pages

- [Roles: QA & Compliance](/pharma-logistics-ai-playbook/roles/qa-compliance)
- [Prompts for QA & Compliance](/pharma-logistics-ai-playbook/prompts/qa-compliance)
- [GDP Audit Preparation](/pharma-logistics-ai-playbook/workflows/gdp-audit-preparation)
- [AI Governance for Logistics Teams](/pharma-logistics-ai-playbook/governance)
