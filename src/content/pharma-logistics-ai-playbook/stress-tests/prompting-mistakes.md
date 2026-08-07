# 10 AI Prompting Mistakes Pharma Logistics Teams Should Avoid

_RISK LEVEL: MEDIUM — common, avoidable mistakes seen across cold-chain and logistics teams adopting AI._

Most AI failures in a GDP/GxP context don't come from the technology itself — they come from how it's prompted and how its output is handled afterward. The mistakes below show up repeatedly across cold-chain operations, QA, distribution, and regulatory teams as they adopt general-purpose AI assistants for logistics work. None of them require sophisticated tooling to fix; they require different habits.

1. **Asking AI to "identify the root cause"** — Phrasing a prompt as "what caused this excursion?" pushes the model to produce a confident, singular answer even when the evidence is incomplete or ambiguous. In a GDP context, an invented or overreaching root cause can end up embedded in a deviation record and drive the wrong corrective action. Ask the AI to organize the evidence, map it against known failure modes, and explicitly flag gaps instead — the causal determination stays with a qualified investigator. See [Deviation Root Causes and Invented Explanations](/pharma-logistics-ai-playbook/stress-tests/deviation-root-causes-invented) for a full walkthrough of this failure mode.

2. **Asking what AI "knows" about a specific carrier, vendor, or regulation** — Questions like "what's [carrier]'s temperature excursion history?" or "what does EU GDP require for X?" invite the model to answer from background training data that may be outdated, generic, or entirely fabricated, presented with the same confident tone as a verified fact. Always supply the actual performance logs, contracts, or regulatory text directly and ask the AI to work only from what's provided. See [Carrier Risk Profiles and Hallucinated Compliance History](/pharma-logistics-ai-playbook/stress-tests/carrier-risk-hallucinated-history) for how this plays out in practice.

3. **Pasting unredacted batch, patient-adjacent, or shipment data into a consumer-tier account** — Free or personal-tier AI tools may retain input data for model training and offer no enterprise data protections, audit trail, or contractual guarantees. Batch numbers, lot-level shipment data, or anything patient-adjacent should only go into an organization-approved, governed tool. See [Consumer AI Tool Limitations](/pharma-logistics-ai-playbook/governance/consumer-ai-limitations) for what's typically at stake and how to tell the tiers apart.

4. **Treating a fluent, confident-sounding answer as a verified one** — AI output reads as polished and authoritative regardless of whether it's actually correct; fluency is not a proxy for accuracy. Every factual claim, number, or citation in an AI draft needs to be traced back to a source document before it's trusted, the same way a human-written draft would be checked.

5. **Not specifying the output format needed** — A prompt like "summarize this shipment data" leaves the model to guess at structure, so the result rarely lines up with the fields an SOP or template actually requires. This produces drafts that get force-fit into templates after the fact, introducing transcription errors and wasted rework. Specify the exact fields, headings, or table structure needed up front, ideally mirroring the target document.

6. **Reusing one long, sprawling conversation across unrelated shipments or deviations** — Carrying one chat thread across multiple, unrelated records increases the risk that details from an earlier shipment or investigation bleed into a later one, especially with numeric data like temperatures, dates, or batch numbers. Start a new conversation for each distinct record and supply only the documents relevant to that record.

7. **Not telling the AI what NOT to do** — Left unconstrained, models default to being maximally helpful and conclusive: they will draw conclusions, recommend dispositions, and fill gaps with assumptions unless explicitly told not to. Prompts for regulated work should state constraints directly — "do not conclude," "do not recommend a disposition," "do not assume data not provided" — rather than relying on the model to infer restraint.

8. **Accepting the first draft without asking the AI to self-critique** — The first output is rarely the most reliable one, and re-reading it yourself often misses the same gaps you'd miss in a document you wrote yourself. A simple follow-up — "what in this draft is not directly supported by the documents I gave you?" — routinely surfaces unsupported claims or invented specifics that a straight read-through would miss.

9. **Using AI to draft language for an audience without QA review** — Drafting language intended for an auditor or regulator carries different risk than an internal note, and AI-generated phrasing can unintentionally overstate certainty, imply an admission, or use terminology that doesn't match the site's validated documentation practices. This kind of output should always go through QA review before it reaches an external audience. See [AI-Assisted Deviation and CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation) for why this checkpoint matters.

10. **Assuming one good outcome means the workflow is validated** — A single AI-assisted deviation report that turned out well doesn't mean the same prompt pattern will produce reliable results next time; input data, edge cases, and model behavior all vary. Treat each AI output on its own evidence and re-verify every time, rather than treating early success as proof the workflow is safe to run on autopilot.

## Related Pages

- [AI Governance Policy Template](/pharma-logistics-ai-playbook/governance/ai-policy-template)
- [Stress Tests](/pharma-logistics-ai-playbook/stress-tests)
- [Prompts for Cold Chain Operations](/pharma-logistics-ai-playbook/prompts/cold-chain-operations)
- [Prompts for QA & Compliance](/pharma-logistics-ai-playbook/prompts/qa-compliance)
