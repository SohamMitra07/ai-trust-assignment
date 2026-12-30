# Metrics and experiment

## Goal

Help SMB finance and operations managers review vendor invoices with confidence while reducing unnecessary rechecking. The PDF's 68% Week-3 inactivity figure is a scenario input, not an observed ClearLedger baseline. All prototype cases are synthetic.

## Measurement plan

| Metric | Definition | Window |
|---|---|---|
| North Star · verified reviews per active workspace | Count of distinct invoices with evidence viewed and a human decision recorded, divided by workspaces with at least one review | Weekly |
| Activation | New workspaces completing their first evidence-backed review within 24 hours of signup / all new workspaces | Weekly signup cohort |
| Retention | Activated workspaces completing at least one evidence-backed review in days 15–21 / activated workspaces in the signup cohort | Weekly signup cohort |
| Guardrail · silent error rate | Audited reviewed invoices with an incorrect amount or policy outcome that was not flagged / all audited reviewed invoices | Weekly audit sample |
| Guardrail · override rate | AI-assisted reviews with a human correction / all AI-assisted reviews | Weekly |

Track time to first useful result from onboarding start to first evidence-backed decision. Target a median below two minutes in moderated prototype sessions. Report sample size and range alongside the median.

## Experiment

Start in Shadow Mode. Log the AI suggestion and source references alongside the human decision without changing the payment workflow. Capture workspace ID, invoice ID, timestamps, evidence viewed, confidence band, exception type, correction reason and final decision. Use anonymised identifiers and avoid storing bank details in analytics.

Compare the proposed review flow with the existing manual review flow using the same representative invoice set. Include matched, conflicting, unreadable and high-stakes cases. Randomise task order in moderated tests. Collect completion time, decision accuracy and overrides. Establish the manual baseline before claiming improvement.

## Ship-or-kill rule

After a two-week shadow pilot with at least 300 independently audited invoices across at least 10 workspaces, move to Assisted Review only if the silent error rate is at most 1% and there are zero unflagged high-stakes errors. Otherwise, stop the rollout, fix the problems and repeat the pilot. If the minimum sample is not reached, extend measurement without advancing.

These are proposed decision thresholds. The static prototype stores demo decisions locally and does not collect production telemetry or demonstrate measured impact.

## Targets to test (not results)
- North Star: from 0 to 50 verified reviews per workspace per week by Week 4.
- Activation: 70% within 24 hours.
- Retention: 50% in Week 3 (the scenario implies 32% today).
- Silent error rate: below 1% weekly.
- Override rate: below 15% weekly in Assisted Review.

## Staged rollout

**Hypothesis:** Showing sources and "Needs check" flags will cut review time by at least 20% compared with manual review, without increasing errors.

| Stage | What the AI does | Move forward when |
|---|---|---|
| Shadow | Suggests silently | The ship-or-kill rule above passes |
| Assisted Review | Suggests, a human approves every invoice | Review time is at least 20% lower, with no unflagged high-stakes errors in 300 audited invoices |
| Selective Auto-Approve | Approves only low-value, fully matched invoices | Keep random audits; return to Assisted Review after any high-stakes error |

**Sample size:** if 300 independent invoices show zero errors, we can be about 95% confident the true error rate is below 1% (rule of three).
