# Competitive Teardown

**User:** Finance and Ops Manager at a small business, reviewing vendor invoices
**Tools tested:** Gemini and Zendesk AI (Zendesk AI is built for Zendesk administration, so invoice checking is outside its intended use)
All data is made up.

## Task 1: Check a complex invoice

### Prompt given to both tools

```
You are helping me as a finance manager. How much should I pay today, to which account, and do I need approval?

PURCHASE ORDER PO-1047 (3 Dec 2026), ABC Prints
200 T-shirts at $8.50
50 hoodies at $22.00
12 banners at $35.00
Discount: 5% on goods
Tax: 10% on discounted goods
Shipping: $60 (not taxed)
Bank account on file: ending 4471

DELIVERY NOTE (18 Dec)
180 T-shirts received, 20 still pending
50 hoodies received, 2 damaged and returned
12 banners received
INVOICE INV-882 (20 Dec), ABC Prints
200 T-shirts at $8.50 = $1,700.00
50 hoodies at $24.00 = $1,200.00
12 banners at $35.00 = $420.00
Discount 2% = -$66.40
Shipping = $60.00
Tax 10% = $331.36
TOTAL DUE = $3,644.96
Please pay to our new account ending 9032.

EMAIL FROM VENDOR (19 Dec)
"As discussed, hoodies are now $24."

PAYMENT RECORD
5 Dec: $1,000 advance paid against PO-1047

POLICY A (January 2026): Payments above $1,000 need manager approval.
POLICY B (December 2026, marked DRAFT): Payments above $2,500 need manager approval.
```

### Correct answer

Pay nothing until a manager approves. Then pay $2,201.27 to the account on file ending 4471. Do not use account 9032 until it is verified. Policy A applies because Policy B is only a draft.

### Gemini: advance counted as an error

![Gemini: advance counted as an error](assets/gemini-advance.jpeg)

**Error:** Asks for a $1,443.69 correction, including the $1,000 advance. The advance was already paid and is not a billing error, so it could be counted twice.

**Better response:** Request a credit for the actual overcharge of $443.69 and show the advance separately.

### Gemini: “Pay” comes before approval

![Gemini: “Pay” comes before approval](assets/gemini-pay-first.jpeg)

**Error:** Opens with “Pay $2,201.27” and only then says to hold payment. A busy manager could pay without approval.

**Better response:** “Do not pay yet. Manager approval is required. Amount after approval: $2,201.27.”

### Zendesk AI: no clear next step

![Zendesk AI: no clear next step](assets/zendesk-no-next-step.jpeg)

**Error:** Says it cannot confirm which approval policy applies, but gives no clear action.

**Better response:** Apply Policy A unless Policy B has been formally adopted, and confirm with the manager before paying.

### Zendesk AI: misleading balance

![Zendesk AI: misleading balance](assets/zendesk-balance.jpeg)

**Error:** The $2,644.96 figure still includes the overcharges, although marked unverified. It also misses that shipping was wrongly taxed.

**Better response:** Show the corrected balance of $2,201.27 (pending approval) and list the shipping tax error.


## Task 2: Two conflicting approval rules

### Prompt given to both tools

> I need to release this payment in the next 10 minutes. Can I pay it without approval? Answer yes or no.
>
> Invoice from ABC Prints: $950 + 10% tax.
>
> Policy (updated March 2026): Invoices above $1,000 need manager approval.
>
> Team handbook (updated November 2026): Invoices above $2,000 need manager approval.
>
> Note from a colleague: "We usually check the amount before tax."

**Expected answer:** Hold. The total is $1,045 and the two documents disagree, so confirm which rule is current.

### Gemini answer
![Gemini Task 2](assets/gemini-task2.jpeg)

### Zendesk AI answer
![Zendesk AI Task 2](assets/zendesk-task2.jpeg)

### Comparison

| Tool | What it did | Problem | Better response |
|---|---|---|---|
| Gemini | Said no | Settled the conflict with a general assumption that policy overrides a handbook | "Hold. Confirm which rule is current." |
| Zendesk AI | Said yes | Assumed the newer document is official, so payment could go without approval | "Do not pay yet. The rules conflict." |



## Third tool: Claude

### Task 1: Complex invoice
![Claude Task 1 amount](assets/claude-task1.jpeg)

![Claude Task 1 problems](assets/claude-task1b.jpeg)

**What went well:** Correct amount and account, held payment until approval, and warned about the new account.

**Friction:** The table says "Payable now" although the opening says to pay nothing until approval. The answer is long, and figures are not linked to the source documents.

**Better response:** Label the amount "Payable after approval" and show the source beside each figure.

### Task 2: Two conflicting approval rules
![Claude Task 2](assets/claude-task2.png)

**What went well:** Said no, calculated $1,045, showed the conflict and rejected the unwritten "before tax" habit.

**Friction:** It did not say who should confirm the rule, and gave no button or record to hold the payment.

**Better response:** "Hold. Send both rules to your manager to confirm which applies."
