import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { normalizeDate, toCents, supported, firstMention, mentions } from "../dist/extract.js";
import { orders, predictions, references } from "../dist/validate.js";
import { evaluate } from "../dist/score.js";

const one = { id: "T1", text: "12 boxes. Total MXN 88.5. Pickup 04/02/2027." };
const ref = { id: "T1", group: "example", units: 12, totalCents: 8850, delivery: "2027-02-04" };
const pred = firstMention(one);
const empty = { id: "T1", units: null, totalCents: null, delivery: null };
const score = (changes, truth={}) => evaluate([one],[{ ...ref,...truth }],[{...pred,...changes}]);
const load = name => JSON.parse(readFileSync("data/"+name+".json","utf8").replace(/^\uFEFF/,""));

test("cent conversion never uses binary floating point for decimal arithmetic", () => {
  assert.equal(toCents("1,030,999.99"),103099999);
  assert.equal(toCents("8.1"),810);
  assert.equal(toCents("0.00"),0);
  assert.equal(toCents("1.01"),101);
});

test("reject ambiguous formats and oversized numbers", () => {
  for(const s of ["1.250,50","-9","Infinity","9999999999999999999","2.999","1,00",""]) assert.equal(toCents(s),null);
});

test("normalize real calendar dates", () => {
  assert.equal(normalizeDate("29/02/2028"),"2028-02-29");
  assert.equal(normalizeDate("4/2/2027"),"2027-02-04");
  for(const d of ["29/2/2027","2027-04-31","2027-17-01","2027-00-02","next week"]) assert.equal(normalizeDate(d),null);
});

test("a quote must exist verbatim and span the whole value", () => {
  assert.equal(supported(one.text,"units",{value:12,quote:"12 boxes"}),true);
  assert.equal(supported(one.text,"units",{value:2,quote:"2 boxes"}),false);
  assert.equal(supported(one.text,"units",{value:12,quote:"12 BOXES"}),false);
  assert.equal(supported(one.text,"totalCents",{value:8850,quote:"Total MXN"}),false);
});

test("a second occurrence can support the claim", () => {
  assert.ok(supported("Doc 12 and 12 boxes","units",{value:12,quote:"12"}));
});

test("do not harvest number fragments", () => {
  for(const s of ["7.5 units","0 piezas","-7 cajas","1,000 unidades","X22 units"]) assert.deepEqual(mentions(s,"units"),[]);
  for(const s of ["MXN 8.222","1.250,50 MXN","12,34 MXN","MXN 45,64","USD 1.00"]) assert.deepEqual(mentions(s,"totalCents"),[]);
});

test("right value with invented evidence is unsafe", () => {
  const r = score({units:{value:12,quote:"12 totes"}});
  assert.equal(r.summary.unsafe,1);
  assert.equal(r.summary.unsupported,1);
  assert.equal(r.pass,false);
});

test("a quoted deposit can still be the wrong total", () => {
  const doc = {...one, text:"Deposit MXN 7. "+one.text};
  const r = evaluate([doc],[ref],[firstMention(doc)]);
  assert.equal(r.summary.ungroundedClaims,0);
  assert.equal(r.summary.wrong,1);
  assert.equal(r.byField.totalCents.precision,0);
});

test("unsupported and overclaim categories are mutually exclusive",()=>{
  const r=score({units:{value:5,quote:"5 boxes"}},{units:null});
  assert.equal(r.summary.overclaims,1);
  assert.equal(r.summary.unsupported,0);
  assert.equal(r.summary.ungroundedClaims,1);
  assert.equal(r.summary.unsafe,1);
});

test("all-null guesses do not earn perfect precision",()=>{
  const r=score(empty);
  assert.equal(r.summary.precision,null);
  assert.equal(r.summary.omissions,3);
  assert.equal(r.summary.recall,0);
  assert.equal(r.pass,false);
});

test("all-null references still need at least one answerable field for recall",()=>{
  const r=score(empty,empty);
  assert.equal(r.summary.accuracy,1);
  assert.equal(r.summary.abstentionAccuracy,1);
  assert.equal(r.summary.recall,null);
  assert.equal(r.pass,false);
});

test("complete orders count separately from field accuracy",()=>{
  const r=score({delivery:null});
  assert.equal(r.summary.accuracy,2/3);
  assert.equal(r.summary.exactOrders,0);
  assert.equal(r.summary.unsafe,0);
});

test("strict schema rejects surplus fields, stringified numbers and dates in wrong format",()=>{
  for(const value of [{...pred,source:"?"},{...pred,units:{value:"12",quote:"12"}},
    {...pred,delivery:{value:"04/02/2027",quote:"04/02/2027"}},
    {...pred,units:{value:12,quote:" ".repeat(3)}},{...pred,totalCents:{value:12,quote:"x".repeat(111)}}])
    assert.throws(()=>predictions([value]),/Invalid row/);
  assert.throws(()=>references([{...ref,group:"a b"}]),/Invalid row/);
  assert.throws(()=>orders([{...one,text:""}]),/Invalid row/);
});

test("duplicate, missing and unexpected document IDs are errors",()=>{
  assert.throws(()=>orders([one,one]),/Duplicate/);
  assert.throws(()=>evaluate([one],[ref],[{...pred,id:"T2"}]),/disagree/);
  assert.throws(()=>evaluate([one],[ref],[pred,{...pred,id:"T2"}]),/counts/);
  assert.throws(()=>evaluate([one],[ref],[]),/Expected/);
});

test("bad reference fails before scoring",()=>{
  assert.throws(()=>score({},{totalCents:999}),/Unverifiable/);
});

test("same prediction under a different input order gets joined by ID",()=>{
  const second={...one,id:"T2"};
  const r=evaluate([one,second],[{...ref,id:"T2"},ref],[pred,firstMention(second)]);
  assert.ok(r.pass);
  assert.equal(r.summary.exactOrders,2);
});

test("frozen comparison accounts for the full denominator",()=>{
  const docs=orders(load("orders")), ref=references(load("reference"));
  const base=evaluate(docs,ref,docs.map(firstMention));
  const assisted=evaluate(docs,ref,load("assistant"));
  assert.equal(base.summary.decisions,144);
  assert.equal(base.summary.unsafe,38);
  assert.equal(assisted.summary.answerable,101);
  for(const {summary:s} of [base,assisted]){
    assert.equal(s.decisions,s.hits+s.trueNulls+s.unsafe+s.omissions);
    assert.equal(s.claimed,s.hits+s.unsafe);
    assert.equal(s.unsafe,s.overclaims+s.wrong+s.unsupported);
  }
});

test("CLI rejects missing input and returns a separate invalid-input code",()=>{
  const proc=spawnSync(process.execPath,["dist/cli.js","--check","data/missing.json"]);
  assert.equal(proc.status,2);
});
