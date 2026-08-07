# Prompts for Distribution & 3PL Management

These are starting-point templates for common distribution and 3PL tasks — carrier performance summaries, qualification gap checks, lane comparisons, and network risk write-ups. Each one assumes you supply the actual documents (logs, questionnaires, audit records) as attachments rather than asking the AI to recall facts about a specific real carrier or site, and each pairs with a fuller workflow guide for the surrounding process and governance context.

### Carrier Performance Pattern Summary

Use this when a carrier's logs need to be turned into a defensible pattern summary ahead of a requalification or escalation conversation.

> "Using only the attached delivery and excursion logs for carrier [carrier name] on lane [lane ID] over the past [time period], summarize the pattern of on-time performance and temperature excursions. Do not use any outside knowledge about this carrier — base the summary strictly on the attached data. Flag any months with incomplete or missing records, and note if issues cluster around a specific season, handoff point, or route segment."

Related workflow: [Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment)

### Warehouse Qualification Questionnaire Gap Check

Use this after a candidate 3PL returns a completed qualification questionnaire, to find gaps before a human reviewer does a full read-through.

> "Compare the attached completed qualification questionnaire from [site name] against the attached qualification requirements checklist. List every requirement that is unanswered, answered ambiguously, or contradicted elsewhere in the document. Do not infer or assume answers that are not explicitly stated. Group the gaps by category (storage qualification, temperature monitoring, quality agreement terms, personnel training)."

Related workflow: [3PL & Warehouse Qualification](/pharma-logistics-ai-playbook/workflows/3pl-warehouse-qualification)

### Lane Seasonal Risk Comparison

Use this when comparing how a shipping lane's risk profile shifts across seasons, using your own historical shipment data.

> "Using only the attached shipment and excursion records for lane [lane ID] covering [date range], compare performance across [season/quarter A] and [season/quarter B]. Identify differences in excursion frequency, transit time variance, and documentation completeness. Do not draw conclusions about causes that are not supported by the attached data — flag them as open questions instead."

Related workflow: [Shipping Lane Qualification](/pharma-logistics-ai-playbook/workflows/shipping-lane-qualification)

### Distribution Network Risk Category Summary

Use this when consolidating site- and lane-level risk findings into a single network-level view for a DQPQ-style review.

> "Using the attached site risk assessments and lane risk assessments for [network/region], group the findings into risk categories (e.g., storage, transportation, documentation, contingency coverage) and summarize the highest-severity finding in each category. Cite which source document each finding came from. Do not assign an overall risk rating — that determination is made by the review team."

Related workflow: [Distribution Risk Assessment (DQPQ)](/pharma-logistics-ai-playbook/workflows/distribution-risk-assessment-dqpq)

### Parallel Qualification File Drafting

Use this when a small team needs to move several candidate warehouses or carriers through qualification documentation at the same time.

> "For each of the attached site packets ([site A], [site B], [site C]), draft a qualification file summary using the standard template attached. Pull only from each site's own packet — do not carry information across sites. Where a required field is missing for a site, mark it as 'not provided' rather than leaving it blank or filling it from another site's data."

Related workflow: [Lean Distribution Network Launch](/pharma-logistics-ai-playbook/workflows/lean-distribution-network-launch)

## A Note on Using These Prompts

- Never ask an AI what it "knows" about a specific real carrier's or vendor's reputation, certifications, or compliance history — see [Carrier Risk Profiles and Hallucinated Compliance History](/pharma-logistics-ai-playbook/stress-tests/carrier-risk-hallucinated-history) for how this fails.
- Qualification and requalification decisions stay with a qualified human reviewer; these prompts produce drafts and summaries, not approvals. See [AI Governance for Logistics Teams](/pharma-logistics-ai-playbook/governance/validation-oversight).
- Always attach the source documents directly rather than describing them from memory — summaries are only as reliable as the data supplied.
- Watch for the common mistakes covered in [Prompting Mistakes in Regulated Logistics Contexts](/pharma-logistics-ai-playbook/stress-tests/prompting-mistakes) before rolling these out to a wider team.

## Related Pages

- [AI for Distribution & 3PL Management Teams](/pharma-logistics-ai-playbook/roles/distribution-3pl) — The full role overview, including workflows and intelligence playbooks for distribution and 3PL management.
