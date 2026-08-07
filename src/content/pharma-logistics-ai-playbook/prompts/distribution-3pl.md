# AI Prompts for Distribution and 3PL Teams

Ready-to-adapt prompt templates for distribution managers and 3PL relationship owners working on carrier risk assessment, warehouse qualification, lane qualification, and network launch. Replace bracketed placeholders with your actual data before use.

## Carrier Performance Pattern Summary

**Use when:** Building a data-grounded view of carrier performance ahead of a requalification decision.

> "Using only the attached delivery and excursion logs for carrier [name] on lane [X] over the past [timeframe], summarize the pattern of on-time performance and temperature excursions. Do not use any outside knowledge about this carrier — base the summary strictly on the attached data. Flag any months with incomplete data."

**Watch for:** The AI supplementing your data with claims about the carrier's broader reputation or history — see [Carrier Risk Profiles and Hallucinated Compliance History](/pharma-logistics-ai-playbook/stress-tests/carrier-risk-hallucinated-history).

## 3PL Qualification Questionnaire Review

**Use when:** Reviewing a candidate 3PL or warehouse's completed qualification questionnaire against your GDP checklist.

> "Here is the completed qualification questionnaire from candidate warehouse [name], attached, and our standard GDP warehouse qualification checklist, also attached. Identify every checklist item not clearly addressed in the questionnaire, and any response that is vague or unsupported by an attached document."

**Watch for:** Treating a "no gaps found" result as equivalent to a completed qualification decision — the AI's role here is document comparison, not the qualification determination itself.

## Lane Qualification Seasonal Risk Check

**Use when:** Qualifying a new shipping lane and checking whether packaging tolerance covers the full seasonal range the lane will experience.

> "Here is historical transit and temperature data for the proposed lane from [origin] to [destination], attached, along with our packaging's qualified temperature range: [X]. Identify any season or route segment where expected conditions may exceed the qualified range, based only on the attached historical data."

**Watch for:** Using only average conditions instead of seasonal extremes — a lane can look qualified on average while still failing during a specific season's peak conditions.

## Lean Team Parallel Qualification Drafting

**Use when:** A small commercial team needs to draft multiple qualification files in parallel to compress launch timelines, per [AI for Lean Distribution Network Launch](/pharma-logistics-ai-playbook/workflows/lean-distribution-network-launch).

> "We are a small commercial team qualifying our first two shipping lanes in parallel. Here is our lane qualification template and the historical transit/temperature data we've collected for both lanes, attached. Draft both qualification file structures side by side so I can review them together, flagging any data gaps in either lane's dataset."

**Watch for:** Letting the speed of parallel drafting create a false sense that less review is needed — the qualification bar doesn't lower for a smaller team.

## Distribution Risk Assessment (DQPQ) Structuring

**Use when:** Structuring a network-wide distribution risk review across temperature, handling, and security categories.

> "Here is our incident and complaint data by distribution channel for the past [timeframe], organized by category (temperature, handling, security, counterfeiting), attached. Structure this into a risk summary table by channel and category, using only the attached data. Do not assign a severity or likelihood score — our cross-functional review team will do that."

**Watch for:** Missing a risk category (like counterfeiting/diversion) because it wasn't explicitly requested — pharma-specific distribution risk categories don't always come to mind by default in a general-purpose tool.

## Requalification Escalation Prep

**Use when:** Preparing talking points for a difficult carrier or 3PL requalification conversation.

> "I need to have a requalification conversation with [carrier/3PL name] about a documented pattern of [issue]. Here is our internal performance record, attached. Help me draft 3-4 talking points that state the pattern factually, connect it to product-quality risk (not just contract terms), and avoid making commitments about the outcome of the requalification review."

**Watch for:** Draft language that implies a decision has already been made before the actual requalification review takes place.

## General Guidance for This Role

- Always supply your own performance, transit, and incident data directly — never ask an AI tool to assess a specific real-world carrier or 3PL based on its general knowledge.
- Treat AI-structured qualification and risk files as inputs to your team's review process, not as completed qualification decisions.
- When compressing timelines for a lean team, use AI to speed up drafting and organization, not to reduce the rigor of the actual review step.

## Related

- [Field Role: Distribution and 3PL Teams](/pharma-logistics-ai-playbook/roles/distribution-3pl)
- [AI for Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment)
- [AI for 3PL and Warehouse Qualification](/pharma-logistics-ai-playbook/workflows/3pl-warehouse-qualification)
- [AI for Shipping Lane Qualification](/pharma-logistics-ai-playbook/workflows/shipping-lane-qualification)
- [AI for Lean Distribution Network Launch](/pharma-logistics-ai-playbook/workflows/lean-distribution-network-launch)
