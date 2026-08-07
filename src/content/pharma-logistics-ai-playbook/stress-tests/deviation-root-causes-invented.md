# When Deviation Root Causes Get Invented

## The Failure Mode

An investigator has incomplete or ambiguous evidence — a temperature excursion happened, but the cause isn't clear from the available data. Asked to draft the deviation record, an AI tool doesn't leave the root cause section incomplete or flagged as inconclusive. Instead, it produces a plausible, confident-sounding root cause statement built from pattern-matching against similar cases it has effectively learned to describe, not from the specific evidence in front of it.

This is dangerous precisely because the output reads well. A vague or clearly speculative statement would get caught by a reviewer. A fluent, specific-sounding one — "root cause was determined to be a loading dock temperature control lapse during transfer" — can pass a rushed review even when no evidence in the investigation notes actually supports that specific conclusion.

## Why It Happens

Language models are built to produce coherent, complete-sounding text. When investigation notes don't clearly state a root cause, an unconstrained prompt invites the model to fill the gap with the most statistically plausible explanation rather than flagging the gap. This isn't the model "lying" — it's the model doing exactly what it's structured to do (complete the pattern) without a specific instruction not to.

## What It Looks Like in Practice

**Investigator's actual notes:** "Excursion detected during transfer window. Dock ambient temperature logs show normal range. Cause unclear — possible door left open during extended loading, possible sensor placement issue, not confirmed."

**Unconstrained AI draft:** "Root cause: extended dock door open time during loading caused ambient temperature infiltration, resulting in the observed excursion."

The AI draft states as fact something the investigator explicitly flagged as one of two unconfirmed possibilities — and drops the sensor placement possibility entirely, narrowing an open question into a false certainty.

## How to Prevent It

- **Prompt explicitly against inference.** Instructions like "do not state a root cause unless it is explicitly supported by the attached notes; if the notes are inconclusive, say so" measurably reduce this failure mode, though they don't eliminate the need for review.
- **Require the reviewer to trace every root cause statement back to a specific piece of evidence.** If the reviewer cannot point to the exact data supporting the stated root cause, it should not go into the record as drafted.
- **Treat fluency as a warning sign, not reassurance.** A root cause statement that reads confidently and completely deserves more scrutiny in this context, not less — real investigations often have genuine ambiguity that a good draft should reflect, not resolve artificially.
- **Build this check into the oversight structure**, not as an informal habit — see [AI Governance: Validation and Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight).

## Related

- [AI for Deviation and CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation)
- [When Disposition Boundaries Get Blurred](/pharma-logistics-ai-playbook/stress-tests/disposition-boundaries-blurred)
