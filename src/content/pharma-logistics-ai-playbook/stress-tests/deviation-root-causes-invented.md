# When Deviation Root Causes Get Invented

_RISK LEVEL: CRITICAL — a composite, illustrative scenario, not a report of a specific real incident._

## The Scenario

A refrigerated shipment shows a 4-hour temperature excursion during transfer at a loading dock. The data logger record is unambiguous: temperature climbed above the excursion threshold at 06:12, stayed elevated for just over four hours, and returned to range once the shipment was reloaded into the outbound reefer trailer. That part of the file is solid. What isn't solid yet is why. The investigator has requested an interview with the dock team that handled the transfer that morning, but the shift lead is out until tomorrow, and the interview hasn't happened.

Under deadline pressure — the deviation is due for QA review by end of day — the investigator pastes the logger data and partial notes into a general-purpose AI assistant and asks it to "write up the root cause for this deviation." The assistant doesn't ask what's missing. It returns a clean, specific, confident paragraph: the excursion was "likely caused by a faulty door seal on the transfer dock allowing ambient air infiltration during the loading window." It reads like a finished investigation — mechanism, timing, and a specific contributing part, the door seal, all named with no hedging.

No one has inspected the door seal. No one from the dock team has been asked what happened at 06:00 that morning. The AI's sentence is a plausible story built from patterns in similar-sounding excursion write-ups, not a finding drawn from this shipment's evidence. But it is well-written, specific, and sounds exactly like what a completed root cause analysis should sound like.

The investigator, pressed for time and reassured by how authoritative the language sounds, keeps it nearly verbatim, changing a word or two, and submits the deviation record with "faulty door seal during loading dock transfer" listed as the confirmed root cause. The interview happens the next day. It is never checked against the record. The deviation is now closed on a root cause that no one ever actually established.

## Why This Happens

- General-purpose AI models are optimized to produce a complete, fluent, confident-sounding answer to whatever question is asked — not to say "the evidence provided is insufficient to determine this."
- A prompt phrased as "identify the root cause" or "write up the root cause" invites the model to supply a causal answer, not to perform a gap analysis of what's actually been established.
- Plausible pattern-matching from thousands of similar excursion narratives can produce output that is structurally indistinguishable from a real investigative conclusion — the fluency is identical whether the claim is supported or invented.
- Investigators under time pressure are primed to accept output that looks finished, especially when it arrives in the exact format and tone they'd expect from a completed write-up.

## Why It Matters Under GxP

A fabricated root cause in a controlled deviation record is not a stylistic problem — it is a data integrity failure. The record now attributes a documented conclusion to evidence that doesn't exist, which is functionally the same category of problem as recording a result that wasn't actually observed. Once that unsupported root cause is accepted, everything downstream inherits the error: the CAPA gets built to fix a door seal that may never have been examined, the actual cause (if different) goes unaddressed and can recur, and the batch or shipment risk assessment is based on a mechanism nobody verified.

The regulatory exposure compounds from there. If an inspector traces the stated root cause back to the source evidence and finds no interview record, no maintenance inspection, no supporting data — just a fluent sentence with nothing behind it — that is a serious finding about the reliability of the quality system itself, not just about one deviation. It raises the question of how many other records in the system carry conclusions with the same gap between what is written and what was actually established.

## How to Catch It

- Require every root cause statement in a deviation record to cite the specific source document, log, or interview it comes from — a sentence with no citation is a sentence with no basis.
- Treat "insufficient evidence to determine root cause at this time" as a normal, acceptable, and expected AI output when notes are incomplete — not a failed response that needs re-prompting until something more definitive comes out.
- Have a second reviewer, separate from the drafter, ask of each root cause sentence: "which specific document supports this exact claim?"
- Be suspicious of root cause language that arrives fully formed and specific on the first draft, especially when the investigator knows fact-gathering isn't complete.
- Cross-check that any named mechanism, part, or condition (a door seal, a specific valve, a specific handling step) corresponds to something that was actually inspected or reported, not just something that would explain the symptoms.

## How to Prevent It

- Prompt the AI explicitly to flag gaps rather than fill them: instruct it to state which facts are missing and to stop short of asserting a cause when the supplied notes don't support one.
- Require investigators to complete fact-gathering — all relevant interviews, inspections, and data pulls — before asking any AI tool to draft root cause narrative, not in parallel with it.
- Build a standing "flag, don't fill" instruction into your standard prompt template for deviation writing, so the default behavior doesn't depend on each investigator remembering to ask for it under pressure. See [AI for Deviation and CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation) for the prompt pattern this is built from.
- Make incomplete-evidence handling part of QA training and review criteria, so accepting "not yet determined" is understood as good practice rather than an unfinished task.

## Related Pages

- [AI for Deviation and CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation)
- [Validation and Change Control for AI Tools](/pharma-logistics-ai-playbook/governance/validation-oversight)
- [Hidden Compliance Risks](/pharma-logistics-ai-playbook/governance/hidden-compliance-risks)
- [Stress Tests](/pharma-logistics-ai-playbook/stress-tests)
