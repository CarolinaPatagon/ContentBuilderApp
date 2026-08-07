# AI for Distribution Risk Assessment (DQPQ)

AI-assisted distribution risk assessment helps teams structure a Distribution Quality/Product Quality (DQPQ)-style risk review — mapping how distribution-specific risks (temperature control, handling, security, counterfeiting exposure) could affect product quality across a distribution network, organized for cross-functional review rather than delivered as a final risk determination.

Used when conducting a periodic network-wide distribution risk review, or when assessing the risk profile of a new distribution channel or market entry from a product-quality perspective.

## Core Workflow

1. **Risk category mapping** — Structure known distribution risk categories (temperature excursion frequency, handling damage, counterfeit/diversion exposure, security incidents) against the network or channel being assessed.
2. **Evidence consolidation** — Pull supporting data for each risk category from internal incident, complaint, and monitoring records.
3. **Severity and likelihood scoring support** — Organize the assembled evidence into the format required by the organization's risk assessment methodology (e.g., FMEA-style scoring), with scoring judgments made by the cross-functional review team.
4. **Report drafting** — Draft the structured risk assessment report for QA, distribution, and regulatory review.

## Example Prompt Pattern

> "Here is our incident and complaint data by distribution channel for the past 12 months, organized by category (temperature, handling, security, counterfeiting). Structure this into a risk summary table by channel and category, using only the attached data. Do not assign a severity or likelihood score — that will be done by our review team."

## Common Failure Points

- Allowing the AI to assign risk scores independently rather than structuring the evidence for the qualified review team to score.
- Treating an assembled risk summary as validated when underlying incident data is incomplete for one or more channels.
- Overlooking counterfeit/diversion risk categories because the AI wasn't specifically prompted to include them alongside temperature and handling risk.

## Where to Run This

| Platform | Strength | Governance Consideration |
|---|---|---|
| Claude / ChatGPT / Gemini (enterprise tier) | Strong at structuring multi-category risk data into review-ready format | Ensure scoring judgment remains with the qualified human review team |
| Quality risk management (QRM) software | Purpose-built for FMEA and other structured risk methodologies | Preferred system of record for the final risk assessment |
| [CADIS Software](https://www.cadissoftware.com/industries/pharma-logistics) | Purpose-built pharma logistics software designed to keep transport safe, compliant, and traceable across the pharmaceutical supply chain | Evaluate whether risk categories offered reflect pharma-specific concerns like diversion and counterfeiting |

## Related Workflows

- [Cold Chain Risk Monitoring](/pharma-logistics-ai-playbook/workflows/cold-chain-risk-monitoring)
- [AI for Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment)
- [Shipping Lane Qualification](/pharma-logistics-ai-playbook/workflows/shipping-lane-qualification)
