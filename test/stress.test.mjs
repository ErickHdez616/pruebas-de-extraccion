import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, mkdtempSync, writeFileSync, unlinkSync, rmdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { stress } from "../dist/stress.js";
import { firstMention } from "../dist/extract.js";
import { evaluate } from "../dist/score.js";

const file = name => JSON.parse(readFileSync("data/"+name+".json","utf8").replace(/^\uFEFF/,""));
const docs = file("challenge"), labels = file("challenge-reference"), trial = file("challenge-assistant");

test("second set stays separate and has its own denominator",()=>{
  const baseline=evaluate(docs,labels,docs.map(firstMention)).summary;
  assert.equal(baseline.orders,24);
  assert.equal(baseline.decisions,72);
  assert.equal(baseline.hits+baseline.trueNulls,35);
  assert.equal(baseline.unsafe,37);
});

test("stress test refuses a broken starting point",()=>{
  assert.throws(()=>stress(docs,labels,docs.map(firstMention)),/fully matching/);
});

test("all one-field false assertions stop, not all omissions stop",()=>{
  const result=stress(docs,labels,trial);
  assert.deepEqual(result.critical,{tested:72,stopped:72});
  assert.deepEqual(result.omission,{tested:36,stopped:0});
});

test("CLI flags a quality failure with status 1 without logging input text",()=>{
  const folder=mkdtempSync(join(tmpdir(),"check-extract-"));
  const path=join(folder,"bad.json");
  try{
    const rows=structuredClone(file("assistant"));
    rows[0].units.value=711;
    writeFileSync(path,JSON.stringify(rows),{flag:"wx"});
    const out=spawnSync(process.execPath,["dist/cli.js","--check",path],{encoding:"utf8"});
    assert.equal(out.status,1);
    assert.equal(JSON.parse(out.stdout).summary.unsafe,1);
    assert.equal(out.stdout.includes(rows[0].units.quote),false);
  }finally{
    unlinkSync(path);
    rmdirSync(folder);
  }
});
