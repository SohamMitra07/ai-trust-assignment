# ClearLedger · AI invoice review

Product Intern take-home assignment for the Week-3 AI Trust Cliff scenario. ClearLedger is a clickable, simulated invoice-review workspace for SMB finance and operations managers.

## Deliverables

- [01 · User research](01_user_research.md)
- [02 · Competitive teardown](02_competitive_teardown.md)
- [03 · PRD and strategy](03_prd_and_strategy.md)
- [Part D · Clickable prototype]([prototype/index.html](https://ai-trust-assignment.vercel.app/prototype/))
- [05 · Metrics and experiment](05_metrics_and_experiment.md)

## Run the prototype

Open `prototype/index.html` in a browser, or serve the folder with any static web server. For example, from the repository root run `python -m http.server 8000 --directory prototype` and open `http://localhost:8000`.

Start with Quick start, inspect the matched invoice, then select Conflicting sources or Unclear scan. Correct an amount with a reason, complete the approval check where required, and inspect Audit log. Reset demo clears local decisions.

## Live demo

Deployment pending. Publish the `prototype` folder using a static host and add the public URL here before submitting.

## Evidence and limitations

The assignment scenario and prototype invoice data are simulated. Confidence labels are illustrative. Decisions are stored in browser local storage and no payments are sent. The research participants in Part A are technical professionals, so their findings need validation with finance and operations managers. Part B Task 2 remains to be completed with actual tool results.
