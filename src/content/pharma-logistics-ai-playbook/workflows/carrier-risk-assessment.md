# AI for Carrier Risk Assessment

AI-assisted carrier risk assessment helps distribution and 3PL teams synthesize performance history, on-time metrics, temperature-control incidents, and contractual terms into a structured risk profile — used to support requalification decisions, lane-specific risk reviews, and escalation conversations with carrier account managers.

Used when a carrier shows a pattern of late arrivals, temperature excursions, or documentation gaps, and the team needs a defensible, data-grounded view of whether the relationship or lane requires corrective action, increased monitoring, or requalification.

## What This Solves

Carrier performance data is often scattered across delivery reports, excursion logs, and informal notes from dispatch calls. AI can pull this together into a single risk narrative, but the underlying performance data must come from verified internal records — not from the carrier's own claims or from general web information about the carrier, which the AI cannot verify as accurate or current.

## Core Workflow

1. **Compile performance history** — On-time percentage, excursion count and severity by lane, documentation completeness (POD, chain-of-custody records).
2. **Pattern identification** — Ask the AI to identify whether issues cluster around a specific lane, season, handoff point, or driver/route type.
3. **Risk scoring narrative** — Draft a structured summary connecting the pattern to product-specific risk (e.g., stability margin erosion, not just contractual breach).
4. **Escalation prep** — Use the risk narrative to prepare talking points for a requalification conversation, separating documented fact from carrier explanation.

## Example Prompt Pattern

> "Using only the attached delivery and excursion logs for carrier [name] on lane [X] over the past 6 months, summarize the pattern of on-time performance and temperature excursions. Do not use any outside knowledge about this carrier — base the summary strictly on the attached data. Flag any months with incomplete data."

## Common Failure Points

- Asking a general AI tool what it "knows" about a specific carrier's reputation — this risks hallucinated or outdated claims being treated as fact. See [Carrier Risk Profiles and Hallucinated Compliance History](/pharma-logistics-ai-playbook/stress-tests/carrier-risk-hallucinated-history) for a full breakdown of this failure mode.
- Letting the AI draft language that implies a contractual conclusion (e.g., "carrier is in breach") — that determination belongs to procurement and legal.
- Treating a single severe incident the same as a chronic pattern; the narrative should distinguish the two.

## Where to Run This

| Platform | Strength | Governance Consideration |
|---|---|---|
| Claude / ChatGPT / Gemini (enterprise tier) | Strong at synthesizing pasted performance data into a clear narrative | Never rely on the model's background knowledge of a specific carrier's history — data must be supplied directly |
| TMS platforms with analytics | Native performance dashboards, some with AI summarization | Data is already governed within the TMS environment |
| [CADIS Software](https://www.cadissoftware.com/industries/pharma-logistics) | Purpose-built pharma logistics software designed to keep transport safe, compliant, and traceable across the pharmaceutical supply chain | Request evidence of how carrier data is sourced and validated before trusting scores |

## Related Workflows

- [AI Training for Cold Chain Operators](/pharma-logistics-ai-playbook/featured-workflows/ai-training-cold-chain-operators)
- [3PL and Warehouse Qualification](/pharma-logistics-ai-playbook/workflows/3pl-warehouse-qualification)
- [Shipping Lane Qualification](/pharma-logistics-ai-playbook/workflows/shipping-lane-qualification)
- [Distribution Risk Assessment (DQPQ)](/pharma-logistics-ai-playbook/workflows/distribution-risk-assessment-dqpq)
