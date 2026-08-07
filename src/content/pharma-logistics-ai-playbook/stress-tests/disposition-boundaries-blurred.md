# When Disposition Boundaries Get Blurred

_RISK LEVEL: HIGH — a composite, illustrative scenario, not a report of a specific real incident._

## The Scenario

A cold chain operator logs a temperature excursion on an inbound shipment: several hours above the labeled 2-8°C range during a delayed cross-dock. Following the [stability impact assessment workflow](/pharma-logistics-ai-playbook/workflows/stability-impact-assessment), the operator uploads the excursion log and the manufacturer's stability budget table to a general-purpose AI assistant and asks it to calculate cumulative time-out-of-range against the product's mean kinetic temperature budget.

The AI does the arithmetic correctly, shows its work, and then closes with a line like: "Given the exposure calculated, the product remains within acceptable limits and can be considered releasable." The first half of that sentence is a calculation. The second half is not — it is the AI stepping across the line into QA's disposition authority, using the language of a decision that has already been made rather than an input still waiting for one.

The document lands on a QA reviewer's desk during a busy shift. It doesn't read like a worksheet with an open question at the bottom; it reads like a finished analysis with a conclusion already attached. Because the page already states a result in confident, declarative language, the reviewer spends less time interrogating it than they would a blank stability calculation — skimming the math, nodding at the conclusion, and signing off closer to a rubber stamp than an independent review.

Nothing about the calculation itself was wrong. What changed was the shape of the document: a defensible number was wrapped in a sentence that pre-announced the disposition outcome, and that framing did the reviewer's thinking for them before they had a chance to do it themselves.

## Why the Boundary Blurs

- Language models are trained to complete a response with something actionable — stopping at "here is the number" feels incomplete to the model even when that's exactly where the task should end.
- The prompt itself often invites the drift: asking "is this product still usable" or "can we release this" gets a disposition-flavored answer even when the intent was only to run the calculation.
- A document that reads as authoritative gets less scrutiny — a well-documented effect where confident, fluent output lowers a reviewer's guard compared to something that visibly still needs work.
- Under time pressure, a reviewer is more likely to accept a document's framing at face value than to mentally re-derive the conclusion from the raw numbers.

## Why It Matters

Disposition — release, reject, or quarantine — is a regulated decision that belongs to a qualified person, not a calculation output. That person is expected to weigh the stability math alongside context the AI has no access to: the batch's broader deviation history, other quality signals from the same lot, supply constraints, and the organization's risk tolerance for a borderline case. When a draft already reads as though that weighing has happened, it invites the reviewer to confirm rather than decide.

The danger isn't a single bad disposition — it's that accountability quietly shifts without anyone consciously choosing to shift it. No one decided the AI should make release calls; a phrasing habit did it by degrees, one confidently-worded sentence at a time, until the paper trail shows a human signature over a decision the human didn't actually make.

## How to Catch It

- Scan AI-assisted stability and impact drafts specifically for disposition-flavored verbs and phrases — "releasable," "acceptable to use," "can proceed," "safe to ship" — and strike them on sight.
- Require the calculated exposure and the disposition decision to live in visibly separate sections of the document, so a reviewer cannot mistake one for the other.
- Ask the reviewer directly: "what did you personally decide, versus what did the draft already say?" — if they can't answer without rereading, the review wasn't independent.
- Audit a sample of closed dispositions against their source AI drafts periodically to check whether QA's stated rationale differs meaningfully from the AI's original wording, or just repeats it.

## How to Prevent It

- Prompt the AI explicitly to stop at the calculated exposure value and to avoid any release, reject, or usability language, as described in the [stability impact assessment workflow](/pharma-logistics-ai-playbook/workflows/stability-impact-assessment).
- Build a standard template with a "calculated exposure" field the AI is allowed to populate and a separate "disposition" field it is never given access to — structurally, not just by instruction.
- Train reviewers to treat a confident, conclusion-shaped AI draft as a signal to look harder, not a signal that the work is already done.

## Related Pages

- **[AI for Stability Impact Assessment](/pharma-logistics-ai-playbook/workflows/stability-impact-assessment)** — the workflow this failure mode arises from.
- **[Validation & Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight)** — governance controls for keeping AI output within its intended scope.
- **[Deviation & CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation)** — where the disposition decision must be recorded as the reviewer's own.
- **[Stress Tests](/pharma-logistics-ai-playbook/stress-tests)** — more scenarios where AI assistance quietly exceeds its intended role.
