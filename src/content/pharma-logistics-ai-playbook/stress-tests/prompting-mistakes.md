# 10 AI Prompting Mistakes in Pharma Logistics

Most AI failures in this playbook's workflows trace back to how the task was prompted, not a fundamental limitation of the tool. These are the ten most common prompting mistakes seen across cold chain, QA, distribution, and regulatory teams.

## 1. Asking for a conclusion instead of a comparison

"Should we release this shipment?" invites a disposition-style answer. "Compare this excursion data to the qualified tolerance and describe the result" keeps the AI in its appropriate lane.

## 2. Not stating what data the AI should and shouldn't use

Failing to say "use only the attached data" leaves the door open for the AI to blend in general background knowledge that may be outdated or simply wrong for the specific case at hand.

## 3. Omitting the qualified tolerance or threshold

Asking whether an excursion is a problem without supplying the actual qualified tolerance forces the AI to guess at what "normal" means for that specific packaging configuration.

## 4. Treating a single prompt as a complete workflow

Complex tasks like audit preparation or deviation drafting benefit from being broken into steps (gap analysis, then drafting, then review) rather than one prompt expected to do everything at once.

## 5. Not specifying the audience or purpose of the output

A summary written for an internal team meeting reads very differently than one intended to go in front of an auditor — an unspecified audience often produces something suited to neither.

## 6. Failing to ask the AI to flag uncertainty

Without an explicit instruction to flag data gaps or ambiguity, the model will often produce a smooth, gap-free-looking output even when the underlying data has real gaps.

## 7. Reusing a prompt template without updating product-specific parameters

A prompt template built for one product's stability window silently produces wrong analysis when reused for a different product without updating the tolerance and packaging details.

## 8. Assuming consistent output across repeated runs

Running the same prompt twice can produce meaningfully different phrasing or emphasis; workflows that require consistency need a defined template structure, not reliance on the model producing identical results each time.

## 9. Not separating fact-gathering from recommendation

Asking the AI to "investigate and tell me what to do" in one step makes it harder to review the underlying facts independently of the AI's suggested action.

## 10. Skipping the instruction to cite or point to source data

Without asking the AI to reference which part of the supplied data supports each statement, reviewers have to reconstruct the traceability themselves — or skip that check under time pressure.

## The Common Thread

Nearly all of these mistakes come down to the same root issue: giving the AI more interpretive latitude than the task actually calls for. Precise prompting narrows that latitude to the room. The tighter the prompt, the easier the output is to verify.

## Related

- [AI for Temperature Excursion Investigation](/pharma-logistics-ai-playbook/workflows/temperature-excursion-investigation)
- [AI for Deviation and CAPA Documentation](/pharma-logistics-ai-playbook/workflows/deviation-capa-documentation)
- [AI Governance: Validation and Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight)
