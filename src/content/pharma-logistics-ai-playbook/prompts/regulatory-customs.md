# Prompts for Regulatory & Customs Compliance

Copy-ready starting points for the AI-assisted tasks regulatory and customs compliance teams run most often. Each prompt assumes you supply the actual current regulatory text, checklist, or bulletin as an attachment — never ask the AI to recall requirements from memory — and is paired here with the workflow guide that covers its governance considerations in depth.

### Shipment document cross-check against a customs checklist

Use this when you need to verify a shipment's paperwork against a destination market's import requirements before the shipment moves.

> Attached is our shipment document set for [product/shipment reference] and the current import checklist for [destination market]. Compare the documents against the attached checklist only — do not use any other knowledge about this market's requirements, and do not supplement the checklist from your own training. List every checklist item that is missing, expired, or inconsistent, and note anything present in the documents that the checklist does not address.

Related workflow: [Import/Export Compliance Review](/pharma-logistics-ai-playbook/workflows/import-export-compliance-review)

### Market licensing requirement gap list

Use this when researching wholesale distribution authorization or GDP licensing conditions for a new or existing market and you need to see what's covered versus missing.

> Attached is our current distribution license documentation for [market] and the attached source text of [regulator name]'s wholesale/GDP licensing requirements. Compare our documentation against the attached requirements only. Produce a gap list: requirements met, requirements not yet met, and requirements where the documentation is ambiguous or unclear. Do not draw on general knowledge of what this market "typically" requires.

Related workflow: [Market-Specific GDP Licensing](/pharma-logistics-ai-playbook/workflows/market-specific-gdp-licensing)

### Distribution risk category structuring for DQ/PQ review

Use this when organizing design and performance qualification findings for a new distribution lane into a structured risk review.

> Attached are the DQ/PQ documentation and deviation records for [lane/route reference]. Using only the attached material, group the findings into risk categories (e.g., temperature excursion risk, handoff/custody risk, documentation risk, packaging risk). For each category, list the supporting findings and flag any category where the attached documentation appears incomplete. Do not infer risk levels from general cold chain knowledge not present in the attached material.

Related workflow: [Distribution Risk Assessment (DQ/PQ)](/pharma-logistics-ai-playbook/workflows/distribution-risk-assessment-dqpq)

### Regulatory bulletin impact summary

Use this when a customs or health-authority bulletin has been published and you need a first-pass read on what it changes for your active lanes.

> Attached is a regulatory/customs bulletin dated [date] from [issuing authority] concerning [topic]. Summarize, using only the attached text, what has changed, which product categories or markets it applies to, and any stated effective dates. Then list open questions the bulletin raises that would need confirmation from the issuing authority or a qualified regulatory contact before we act on it.

Related workflow: [Cross-Border Regulatory Monitoring](/pharma-logistics-ai-playbook/workflows/cross-border-regulatory-monitoring)

## A Note on Using These Prompts

- Never rely on an AI's general knowledge of "what a market requires" — always supply the current source text as an attachment. Regulatory requirements change frequently, and general AI knowledge can be outdated without any indication that it is. See [AI Governance: Hidden Compliance Risks](/pharma-logistics-ai-playbook/governance/hidden-compliance-risks).
- Licensing and classification determinations stay with a qualified human reviewer — these prompts produce a structured first pass, not a compliance decision. See [Validation & Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight).
- Treat a "no discrepancies found" or "no gaps found" result as a documentation check, not a clearance or approval decision.
- Watch for the common failure patterns covered in [Prompting Mistakes](/pharma-logistics-ai-playbook/stress-tests/prompting-mistakes), particularly prompts that quietly invite the AI to fill gaps from general knowledge instead of the supplied source.

## Related Pages

- **[AI for Regulatory & Customs Compliance Teams](/pharma-logistics-ai-playbook/roles/regulatory-customs)** — Role overview, workflows, and intelligence playbooks for regulatory and customs compliance teams.
