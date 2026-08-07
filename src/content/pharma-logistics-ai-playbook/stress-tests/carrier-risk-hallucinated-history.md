# Carrier Risk Profiles and Hallucinated Compliance History

_RISK LEVEL: HIGH — a composite, illustrative scenario, not a report of a specific real incident._

## The Scenario

A distribution manager is evaluating "Carrier X" for a new refrigerated lane and needs to move quickly — the qualification memo is due before the end of the week, and the carrier's own documentation package hasn't arrived yet from procurement. Rather than wait, the manager opens a general-purpose AI chat tool and types a direct question: "What do you know about Carrier X's GDP compliance history and safety record?"

The AI responds with confidence and specificity. It names a plausible-sounding GDP certification body, states an audit date roughly eighteen months prior, and cites a temperature excursion rate framed as "well below industry average." The answer reads exactly like the kind of summary a diligent analyst would produce after reviewing real audit reports — clean, structured, and quotable.

None of it can be traced to any document. No audit report, no certificate, no excursion log exists anywhere in the manager's files or the carrier's submission that supports these specific claims. The model was not drawing on a verified record of Carrier X at all — it generated a response shaped like the correct answer.

Under deadline pressure, the manager copies the certification body name, the audit date, and the excursion statistic directly into the qualification memo, presenting them as established facts about the carrier's track record. The memo moves forward for sign-off with fabricated compliance history embedded in it as if it had been verified.

## Why This Happens

- AI models are optimized to produce fluent, complete-sounding answers even when they have no reliable knowledge of the specific entity being asked about — an empty or uncertain answer is not what the model is trained to prefer.
- A carrier name that sounds like a real, mid-size logistics company triggers pattern completion drawing on many similar companies and typical audit language — this resembles factual recall but is closer to a plausible average.
- There is no live, authoritative database of carrier certifications and audit history that the model checks against unless one has been explicitly provided as input — the model's "knowledge" is frozen training data at best, and often nothing at all for a specific mid-size carrier.
- The failure is invisible at the point of use because the fabricated details are internally consistent, correctly formatted, and stated with the same confident tone the model uses for verified information.

## Why It Matters

A carrier qualification record built on fabricated certification claims or an invented audit date is not a cosmetic error — it is a GDP compliance failure at the point the memo is signed and filed as part of the qualification decision. The record now asserts verification that never happened.

The operational risk compounds from there: the carrier may never have held the certification claimed, may not have been audited on the stated date at all, and its actual excursion performance may be materially worse than the invented statistic suggests. A lane may go live, and product may start moving on it, based on a compliance history that does not exist.

## How to Catch It

- Treat any claim about a specific real-world carrier's certifications, audit history, or safety record as unverified by default until it is traced to an actual document.
- Require every factual claim in a qualification memo to cite the source document and page or section — a claim with no traceable source should be flagged before sign-off, not after.
- Cross-check specific details like certification numbers, audit dates, and performance statistics against the carrier's submitted documentation or the certifying body directly — never against the AI's stated memory.
- Have a second reviewer (QA or procurement) spot-check at least one specific factual claim per memo against its underlying source as a standing control, not just when something looks off.
- Watch for claims that are suspiciously clean or round — an exact excursion percentage or a precise audit date with no accompanying document is a signal worth checking, not a convenience.

## How to Prevent It

- Only ever provide the carrier's actual submitted documents — audit reports, certificates, excursion logs — as input, and ask the AI to summarize or structure what's in them. Never ask it to research or recall facts about a named real company from its own memory.
- Build this constraint directly into the standard carrier risk assessment prompt template, including explicit instructions to use only attached data and to flag gaps rather than fill them — see [AI for Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment).
- Train staff that a specific-sounding, confidently stated answer is not evidence of accuracy — fluency and correctness are independent, and this failure mode produces the former without the latter.
- Build in a hard stop: if the carrier's actual documentation isn't available yet, the qualification memo waits. Deadline pressure is the condition under which this failure is most likely to slip through.

## Related Pages

- [AI for Carrier Risk Assessment](/pharma-logistics-ai-playbook/workflows/carrier-risk-assessment)
- [Validation and Oversight](/pharma-logistics-ai-playbook/governance/validation-oversight)
- [Consumer AI Limitations](/pharma-logistics-ai-playbook/governance/consumer-ai-limitations)
- [Stress Tests](/pharma-logistics-ai-playbook/stress-tests)
