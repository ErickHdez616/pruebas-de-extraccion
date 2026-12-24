'use strict';
const $ = id => document.getElementById(id);
const make = (tag, text, cls='') => {
  const n=document.createElement(tag);
  n.textContent=text;
  if(cls)n.className=cls;
  return n;
};
const fmt = (field,v) => {
  if(v===null)return 'Blank';
  if(field==='totalCents')return 'MXN '+(v/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  return String(v);
};
const percentage = x => (x*100).toFixed(1)+'%';
const ok = c => ['hit','safe_null'].includes(c.result);
const names = {units:'Quantity',totalCents:'Total',delivery:'Delivery'};
let hard=true;
const current=()=>hard?RESULTS.challenge:RESULTS;
function card(title,report){
  const s=report.summary;
  const box=make('section','','card');
  const head=make('div',title,'scoreHead');
  head.append(make('span',report.pass?'Eligible for review':'Blocked',report.pass?'good':'bad'));
  const summary=make('div','','summary');
  summary.append(make('b',percentage(s.accuracy)),make('span','field accuracy · '+s.exactOrders+'/'+s.orders+' complete orders'));
  const track=make('div','','bar'), key=make('div','','key');
  for(const [label,n] of [['supported',s.hits],['correct blanks',s.trueNulls],['errors',s.decisions-s.trueNulls-s.hits]]){
    const bar=make('i','');bar.style.width=(n/s.decisions*100)+'%';
    track.append(bar);key.append(make('span',n+' '+label));
  }
  box.append(head,summary,track,key);
  return box;
}
function inspect(id){
  const pair=[current().baseline,current().assistant].map(r=>r.rows.find(x=>x.id===id));
  const [base,ai]=pair;
  $('quote').textContent=base.text;
  $('sample').textContent=id+'  /  Source note';
  $('cells').replaceChildren();
  let changes=0;
  for(const [i,cell] of base.cells.entries()) {
    const tr=make('tr','');
    const name=make('th',names[cell.field]);
    name.scope='row';
    const gold=make('td',fmt(cell.field,cell.expected));
    gold.dataset.label='Reference';
    tr.append(name,gold);
    for(const [n,row] of pair.entries()) {
      const c=row.cells[i], td=make('td','');
      td.dataset.label=n?'AI pass':'First match';
      const label=make('span',(ok(c)?'✓ ':'× ')+fmt(c.field,c.actual?.value??null),ok(c)?'good':'bad');
      td.append(label);
      if(c.actual)td.append(make('small','“'+c.actual.quote+'”'));
      tr.append(td);
    }
    if(!ok(cell)&&ok(ai.cells[i]))changes++;
    $('cells').append(tr);
  }
  $('readout').textContent=changes ? changes + (changes===1?' field differs':' fields differ')+
    ' in favor of the AI pass. A matching number can still have the wrong meaning.' :
    'Check each quote in context. A blank can be the right answer when evidence is missing.';
  for(const b of $('docList').children)b.setAttribute('aria-pressed',String(b.textContent===id));
}
function filterRows(){
  const choice=$('records').value;
  const rows=current().baseline.rows.filter((row,i)=>{
    if(choice==='all')return true;
    if(choice==='null')return row.cells.some(x=>x.expected===null);
    if(choice==='money')return row.cells.some(x=>x.field==='totalCents'&&!ok(x));
    return row.cells.some((x,j)=>x.result!==current().assistant.rows[i].cells[j].result);
  });
  $('counter').textContent=rows.length+' found';
  $('docList').replaceChildren();
  for(const row of rows) {
    const b=make('button',row.id);b.onclick=()=>inspect(row.id);
    $('docList').append(b);
  }
  if(rows.length)inspect(rows[0].id);
}
function renderSet(isHard) {
  hard=isHard;
  $('mainSet').setAttribute('aria-pressed',String(!hard));
  $('hardSet').setAttribute('aria-pressed',String(hard));
  $('scores').replaceChildren(card('First matching token',current().baseline),card('Blind AI extraction',current().assistant));
  const stress=hard?RESULTS.stressRuns.challenge:RESULTS.stressRuns.original;
  const count=x=>x.stopped+' / '+x.tested;
  $('unsafe').textContent=count(stress.critical);
  $('missing').textContent=count(stress.omission);
  filterRows();
}
$('hardSet').onclick=()=>renderSet(true);
$('mainSet').onclick=()=>renderSet(false);
$('records').onchange=filterRows;
renderSet(true);
