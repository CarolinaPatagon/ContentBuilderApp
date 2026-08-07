# Carrier Risk Profiles and Hallucinated Compliance History

## The Failure Mode

A distribution manager, preparing for a carrier requalification conversation, asks a general AI tool directly: "What do you know about [carrier name]'s compliance history and safety record?" The AI produces a fluent, specific-sounding answer — mentioning past incidents, regulatory citations, or performance patterns — that may be partially fabricated, outdated, or describing a different company entirely, because the model is generating a plausible-sounding answer from general training data rather than retrieving verified facts about that specific carrier's actual record.

## Why It Happens

General-purpose AI models can produce specific-sounding details — dates, incident types, even citation numbers — that are not grounded in verified fact when asked about a narrow, real-world entity outside of what was reliably documented in their training data. This is a well-known limitation, but it's easy to forget in the moment when the answer sounds authoritative and specific.

## What It Looks Like in Practice

**Prompt:** "What do you know about [Carrier X]'s GDP compliance history?"

**Risky output:** "[Carrier X] received a warning letter in 2022 related to temperature control deficiencies at their Midwest distribution hub, and has had two reported cold chain excursions in the past three years."

If this specific claim isn't independently verified against the organization's own records or a verified public source, and it turns out to be inaccurate or fabricated, it could end up shaping an internal risk assessment, an escalation conversation, or even a contractual decision based on information that was never actually true.

## How to Prevent It

- **Never ask an AI tool what it "knows" about a specific real-world carrier's history as a substitute for checking actual records.** Always supply the organization's own performance data and ask the AI to summarize *that* data, as described in [AI for Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment).
- **Treat any specific factual claim about a named third party as unverified until confirmed** against an internal record or a verifiable external source (e.g., a regulatory agency's own published enforcement database).
- **Be especially cautious with claims that sound convenient** — a fabricated claim that happens to support a decision the team was already leaning toward is easy to accept without scrutiny.
- **Apply this same caution across other workflows** that touch third parties, including [3PL and Warehouse Qualification](/pharma-logistics-ai-playbook/workflows/3pl-warehouse-qualification), where the same hallucination risk applies to warehouse operators and suppliers, not just carriers.

## Related

- [AI for Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment)
- [AI for 3PL and Warehouse Qualification](/pharma-logistics-ai-playbook/workflows/3pl-warehouse-qualification)
- [AI Governance: Consumer AI Limitations](/pharma-logistics-ai-playbook/governance/consumer-ai-limitations)
