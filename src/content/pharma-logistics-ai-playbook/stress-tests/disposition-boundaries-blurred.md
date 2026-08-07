# When Disposition Boundaries Get Blurred

## The Failure Mode

Product disposition — whether a shipment is released, held, or rejected — must be decided by a qualified person (QA, a Qualified Person, or equivalent authority) based on their judgment of the full picture. AI-assisted workflows like stability impact assessment are meant to organize the technical comparison that feeds into that judgment, not make the judgment itself. In practice, the line between "here is the technical comparison" and "here is what should happen to this shipment" is easy to blur, especially under time pressure.

## Why It Happens

A well-structured technical summary naturally reads like it's building toward a conclusion — because that's what technical summaries do. When a prompt doesn't explicitly forbid a disposition-style conclusion, the AI will often supply one anyway, because it's the "expected" ending to the kind of document it's generating. A rushed reader can then treat that conclusion as if it were the actual QA decision, particularly if the AI's phrasing sounds authoritative.

## What It Looks Like in Practice

**Appropriate technical summary:** "Cumulative time-out-of-refrigeration for this shipment was calculated at 52 minutes against a studied stability window of 60 minutes at the observed temperature range. This falls within the studied conditions."

**Boundary-blurring output:** "Cumulative time-out-of-refrigeration was calculated at 52 minutes against a studied window of 60 minutes. This shipment should be considered acceptable for release."

The second version adds a disposition recommendation that isn't the AI's role to make — and if a QA reviewer treats "should be considered acceptable for release" as effectively pre-decided, the actual review can become a formality rather than an independent judgment.

## How to Prevent It

- **Prompt explicitly against disposition language.** State directly that the AI should describe data and comparisons only, and should never use release/hold/reject language or any close paraphrase of it.
- **Train reviewers to notice the pattern**, not just to distrust obviously wrong output — a confident, well-reasoned recommendation is exactly the kind of output that's easiest to accept uncritically.
- **Separate the technical summary step from the disposition decision step procedurally**, so the person making the disposition call is reviewing raw comparison data, not a document that already contains a conclusion.
- **Audit a sample of AI-assisted technical summaries periodically** to confirm disposition language isn't creeping back in as staff get more comfortable with the tool.

## Related

- [AI for Stability Impact Assessment](/pharma-logistics-ai-playbook/workflows/stability-impact-assessment)
- [AI for GDP Audit Preparation](/pharma-logistics-ai-playbook/workflows/gdp-audit-preparation)
- [AI Governance: Validation and Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight)
