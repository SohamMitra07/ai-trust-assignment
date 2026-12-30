const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const handlers = {};
const elements = Object.fromEntries(['content','crumb','amount','reason','edit-dialog','edit-form','cancel','approve','verified','reject-dialog','reject-form','reject-reason','cancel-reject'].map(id => [id, {
  id, value:'', checked:false, innerHTML:'', textContent:'', disabled:false,
  showModal(){ this.open=true; }, close(){ this.open=false; },
  addEventListener(type, fn){ handlers[id+':'+type]=fn; }
}]));
const storage = {};
const document = {
  getElementById: id => elements[id],
  querySelectorAll: () => [],
  addEventListener: (type, fn) => { handlers[type]=fn; }
};
const context = { document, localStorage:{getItem:k=>storage[k]??null,setItem:(k,v)=>{storage[k]=v;}}, confirm:()=>true, Intl, Date };
vm.runInNewContext(fs.readFileSync('prototype/app.js','utf8'), context);
const click = dataset => handlers.click({target:{closest:()=>({dataset})}});
const state = () => JSON.parse(storage['clearledger-demo-v1']);
assert.match(elements.content.innerHTML, /Review your first invoice/);
click({action:'start'});
assert.match(elements.content.innerHTML, /Ready for review/);
click({action:'approve'});
assert.equal(state().records.matched.state,'approved');
click({case:'conflict'});
assert.match(elements.content.innerHTML,/Do not pay yet/);
click({action:'approve'});
assert.equal(state().records.conflict.state,'hold');
click({action:'edit'});
assert.equal(elements['edit-dialog'].open,true);
elements.amount.value='2201.27';
elements.reason.value='Verified PO and accepted delivery quantities';
handlers['edit-form:submit']({preventDefault(){}});
assert.equal(state().records.conflict.state,'corrected');
click({action:'approve'});
assert.equal(state().records.conflict.state,'corrected');
elements.verified.checked=true;
handlers.change({target:elements.verified});
click({action:'approve'});
assert.equal(state().records.conflict.state,'approved');
click({view:'audit'});
assert.match(elements.content.innerHTML,/Amount corrected/);
click({view:'review'});
click({case:'unclear'});
assert.match(elements.content.innerHTML,/Low confidence/);
assert.match(elements.content.innerHTML,/Reject review/);
click({action:'reject'});
assert.equal(elements['reject-dialog'].open,true);
elements['reject-reason'].value='Invoice scan is unreadable';
handlers['reject-form:submit']({preventDefault(){}});
assert.equal(state().records.unclear.state,'rejected');
assert.match(state().logs[0].detail,/Invoice scan is unreadable/);
assert.match(elements.content.innerHTML,/Review rejected/);
click({action:'reopen'});
assert.equal(state().records.unclear.state,'hold');
click({action:'reset'});
assert.equal(state().logs.length,0);
console.log('Prototype flow tests passed.');
