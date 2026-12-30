# PRD and Strategy

## Problem
In the assignment scenario, 68% of beta customers stop using the copilot by Week 3. I focus on one cause: users don't know when to check the AI.

## Target segment
SMB Finance and Ops Managers who review vendor invoices.

**Job-to-Be-Done:** When a vendor invoice arrives, I want to see what is safe to pay, what doesn't match and why, so I can approve it without recalculating everything.

**Evidence limit:** My interviewees were technical professionals, not finance managers. Their need to verify AI output is a signal to test, not proof.

## Sprint scope (1 AI Engineer, 1 Full-Stack Engineer, 4 weeks)
1. **Invoice match with evidence:** compares invoice, purchase order, delivery note and payment record, and shows the source of each figure.
2. **Approval gate:** shows "Do not pay yet" before any amount when approval, a bank change or missing data needs review.
3. **Correct or approve with audit log:** records who changed what, and why.

Plan: Week 1 document upload and extraction, Week 2 matching and evidence, Week 3 approval gate, Week 4 audit log and testing.

## Anti-roadmap
| Cut feature | Reason |
|---|---|
| Automatic payments | Risk: a wrong payment may not be recoverable |
| Accounting software integrations | Effort: too much for this sprint |
| Automatic emails to vendors | Risk: a wrong claim could reach the vendor |
| Spending dashboard | User evidence: no interviewee asked for one |

## AI failure matrix
| Situation | UX pattern | Exact microcopy | Fallback | Feedback signal |
|---|---|---|---|---|
| Unreadable scan | Highlight missing fields | "I couldn't read the unit price. Enter or confirm it before continuing." | Manual entry | Field corrected |
| Sources conflict | Both sources side by side | "PO price is $22. Invoice price is $24. Do not pay until confirmed." | Hold and ask the vendor | Price chosen |
| User overrides the AI | Override panel | "What should change, and why?" | Manager's decision is logged; approval rules still apply | Reason and edited amount |
| Payment above $1,000 | Approval screen with account check | "Approve $2,201.27 to account ending 4471? A sent payment may not be reversible." | Keep on hold | Approved or rejected |

| Response slower than 8 seconds | Progress message with manual option | "Still checking. You can wait or review manually." | Keep on hold, manual review | Wait time, abandoned or switched |
| Missing data | Highlight the missing document | "The delivery note is missing. Add it before approving." | Hold payment | Which document was missing |
