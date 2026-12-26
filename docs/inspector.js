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
let source='',active=null;
function locate(text,button){
  const quote=$('quote'),index=source.indexOf(text);
  if(active)active.setAttribute('aria-pressed','false');
  active=button;
  if(!button || !text || index<0){
    quote.textContent=source;
    $('clear').hidden=true;
    return;
  }
  quote.replaceChildren(source.slice(0,index),make('mark',text),source.slice(index+text.length));
  $('clear').hidden=false;
  button.setAttribute('aria-pressed','true');
}
$('clear').onclick=()=>{
  const last=active;
  locate('',null);
  last?.focus();
};
document.querySelector('.return').onclick=()=>{
  const pressed=$('docList').querySelector('[aria-pressed="true"]');
  if(pressed){pressed.focus();pressed.scrollIntoView({block:'center'});}
};
const current=()=>hard?RESULTS.challenge:RESULTS;
function card(title,report){
  const s=report.summary;
  const box=make('section','','card');
  const head=make('div',title,'scoreHead');
  head.append(make('span',report.pass?'Ready for review':'Blocked',report.pass?'good':'bad'));
  const summary=make('div','','summary');
  summary.append(make('b',percentage(s.accuracy)),make('span','correct · '+s.exactOrders+'/'+s.orders+' complete orders'));
  const track=make('div','','bar'), key=make('div','','key');
  for(const [label,n] of [['supported',s.hits],['correct blanks',s.trueNulls],['errors',s.decisions-s.trueNulls-s.hits]]){
    const bar=make('i','');bar.style.width=(n/s.decisions*100)+'%';
    track.append(bar);key.append(make('span',n+' '+label));
  }
  track.style.setProperty('--count',String(s.decisions));
  box.append(head,summary,track,key);
  return box;
}
function inspect(id){
  const pair=[current().baseline,current().assistant].map(r=>r.rows.find(x=>x.id===id));
  const [base,ai]=pair;
  source=base.text;locate('',null);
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
      if(c.actual){
        const link=make('button','“'+c.actual.quote+'”','cite');
        link.type='button';
        link.setAttribute('aria-label','Find '+names[cell.field].toLowerCase()+' in note: '+c.actual.quote);
        link.setAttribute('aria-pressed','false');
        link.onclick=()=>{
          active===link?locate('',null):locate(c.actual.quote,link);
          if($('quote').getBoundingClientRect().top<0)$('quote').scrollIntoView({block:'center'});
        };
        td.append(link);
      }
      tr.append(td);
    }
    if(!ok(cell)&&ok(ai.cells[i]))changes++;
    $('cells').append(tr);
  }
  $('readout').textContent=changes ? changes + (changes===1?' field differs':' fields differ')+
    ' in favor of the AI reading. A deposit and a final total can both appear in the same note.' :
    'A blank keeps the field open when the note leaves the value uncertain.';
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
    const b=make('button',row.id);b.onclick=()=>{
      inspect(row.id);
      if(matchMedia('(max-width:760px)').matches){
        $('sample').focus({preventScroll:true});
        $('sample').scrollIntoView({block:'start'});
      }
    };
    $('docList').append(b);
  }
  document.querySelector('article').hidden=!rows.length;
  if(rows.length)inspect(rows[0].id);
  else $('docList').append(make('p','No notes match this filter.'));
}
function renderSet(isHard) {
  hard=isHard;
  $('mainSet').setAttribute('aria-pressed',String(!hard));
  $('hardSet').setAttribute('aria-pressed',String(hard));
  $('scores').replaceChildren(card('First match',current().baseline),card('AI reading',current().assistant));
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


// H01 is the live record. Each reading highlights the exact source string.
const featured=RESULTS.challenge.baseline.rows.find(r=>r.id==='H01');
const reading=RESULTS.challenge.assistant.rows.find(r=>r.id===featured.id);
const unitOf=row=>row.cells.find(c=>c.field==='units');
const line=featured.text.split('. ')[1];
// A quantity stays beside its unit, even when the quote reflows.
function phrases(text){
  return text.split(/(\d+ (?:cajas|piezas))/gu).map((part,i)=>i%2?make('span',part,'amount'):part);
}
function checkNote(useFinal){
  const cell=unitOf(useFinal?reading:featured);
  const fragment=cell.actual.quote;
  const start=line.indexOf(fragment);
  const mark=make('mark','');
  mark.append(...phrases(fragment));
  $('excerpt').replaceChildren();
  if(start>=0)$('excerpt').append(...phrases(line.slice(0,start)),mark,...phrases(line.slice(start+fragment.length)));
  else $('excerpt').textContent=line;
  $('catch').querySelector('span').textContent=useFinal?'Show the first match':'Find the correction';
  document.querySelector('.corrector').classList.toggle('initial',!useFinal);
  $('interpret').textContent=useFinal?cell.actual.value+' boxes. The second number replaces the first.':cell.actual.value+' boxes. This reading misses the correction.';
}
checkNote(true);
$('catch').onclick=()=>{
 const useFinal=document.querySelector('.corrector').classList.contains('initial');
 checkNote(useFinal);
 $('records').value='diff';
 renderSet(true);
 inspect(featured.id);
 const button=$('cells').querySelector('tr:first-child td:nth-child('+(useFinal?4:3)+') .cite');
 if(button)locate(unitOf(useFinal?reading:featured).actual.quote,button);
};
