# Prompts for Cold Chain Operations

These are starting-point prompt templates for the tasks cold chain operators run most often — excursion timelines, lane risk summaries, packaging gap checks, portfolio scans, and stability exposure math. Always replace the bracketed placeholders with real data from your own systems, never let the AI rely on its background knowledge for facts about your specific products, carriers, or lanes, and pair each prompt with its linked workflow guide for the full procedure and governance context.

### Excursion Timeline Reconstruction

Use this to turn a raw logger export into a clean, timestamped table of out-of-range intervals before an investigation begins.

> I'm attaching a temperature logger export ([file format]) for shipment [ID], product [name], batch [number], approved storage condition [e.g., 2-8°C]. Parse the log into a time-series table and flag every interval where temperature was outside [range]. For each flagged interval, report the start time, end time, duration, and peak/trough temperature. Do not estimate or infer any readings not present in the file — flag data gaps instead of filling them in.

Related workflow: [Temperature Excursion Investigation](/pharma-logistics-ai-playbook/workflows/temperature-excursion-investigation)

### Seasonal Lane Risk Summary

Use this to organize known seasonal and route data into a structured risk overview for a lane under review — not to generate new risk claims from the model's own knowledge.

> I'm attaching [carrier performance reports / route temperature logs / seasonal weather data] for the lane from [origin] to [destination], covering [date range]. Summarize the data into a table of seasonal risk periods, typical ambient temperature ranges by month, and any documented handling delays or transfer points. Cite the source document for every figure. Do not add general climate or carrier information that isn't in the attached files.

Related workflow: [Shipping Lane Qualification](/pharma-logistics-ai-playbook/workflows/shipping-lane-qualification)

### Packaging Qualification Gap Check

Use this to compare a candidate packaging configuration against your qualification test data and spot missing evidence before a review.

> I'm attaching the qualification test report for [packaging/container type], rated for [duration] at [temperature range], and the shipment profile for [product/lane] requiring [duration] at [temperature range]. Compare the two and list: (1) where the qualification data covers the shipment profile, (2) where it falls short, and (3) what additional test conditions or payload configurations would need qualification data before this packaging can be approved for this use.

Related workflow: [Packaging & Container Qualification](/pharma-logistics-ai-playbook/workflows/packaging-container-qualification)

### Daily Shipment Portfolio Risk Scan

Use this to triage an in-transit shipment list quickly, surfacing which shipments need a closer look first.

> I'm attaching today's active shipment list with current logger readings, carrier milestone status, and destination weather alerts for [region/date]. Flag any shipment that is currently outside its approved range, approaching a threshold, or affected by a reported carrier delay or weather disruption. Group the output by urgency (active excursion / at risk / on track) and list the specific data point that triggered each flag. Do not infer a shipment's status from lane history alone — only flag based on the attached data.

Related workflow: [Cold Chain Risk Monitoring](/pharma-logistics-ai-playbook/workflows/cold-chain-risk-monitoring)

### Stability Budget Exposure Calculation

Use this to map a verified excursion against a documented stability budget and see how much allowance remains — as an input to QA's assessment, not a substitute for it.

> I'm attaching the excursion summary for shipment [ID], product [name], batch [number], showing [duration] at [temperature] outside the approved range, and the stability program's documented excursion-tolerance table for this product. Calculate the cumulative time-out-of-range used against the budget, including any prior excursions for this batch I've attached, and show the remaining allowance. Present this as a comparison against the documented tolerance only — do not recommend a disposition or shelf-life conclusion.

Related workflow: [Stability Impact Assessment](/pharma-logistics-ai-playbook/workflows/stability-impact-assessment)

## A Note on Using These Prompts

- Always attach the actual source documents — logger exports, carrier reports, qualification data, stability tables — rather than describing them from memory in the prompt. AI cannot verify facts it wasn't given.
- Never ask the AI to conclude a root cause or disposition. These prompts are written to request comparisons, summaries, and gap lists, not decisions; see [Validation & Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight) for why that boundary matters under GxP.
- Treat every batch number, date, and identifier in the output as unverified until checked against source documents — transposition errors are common under time pressure.
- Watch for the failure patterns collected in [Prompting Mistakes](/pharma-logistics-ai-playbook/stress-tests/prompting-mistakes) before relying on any of these templates in a live investigation.

## Related Pages

- [AI for Cold Chain Operations Teams](/pharma-logistics-ai-playbook/roles/cold-chain-operations)
- [AI Training for Cold Chain Operators](/pharma-logistics-ai-playbook/featured-workflows/ai-training-cold-chain-operators)
