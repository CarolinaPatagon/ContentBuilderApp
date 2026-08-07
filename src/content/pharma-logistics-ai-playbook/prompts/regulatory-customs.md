# AI Prompts for Regulatory and Customs Teams

Ready-to-adapt prompt templates for regulatory affairs and customs compliance staff working on import/export review, GDP licensing, and cross-border regulatory monitoring. Always supply the actual current regulatory source text — never rely on an AI tool's general knowledge of what a market's requirements "are."

## Import Documentation Cross-Check

**Use when:** Verifying a shipment's document set against a destination market's current import requirements before it moves.

> "Here is our shipment document set and the attached current import checklist for [destination market] for [product category]. Compare the documents against the checklist only — do not use any other knowledge about this market's requirements — and list every item that is missing, expired, or inconsistent."

**Watch for:** Treating a clean result as a clearance decision — this is a documentation check, not a customs clearance determination.

## GDP License Application Gap Check

**Use when:** Preparing a wholesale distribution authorization or GDP license application for a new market.

> "Here is our current GDP license application package for [market], attached, and the current licensing requirement document from the local health authority, also attached. Compare the package against the requirements and list anything missing. Do not use general knowledge about this market's requirements — rely only on the attached source."

**Watch for:** The AI filling gaps with plausible-sounding requirements not actually present in your attached source — always trace each stated requirement back to the document.

## Regulatory Bulletin Impact Summary

**Use when:** A health authority or customs agency publishes an update and you need to quickly understand what changed and what it affects.

> "Here is the text of a new bulletin from [market's regulatory/customs authority], attached. Summarize what has changed compared to the prior requirement, and identify which of our active lanes, licenses, or shipment types in this market could be affected. Base the summary only on the attached bulletin text."

**Watch for:** Missing the bulletin's effective date in the summary — always confirm the AI has explicitly stated when the change takes effect, not just what changed.

## Cross-Border Monitoring Digest

**Use when:** Producing a recurring internal briefing consolidating regulatory changes across multiple active markets.

> "Here are this week's regulatory update sources for [list of markets], attached. For each market, summarize any change relevant to import requirements, GDP licensing, or customs procedures for our product categories. Flag anything that requires action on an active shipment, license renewal, or lane qualification. Use only the attached sources."

**Watch for:** A market with "no updates" being confused with a market that simply wasn't checked — confirm your source list actually covers every active market before treating a quiet week as good news.

## Customs Hold Communication Drafting

**Use when:** Communicating with a customs broker or internal stakeholders about a shipment held pending regulatory review.

> "Our shipment [ID] is held at customs in [market] pending [reason, e.g., permit verification]. Here is our current understanding of the requirement and the shipment's documentation, attached. Help me draft a clear status update for internal stakeholders describing the hold reason and next steps, without speculating about the outcome or timeline beyond what's actually confirmed."

**Watch for:** Speculative timeline language ("this should clear within 24 hours") that isn't actually confirmed by the customs authority or broker.

## License Renewal Tracking Summary

**Use when:** Reviewing upcoming license renewal deadlines across a multi-market portfolio.

> "Here is our current license tracking spreadsheet across all active markets, attached. Summarize which licenses are due for renewal in the next [timeframe], and flag any that are missing a confirmed renewal date or required supporting evidence based on the attached data."

**Watch for:** Relying on this summary as the sole renewal-tracking mechanism — use it as a periodic check against an actively maintained calendar, not a replacement for one.

## General Guidance for This Role

- Regulatory and customs requirements change frequently and vary significantly by market — never ask an AI tool what a requirement "is" without supplying the actual current source document.
- Treat every AI-generated compliance gap analysis as a starting point for verification, not a final compliance determination.
- When in doubt about whether a regulatory source is current, verify directly with the issuing authority or your customs broker before acting on an AI-assisted summary.

## Related

- [Field Role: Regulatory and Customs Teams](/pharma-logistics-ai-playbook/roles/regulatory-customs)
- [AI for Import/Export Compliance Review](/pharma-logistics-ai-playbook/workflows/import-export-compliance-review)
- [AI for Market-Specific GDP Licensing](/pharma-logistics-ai-playbook/workflows/market-specific-gdp-licensing)
- [AI for Cross-Border Regulatory Monitoring](/pharma-logistics-ai-playbook/workflows/cross-border-regulatory-monitoring)
