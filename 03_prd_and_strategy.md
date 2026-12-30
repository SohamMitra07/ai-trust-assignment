# PRD and Strategy

## Problem
In the assignment scenario, 68% of beta customers stop using the copilot by Week 3. I focus on one cause: users don't know when to check the AI, so they recheck everything.

## Target segment
Customer Support Team Leads in mid-sized B2B companies who approve refunds and escalations.

**Job-to-Be-Done:** When a refund or escalation ticket reaches me, I want to see what the AI recommends and why, so I can decide quickly without rechecking everything.

**Evidence limit:** My interviewees were technical professionals, not support leads. Their need to verify AI output is a signal to test with this segment, not proof.

## Sprint scope (1 AI Engineer, 1 Full-Stack Engineer, 4 weeks)
1. **Evidence card:** recommendation with the policy line and ticket details it used. Setup is one policy upload.
2. **Review routing:** flags missing information, conflicting sources and irreversible actions.
3. **Approve or override with audit log:** records who decided, what changed and why.

Plan: Week 1 policy upload and retrieval, Week 2 evidence card, Week 3 review routing, Week 4 override, log and testing.

## Anti-roadmap
| Cut feature | Reason |
|---|---|
| Automatic refunds | Risk: a confident mistake moves real money |
| AI replies sent straight to customers | Risk: errors reach customers before review |
| Many helpdesk integrations | Effort: too much for 2 engineers in 4 weeks |
| Analytics dashboard | User evidence: nobody I interviewed asked for one |

## AI failure matrix
| Situation | UX pattern | Exact microcopy | Fallback | Feedback signal |
|---|---|---|---|---|
| Low confidence or unclear input | Warning with missing fields highlighted | "I couldn't read the order date. Please check it before deciding." | Manual entry, no recommendation until filled | Field corrected |
| Sources conflict | Both sources side by side | "Two policies disagree: 14 days or 30 days. Choose which applies." | Send to policy owner | Source chosen |
| User overrides the AI | Override panel with reason choices | "Got it. Why is this suggestion wrong?" | The lead's decision is final | Reason and new action |
| Refund (can't be undone) | Confirmation screen with evidence | "Refund ₹[amount] to [customer]? This can't be undone." | Save as pending | Approved, edited or cancelled |
