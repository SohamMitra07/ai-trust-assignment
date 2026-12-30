const cases = {
  matched: {
    title: 'Matched invoice', id: 'INV-1041', vendor: 'Northstar Supplies',
    amount: 800, state: 'ready', headline: 'Ready for review',
    detail: 'Invoice and purchase order agree. All required documents are present.',
    sources: [['Purchase order', 'PO-1041 · 40 units × $20', '$800.00'], ['Delivery note', '40 units received', '40 / 40'], ['Invoice', 'INV-1041 · 40 units × $20', '$800.00']],
    confidence: 'High confidence'
  },
  conflict: {
    title: 'Conflicting sources', id: 'INV-882', vendor: 'ABC Prints',
    amount: 2201.27, state: 'hold', headline: 'Do not pay yet',
    detail: 'The invoice differs from the PO and delivery record. The vendor also requested a bank change. Verify the account and obtain manager approval.',
    sources: [['Purchase order', '200 shirts at $8.50, 50 hoodies at $22, 12 banners at $35 · 5% discount', '$3,220.00'], ['Invoice', 'Hoodies billed at $24 · new account 9032', '$3,644.96'], ['Delivery note', '180 shirts, 48 accepted hoodies, 12 banners', 'Partial'], ['Payment record', 'Advance already paid', '$1,000.00'], ['Policy & bank record', 'Policy A active · account on file 4471 · manager approval above $1,000', 'Approval'], ['Reconciliation', 'Accepted goods $3,006 − 5% + 10% tax + $60 untaxed shipping − $1,000 advance', '$2,201.27']],
    confidence: 'Conflicting evidence'
  },
  unclear: {
    title: 'Unclear scan', id: 'INV-1050', vendor: 'Harbor Office',
    amount: null, state: 'hold', headline: 'Do not pay yet',
    detail: 'The scanned unit price is unreadable. Confirm the price against the original document before continuing.',
    sources: [['Purchase order', 'PO-1050 · 20 units at $20', '$400.00'], ['Delivery note', '20 units received', '20 / 20'], ['Invoice scan', 'Unit price unreadable', 'Unknown']],
    confidence: 'Low confidence'
  }
};
const storageKey = 'clearledger-demo-v1';
const fresh = () => ({ active: 'matched', view: 'guide', started: null, records: Object.fromEntries(Object.entries(cases).map(([k,c]) => [k,{amount:c.amount,state:c.state}])), logs: [] });
let state = fresh();
try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (saved && saved.records && Object.keys(cases).every(k => saved.records[k]) && Array.isArray(saved.logs)) state = {...saved, view:'review', active:'matched'};
} catch (_) {}
const save = () => { try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch (_) {} };
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd = value => value == null ? 'Pending' : new Intl.NumberFormat('en-US',{style:'currency',currency:'USD'}).format(value);
const log = (action, detail) => {
  state.logs.unshift({time:new Date().toISOString(), invoice:cases[state.active].id, action, detail});
  save();
};
const start = () => { if (!state.started) { state.started = new Date().toISOString(); save(); } };
const content = document.getElementById('content');
function render() {
  document.querySelectorAll('[data-view]').forEach(b => b.classList.toggle('active',b.dataset.view === state.view));
  document.getElementById('crumb').textContent = {review:'Invoice review',audit:'Audit log',guide:'Quick start'}[state.view];
  if (state.view === 'guide') {
    content.innerHTML = `<div class="eyebrow">Day 1 · Quick start</div><h1>Review your first invoice</h1>
      <p class="muted">ClearLedger is a simulated finance review workspace for SMB operations teams.</p>
      <div class="card"><h2>Get started in three steps</h2><ol class="guide-list">
      <li>Open the matched invoice and inspect the source evidence.</li>
      <li>Approve the matched case, then explore a conflicting invoice or an unreadable scan.</li>
      <li>Correct a flagged amount with a reason and inspect the audit log.</li></ol>
      <div class="actions"><button class="primary" data-action="start">Start invoice review</button></div></div>
      <p class="notice">All data and AI confidence labels are simulated. No payments are sent.</p>`;
    return;
  }
  if (state.view === 'audit') {
    content.innerHTML = `<div class="eyebrow">Review history</div><h1>Audit log</h1>
      <p class="muted">Decisions and corrections recorded in this browser.</p>
      <div class="card">${state.logs.length ? state.logs.map(l => `<div class="log-item"><b>${escapeHtml(l.action)} · ${escapeHtml(l.invoice)}</b><small>${escapeHtml(new Date(l.time).toLocaleString())}</small><p>${escapeHtml(l.detail)}</p></div>`).join('') : '<p class="muted">No decisions yet. Review an invoice to create an entry.</p>'}</div>
      <div class="actions"><button data-view="review">Back to review</button><button data-action="reset">Reset demo</button></div>`;
    return;
  }
  const c = cases[state.active], r = state.records[state.active];
  const approved = r.state === 'approved', corrected = r.state === 'corrected', rejected = r.state === 'rejected';
  const held = r.state === 'hold';
  const headline = rejected ? 'Review rejected' : approved ? 'Review approved' : corrected ? 'Correction saved · review required' : c.headline;
  const detail = rejected ? 'The rejection and its reason are recorded in the audit log. No payment has been sent.' : approved ? 'The decision is recorded in the audit log. No payment has been sent.' :
    corrected ? 'The verified amount is recorded. Confirm any remaining review requirements before approval.' : c.detail;
  const manager = state.active === 'conflict';
  content.innerHTML = `<div class="intro"><div class="eyebrow">Finance workspace · Demo</div><h1>Invoice review</h1>
    <p class="muted">Check the evidence, resolve exceptions and record a decision.</p>
    <div class="steps"><span class="step">1 · Inspect</span><span class="step">2 · Resolve</span><span class="step">3 · Approve</span></div></div>
    <div class="eyebrow">Choose a sample case</div><div class="tabs">${Object.entries(cases).map(([k,v]) => `<button class="${k===state.active?'selected':''}" aria-pressed="${k===state.active}" data-case="${k}">${v.title}</button>`).join('')}</div>
    <div class="rowhead"><div><h2>${c.id}</h2><p class="muted">${c.vendor}</p></div><span class="tag">${c.confidence}</span></div>
    <div role="status" class="banner ${rejected?'rejected':approved?'good':held?'':'info'}"><span class="symbol">${rejected?'×':approved?'✓':held?'!':'ⓘ'}</span><div><strong>${headline}</strong><p>${detail}</p></div></div>
    <div class="grid"><section class="card"><div class="rowhead"><h2>Source evidence</h2><span class="tag">Sample</span></div>
      ${c.sources.map(([name,desc,value],i) => `<div class="source" id="source-${i}"><div><b>[${i+1}] ${name}</b><small>${desc}</small></div><b>${value}</b></div>`).join('')}</section>
    <section class="card"><div class="eyebrow">Review amount</div><div class="money">${usd(r.amount)}</div>
      <p class="muted">${held ? 'On hold until the exception is resolved.' : approved || rejected ? 'Decision recorded.' : 'Amount for reviewer confirmation.'}</p>
      <p class="references">Evidence ${c.sources.map(([name],i) => `<a href="#source-${i}" title="${name}">[${i+1}]</a>`).join(' ')}</p>
      ${!approved && !rejected ? `${held ? '<div class="actions"><button class="primary" data-action="edit">Correct amount</button></div>' :
      `${manager ? '<label class="check"><input id="verified" type="checkbox">I verified the bank account and obtained manager approval.</label>' : ''}
      <div class="actions"><button class="primary" id="approve" data-action="approve" ${manager?'disabled':''}>Approve review</button><button data-action="edit">Correct</button></div>`}
      ${'<div class="actions"><button class="danger-outline" data-action="reject">Reject review</button></div>'}` : `<div class="actions"><button data-view="audit">View audit log</button>${rejected?'<button data-action="reopen">Reopen review</button>':''}</div>`}
      <p class="notice">Demo only. Approval does not transfer funds.</p></section></div>
    <div class="actions"><button data-view="guide">Quick start</button><button data-view="audit">View audit log</button><button data-action="reset">Reset demo</button></div>`;
}
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.view) { state.view = b.dataset.view; render(); return; }
  if (b.dataset.case) {
    start(); state.active = b.dataset.case; state.view = 'review';
    log('Case opened','Source evidence opened for review.'); render(); return;
  }
  const action = b.dataset.action;
  if (action === 'start') { start(); state.view='review'; log('Onboarding started','First sample invoice opened.'); render(); }
  if (action === 'edit') {
    start(); document.getElementById('amount').value = state.records[state.active].amount ?? '';
    document.getElementById('reason').value = ''; document.getElementById('edit-dialog').showModal();
  }
  if (action === 'approve') {
    const r = state.records[state.active];
    if (!['ready','corrected'].includes(r.state) || (state.active === 'conflict' && !document.getElementById('verified')?.checked)) return;
    start(); r.state='approved'; log('Review approved',`Amount ${usd(r.amount)}. No payment sent.`); render();
  }
  if (action === 'reject' && ['ready','hold','corrected'].includes(state.records[state.active].state)) {
    start(); document.getElementById('reject-reason').value = '';
    document.getElementById('reject-dialog').showModal();
  }
  if (action === 'reopen' && state.records[state.active].state === 'rejected') {
    state.records[state.active] = {amount:cases[state.active].amount,state:cases[state.active].state};
    log('Review reopened','Sample invoice returned to its initial state.'); render();
  }
  if (action === 'reset' && confirm('Clear this browser’s demo decisions and start again?')) {
    state=fresh(); save(); render();
  }
});
document.addEventListener('change', e => {
  if (e.target.id === 'verified') document.getElementById('approve').disabled = !e.target.checked;
});
document.getElementById('cancel').addEventListener('click', () => document.getElementById('edit-dialog').close());
document.getElementById('cancel-reject').addEventListener('click', () => document.getElementById('reject-dialog').close());
document.getElementById('reject-form').addEventListener('submit', e => {
  e.preventDefault();
  const reason = document.getElementById('reject-reason').value.trim();
  if (reason.length < 5 || !['ready','hold','corrected'].includes(state.records[state.active].state)) return;
  state.records[state.active].state = 'rejected';
  log('Review rejected',`Reason: ${reason}. No payment sent.`);
  document.getElementById('reject-dialog').close(); render();
});
document.getElementById('edit-form').addEventListener('submit', e => {
  e.preventDefault();
  const amount = Number(document.getElementById('amount').value);
  const reason = document.getElementById('reason').value.trim();
  if (!Number.isFinite(amount) || amount <= 0 || reason.length < 5) return;
  const r = state.records[state.active], old = r.amount;
  r.amount = amount; r.state = 'corrected';
  log('Amount corrected',`${usd(old)} → ${usd(amount)}. Reason: ${reason}`);
  document.getElementById('edit-dialog').close(); render();
});
render();
