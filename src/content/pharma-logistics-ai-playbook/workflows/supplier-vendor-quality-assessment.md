# AI for Supplier & Vendor Quality Assessment

_Using AI to synthesize audit history, CAPA trends, and quality agreement performance when deciding whether to continue, escalate, or terminate a distribution partner relationship._

Distribution partners and 3PLs already in the network don't stay static — audit findings accumulate, CAPAs close (or don't), deviation patterns emerge, and quality agreement terms get tested by real shipments. This workflow covers the periodic requalification review QA teams run on existing partners, distinct from the [3PL/warehouse qualification workflow](/pharma-logistics-ai-playbook/workflows/3pl-warehouse-qualification) used before onboarding a new site. AI is useful here for pulling scattered records into one coherent risk picture, not for making the continue/terminate call itself.

## When to Use This Workflow

- An annual or contractually-mandated periodic requalification review is due for a 3PL, carrier, or distribution partner.
- A partner has had two or more deviations or temperature excursions in a rolling 12-month window and QA needs a trend view before the next business review.
- A CAPA owned by the partner is overdue, has been extended repeatedly, or was closed with weak effectiveness evidence.
- Procurement or operations is proposing to expand volume or scope with a partner and QA needs an updated risk position first.
- A quality agreement is up for renewal and terms need to be checked against actual performance over the prior term.
- An audit finding elsewhere (a related site, a shared subcontractor) raises questions about a partner's broader quality system.

## Workflow Steps

1. **Assemble the partner's quality record.** Gather the current quality agreement, the most recent audit report(s) and any interim assessments, all CAPAs opened against the partner in the review period (open and closed), deviation/excursion logs attributable to the partner, and any customer complaints or regulatory findings tied to their operations.
2. **Ask the AI to build a consolidated timeline.** Have it merge audit dates, findings, CAPA open/close dates, and deviation events into a single chronological view, flagging any findings that recur across multiple audits or CAPAs — a strong signal of an unresolved systemic issue rather than isolated incidents.
3. **Have it score CAPA closure quality, not just closure rate.** Ask the AI to summarize each CAPA's stated root cause and corrective action, and flag CAPAs closed without documented effectiveness checks or with vague root causes (e.g., "human error" with no contributing-factor analysis) for QA follow-up.
4. **Cross-check quality agreement terms against actual performance.** Feed in the agreement's specific commitments (temperature excursion notification windows, deviation reporting SLAs, subcontractor approval requirements) and ask the AI to identify any documented instances where the partner's actual performance fell short of the written terms.
5. **Generate a draft risk rating and rationale.** Ask for a summary categorizing the partner as low/medium/high risk with the specific evidence supporting each factor, formatted to match your quality risk management procedure's scoring criteria.
6. **QA reviews the full evidence trail against source documents**, corrects any misread dates, misattributed findings, or missed context, and makes the final risk determination and continue/escalate/terminate recommendation — this decision and its rationale must be independently authored and documented, not delegated to AI output.
7. **Finalize the requalification record** with the human-approved risk rating, supporting evidence, and any required actions (enhanced monitoring, agreement amendment, corrective action requirement) routed through your QMS for approval and retention.

## Example AI Prompt

> I'm reviewing our 3PL [Partner Name] for annual requalification. Attached are their quality agreement, two audit reports from the past 18 months, five CAPAs from our system, and our internal deviation log showing excursions attributed to their operations. Build a chronological timeline of all findings, CAPAs, and deviations. Flag any finding that appears more than once across the audits or CAPAs. For each CAPA, summarize the stated root cause and note whether an effectiveness check is documented. Then compare their actual excursion notification times against the 4-hour window specified in section 6 of the quality agreement and flag any gaps.

## What Good Output Looks Like

- A timeline that cites the specific source document and date for every event, not summarized claims without traceable origin.
- Recurring findings explicitly called out and distinguished from one-off incidents, with the AI stating its confidence rather than asserting a pattern outright.
- CAPA effectiveness gaps identified by name (which CAPA, which requirement), not a generic statement that "some CAPAs lack effectiveness data."
- Quality agreement comparisons that quote the actual contractual language alongside the actual performance data, so a reviewer can verify the comparison without pulling the agreement themselves.
- A draft risk rating that shows its work — which factors drove the score — rather than a bare "high risk" conclusion.

## Limitations & Common Failure Modes

- AI can miss that a "closed" CAPA in one system was reopened or superseded by a later one if the two records aren't both provided in full — leading to a falsely reassuring trend read.
- Pattern-matching across findings can overstate connections between unrelated issues that happen to share vague language (e.g., two different "documentation error" findings that have nothing in common). See [Deviation Root Causes Invented](/pharma-logistics-ai-playbook/stress-tests/deviation-root-causes-invented) for how this manifests in root cause work generally.
- If audit reports or CAPA records are incomplete or excerpted rather than provided in full, the AI will still produce a confident-sounding assessment rather than flagging the gap — always confirm the full record set was actually reviewed.
- A risk rating produced by AI can carry an unwarranted sense of objectivity; it reflects only the documents fed in, not institutional knowledge about a partner's responsiveness or corrective culture that QA staff carry informally.
- Comparisons against quality agreement terms are only as good as the contract language provided — ambiguous or superseded clauses can produce a compliant/non-compliant call that doesn't hold up on closer legal reading.

## Governance Considerations

Every AI-assisted requalification assessment should be treated as a draft input to a human-owned QMS record, not the record itself. The final risk rating, its rationale, and the continue/escalate/terminate decision must be authored and signed by qualified QA personnel, with the AI-generated timeline and evidence summary retained as a traceable input alongside — not in place of — the source audit reports, CAPAs, and deviation records. Source documents fed to any AI tool should be handled per your data classification policy, particularly where they contain another company's confidential quality data covered by a mutual confidentiality or quality agreement clause.

## Related Pages

- [AI for QA & Compliance Teams](/pharma-logistics-ai-playbook/roles/qa-compliance)
- [3PL/Warehouse Qualification](/pharma-logistics-ai-playbook/workflows/3pl-warehouse-qualification)
- [Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment)
- [Prompts for QA & Compliance](/pharma-logistics-ai-playbook/prompts/qa-compliance)
