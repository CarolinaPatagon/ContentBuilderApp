# AI for Distribution Risk Assessment (DQ/PQ)

_Using AI to accelerate design and performance qualification documentation for new distribution lanes and market entries._

Design Qualification (DQ) and Performance Qualification (PQ) are the documented evidence that a distribution lane — the combination of route, mode, packaging, carrier, and handoff points — meets requirements on paper (DQ) and then actually performs under real operating conditions across multiple qualifying shipments (PQ). Assembling and reviewing this documentation is heavy on cross-referencing: risk assessments, packaging validation data, temperature logger downloads, carrier capability statements, and prior deviation history all have to line up into a coherent qualification package. AI is useful here as a synthesis and consistency-checking layer, not as a source of qualification decisions.

## When to Use This Workflow

- A new distribution lane (new route, new carrier, new mode of transport, or new packaging configuration) is being qualified before first commercial shipment.
- A product is entering a new market and the existing DQ needs to be re-evaluated against different climate zones, transit times, or customs dwell points.
- PQ run data (typically 3+ qualifying shipments) has come in and needs to be assembled into a summary report against pre-defined acceptance criteria.
- An existing qualified lane changes materially — new carrier subcontractor, revised routing, different packaging supplier — and a requalification package is needed.
- QA or regulatory affairs needs a rapid first-pass review of a DQ/PQ package ahead of a formal sign-off meeting or audit.

## Workflow Steps

1. **Gather source documents.** Collect the lane risk assessment, packaging/container qualification data, carrier capability statements, prior temperature excursion history for the lane or similar lanes, and the DQ protocol defining acceptance criteria (temperature range, transit time limits, humidity where relevant).
2. **Draft the DQ narrative.** Ask the AI to synthesize the risk assessment and carrier/packaging inputs into a draft DQ narrative that maps each design requirement (e.g., "product must remain 2-8°C for up to 72 hours transit") to the corresponding control (qualified packaging, carrier SOP, route characteristics). A human must verify every requirement-to-control mapping against the actual protocol — AI can miss a requirement or pair it with the wrong control.
3. **Structure PQ run data.** Feed in temperature logger downloads and shipment metadata (dates, routes, dwell times, handoff points) from the qualifying runs and ask the AI to tabulate results against acceptance criteria, flagging any excursions or near-misses. A human must confirm the logger data was correctly interpreted (excursion thresholds, calibration status) since AI cannot independently validate raw sensor data quality.
4. **Draft a gap analysis.** Where PQ results diverge from DQ assumptions (e.g., transit ran longer than the qualified duration), ask the AI to draft a gap analysis describing the discrepancy and possible causes drawn from the supporting documents. QA must independently assess root cause and decide whether the gap triggers a deviation, a protocol amendment, or a requalification.
5. **Assemble the qualification summary.** Have the AI compile DQ and PQ sections, cross-references, and appendix indexes into a single draft qualification report following the site's standard template. A human must check pagination, appendix completeness, and that no source document was silently omitted.
6. **Route for QA and regulatory review.** Before the draft goes to formal review, have a qualified person compare every conclusion in the AI-assisted draft against the underlying data — not just the narrative language, but the numbers themselves.

## Example AI Prompt

> I'm assembling a Performance Qualification summary for a new distribution lane (Madrid to São Paulo, air freight, 2-8°C, qualified packaging system X). I'm providing temperature logger data from three qualifying shipments and the DQ acceptance criteria below. Please tabulate each run's min/max temperature, total transit time, and any excursion events against the acceptance criteria, and flag any run that doesn't meet criteria. Do not draw conclusions about root cause — just structure the comparison so I can review it.

## What Good Output Looks Like

- A clear table mapping each DQ requirement to its corresponding control, with source document citations for every entry.
- PQ run data presented run-by-run with explicit pass/fail against stated acceptance criteria, not just a summary verdict.
- Any excursions or anomalies flagged distinctly, without the AI guessing at root cause or minimizing their significance.
- Consistent terminology and reference numbering that matches the site's existing qualification documentation format.
- An explicit list of source documents used, so a reviewer can trace every claim back to its origin.

## Limitations & Common Failure Modes

- AI can fabricate plausible-sounding root causes for PQ excursions when asked to explain gaps — treat any causal explanation as a hypothesis to verify, not a finding. See [Deviation Root Causes Invented](/pharma-logistics-ai-playbook/stress-tests/deviation-root-causes-invented) for how this failure pattern shows up in practice.
- AI may blur the line between "the data shows a pass" and "this lane should be released for use," which is a disposition decision reserved for qualified personnel. See [Disposition Boundaries Blurred](/pharma-logistics-ai-playbook/stress-tests/disposition-boundaries-blurred).
- Large logger datasets can exceed what a general-purpose AI assistant reliably processes in one pass, leading to silently dropped or averaged data points instead of a true row-by-row comparison.
- AI has no access to the actual validation state of temperature loggers or packaging qualification certificates unless those documents are explicitly provided — it will not flag an expired calibration on its own.
- Confidence in AI-drafted narrative language can mask thin underlying data; a well-written DQ section is not evidence that the underlying risk assessment was actually sound.

## Governance Considerations

DQ/PQ packages are GxP records that support release decisions for a distribution lane, so every AI-assisted draft requires full human review and sign-off by qualified QA or regulatory personnel before use — AI output is a drafting aid, not a qualification determination. Source documents fed into any AI tool should be handled per the organization's data classification policy, and general-purpose consumer AI tools should not be used with unredacted product, carrier, or route data unless approved for that purpose. Maintain traceability by recording which documents were used as AI inputs and retaining the human review trail alongside the final qualification report, consistent with the organization's AI use policy.

## Related Pages

- [AI for Regulatory & Customs Compliance Teams](/pharma-logistics-ai-playbook/roles/regulatory-customs)
- [Prompts for Regulatory & Customs Compliance](/pharma-logistics-ai-playbook/prompts/regulatory-customs)
- [Shipping Lane Qualification](/pharma-logistics-ai-playbook/workflows/shipping-lane-qualification)
- [Market-Specific GDP Licensing](/pharma-logistics-ai-playbook/workflows/market-specific-gdp-licensing)
