# AI for Stability Impact Assessment

_Calculating cumulative time-out-of-range against a product's stability budget to determine whether a temperature excursion has compromised usability._

Stability impact assessment is the technical bridge between a confirmed temperature excursion and a QA disposition decision. Once a [temperature excursion investigation](/pharma-logistics-ai-playbook/workflows/temperature-excursion-investigation) has established how far out of range a shipment went and for how long, this workflow uses the manufacturer's stability data — mean kinetic temperature (MKT) calculations, time-and-temperature excursion tables, or accelerated stability studies — to estimate whether the product's remaining stability budget has been exceeded. AI can accelerate the calculation and documentation work here, but the resulting release, reject, or quarantine decision remains a QA authority, not an AI output.

## When to Use This Workflow

- A confirmed excursion has usable time-and-temperature data (duration, magnitude, product identity) but no stability-impact conclusion yet.
- QA has requested a stability budget calculation to support a batch disposition decision.
- A shipment experienced multiple smaller excursions across its journey and the cumulative time-out-of-range needs to be totaled against a single budget.
- A manufacturer's technical data sheet or stability study needs to be interpreted against a specific excursion profile.
- A recurring lane or lane segment keeps producing borderline excursions and someone needs a repeatable calculation method rather than ad hoc spreadsheet work each time.

## Workflow Steps

1. **Assemble the excursion record.** Pull the finalized time-out-of-range profile from the excursion investigation: start/end timestamps, temperature readings at each interval, and total duration outside the labeled range, plus the product SKU, batch number, and storage classification (e.g., 2-8°C).
2. **Gather the manufacturer's stability data.** Collect the product's approved stability budget, MKT tolerance, or time-and-temperature excursion table from the manufacturer's technical documentation or the site's quality system — never from general product knowledge.
3. **Ask the AI to structure the calculation.** Provide both data sets and ask the AI to calculate cumulative time-out-of-range, compute MKT if relevant, and compare the result against the stated stability budget, showing its arithmetic step by step rather than a bare conclusion.
4. **Cross-check the math independently.** Have a second qualified person (or a validated calculation tool) verify the AI's arithmetic and its reading of the stability budget table — transcription errors in budget thresholds or unit mismatches (hours vs. days, °C vs. MKT) are common and consequential.
5. **Frame the finding as an input, not a decision.** Ask the AI to present its output strictly as "cumulative time-out-of-range is X against a budget of Y" language — explicitly instruct it not to recommend release, reject, or use language implying a disposition outcome.
6. **Route the finding to QA.** Package the calculation, source documents, and any assumptions into a summary for the [deviation and CAPA documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation) record, where QA makes the actual disposition call.
7. **Archive the full trail.** Retain the AI prompt, input data, and output alongside the batch record so the stability rationale is reconstructable during an audit.

## Example AI Prompt

> Using the attached excursion log (product: [SKU], batch [number], labeled storage 2-8°C) and the attached manufacturer stability budget table, calculate the cumulative time-out-of-range across all logged intervals above 8°C and below 2°C. Show your calculation step by step, including any MKT computation if the source data supports it. Compare the total against the stability budget thresholds in the table and state clearly whether the calculated time-out-of-range falls within or exceeds each threshold. Do not recommend a release, reject, or quarantine decision — that determination is made separately by QA.

## What Good Output Looks Like

- A clearly labeled step-by-step calculation showing each excursion interval, its duration, and how the cumulative total was derived.
- An explicit citation of which stability budget or MKT threshold from the source document was applied, including the document identifier.
- A stated comparison ("cumulative time-out-of-range: X hours; budget threshold: Y hours") without any release/reject/quarantine language.
- Clearly flagged assumptions or gaps — for example, missing logger data for part of the transit leg, or ambiguity about which stability table applies to a given packaging configuration.
- A summary format that drops directly into a deviation record or CAPA document without reformatting.

## Limitations & Common Failure Modes

- AI models can perform MKT or budget-threshold math incorrectly, especially with irregular logging intervals or mixed units — always verify the arithmetic independently.
- A model may quietly substitute a generic or memorized stability assumption when the actual manufacturer data isn't provided, rather than flagging the gap — always supply the real stability documentation and check that the output cites it.
- Because a numeric calculation can read as authoritative, it's easy for the output's framing to drift into implying a disposition outcome even when explicitly instructed not to; see [Disposition Boundaries Blurred](/pharma-logistics-ai-playbook/stress-tests/disposition-boundaries-blurred) for how this failure mode plays out and why the line between "calculated estimate" and "release decision" must stay explicit.
- Cumulative calculations across multiple smaller excursions are prone to double-counting or missed overlapping intervals if the source data isn't cleanly segmented before it's handed to the AI.
- Confidence in the output's tone does not reflect confidence in the underlying stability science — the model has no way to independently validate whether a manufacturer's stability budget is conservative or aggressive for the specific formulation.

## Governance Considerations

Every stability impact calculation used to support a disposition decision must be independently verified by a qualified person before it informs QA's determination, and the AI's role must be documented as a calculation aid, not a decision-maker. Only validated, sourced stability data — never AI general knowledge — should feed the calculation, and the full input/output/verification trail must be retained in the batch record to satisfy GxP traceability expectations during audit. Organizational AI policy should state explicitly that disposition authority (release, reject, quarantine) cannot be delegated to or implied by an AI tool.

## Related Pages

- **[AI for Cold Chain Operations Teams](/pharma-logistics-ai-playbook/roles/cold-chain-operations)** — where excursion data and stability calculations originate.
- **[AI for QA & Compliance Teams](/pharma-logistics-ai-playbook/roles/qa-compliance)** — the team with authority over the resulting disposition decision.
- **[Temperature Excursion Investigation](/pharma-logistics-ai-playbook/workflows/temperature-excursion-investigation)** — the upstream workflow that produces the time-out-of-range data used here.
- **[Deviation & CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation)** — where the stability finding feeds into the formal disposition and corrective action record.
