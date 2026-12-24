import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { firstMention, mentions, supported } from "../dist/extract.js";
import { evaluate } from "../dist/score.js";
import { contrast, stress } from "../dist/stress.js";

const read = name => JSON.parse(readFileSync("data/" + name + ".json", "utf8").replace(/^\uFEFF/, ""));
const core = [read("orders"), read("reference"), read("assistant")];
const hard = [read("challenge"), read("challenge-reference"), read("challenge-assistant")];
const report = JSON.parse(execFileSync(process.execPath, ["dist/cli.js", "--contrast"], { encoding: "utf8" }));

test("each first-match error has literal evidence and fails the labeled gate in isolation", () => {
  for (const [r, wrong, overclaim] of [[report.core, 18, 20], [report.challenge, 8, 29]]) {
    const n = wrong + overclaim;
    assert.deepEqual(r.firstMentionClaims, {
      tested: n, stopped: n, grounded: n, ungrounded: 0, wrong, unsupported: 0, overclaim
    });
  }
});

test("the original injected values lack evidence, including values added to blanks", () => {
  for (const [r, unsupported, overclaim] of [[report.core, 101, 43], [report.challenge, 36, 36]]) {
    const n = unsupported + overclaim;
    assert.deepEqual(r.syntheticClaims, {
      tested: n, stopped: n, grounded: 0, ungrounded: n, wrong: 0, unsupported, overclaim
    });
    assert.deepEqual(r.isolatedOmissions, { tested: unsupported, stopped: 0 });
  }
});

test("five omissions in core can pass or fail depending on how many orders lose fields", () => {
  const values = { omissions: 5, hits: 96, answerable: 101, orders: 48 };
  assert.deepEqual(report.core.groupedOmissions, { ...values, exactOrders: 46, pass: true });
  assert.deepEqual(report.core.spreadOmissions, { ...values, exactOrders: 43, pass: false });
});

test("two omissions in the challenge batch fail recall even on a single order", () => {
  const values = { omissions: 2, hits: 34, answerable: 36, orders: 24, pass: false };
  assert.deepEqual(report.challenge.groupedOmissions, { ...values, exactOrders: 23 });
  assert.deepEqual(report.challenge.spreadOmissions, { ...values, exactOrders: 22 });
});

test("all original decisions and both historical stress reports still match the saved inspector", () => {
  const text = readFileSync("docs/results.js", "utf8").trim();
  const saved = JSON.parse(text.replace(/^const RESULTS = /, "").replace(/;$/, ""));
  for (const [key, view, [docs, labels, output]] of [
    ["original", saved, core], ["challenge", saved.challenge, hard]
  ]) {
    assert.deepEqual(evaluate(docs, labels, docs.map(firstMention)), view.baseline);
    assert.deepEqual(evaluate(docs, labels, output), view.assistant);
    assert.deepEqual(stress(docs, labels, output), saved.stressRuns[key]);
  }
});

test("a real deposit, obsolete quantity and cancelled date produce three different mistakes", () => {
  for (const [[docs, labels, output], id, field, expected, value, issue] of [
    [core, "D33", "totalCents", 111000, 50000, "wrong"],
    [hard, "H01", "units", 14, 16, "wrong"],
    [hard, "H08", "delivery", null, "2027-03-08", "overclaim"]
  ]) {
    const claim = firstMention(docs.find(x => x.id === id))[field];
    const swapped = output.map(x => x.id === id ? { ...x, [field]: claim } : x);
    const result = evaluate(docs, labels, swapped);
    const cell = result.rows.find(x => x.id === id).cells.find(x => x.field === field);
    assert.equal(claim.value, value);
    assert.equal(cell.expected, expected);
    assert.equal(cell.grounded, true);
    assert.equal(cell.result, issue);
    assert.equal(result.summary.unsafe, 1);
    assert.equal(result.pass, false);
  }
});

test("replay joins shuffled inputs by ID, ignores wording-only changes and leaves all inputs intact", () => {
  const pick = ids => ids.map((list, i) => list.map(id => hard[i].find(row => row.id === id)));
  const ids = ["H01", "H08", "H13"];
  const data = pick([ids, ids.slice().reverse(), ["H08", "H13", "H01"]]);
  const before = structuredClone(data);
  const result = contrast(...data, 2);
  assert.equal(result.firstMentionClaims.tested, 6);
  assert.equal(result.firstMentionClaims.wrong, 3);
  assert.equal(result.firstMentionClaims.overclaim, 3);
  assert.deepEqual(result, contrast(...pick([ids, ids, ids]), 2));
  assert.deepEqual(data, before);
});

test("a failed starting batch or an impossible omission plan is rejected", () => {
  const data = core.map(list => list.slice(0, 1));
  assert.throws(() => contrast(...data, 2), /fully populated/);
  assert.throws(() => contrast(...data, 0), /positive omission/);
  const bad = [{ ...data[2][0], delivery: null }];
  assert.throws(() => contrast(data[0], data[1], bad, 1), /fully matching/);
});

function onlyQuantity(text, quantity, claim) {
  const rest = { id: "J1", totalCents: null, delivery: null };
  return evaluate([{ id: rest.id, text }], [{ ...rest, group: "unit", units: quantity }],
    [{ ...rest, units: claim }]);
}

test("first mentions can be tested without fully populated orders", () => {
  const fields = { id: "J1", totalCents: null, delivery: null };
  const run = contrast(
    [{ id: "J1", text: "Antes 8 playeras. Corrección final a 6 playeras." }],
    [{ ...fields, group: "correction", units: 6 }],
    [{ ...fields, units: { value: 6, quote: "Corrección final a 6 playeras." } }]
  );
  assert.deepEqual(run.firstMentionClaims, {
    tested: 1, stopped: 1, grounded: 1, ungrounded: 0, wrong: 1, unsupported: 0, overclaim: 0
  });
  assert.equal("groupedOmissions" in run, false);
});

test("the documented quantity nouns work in singular and plural", () => {
  const words = [
    "pieza", "piezas", "unidad", "unidades", "caja", "cajas", "paquete", "paquetes",
    "playera", "playeras", "frasco", "frascos", "piece", "pieces", "unit", "units",
    "box", "boxes", "package", "packages", "shirt", "shirts", "jar", "jars"
  ];
  for (const [i, word] of words.entries()) {
    const value = i % 2 ? 8 : 1;
    const text = (i < 12 ? "Solicitamos " : "Order ") + value + " " + word + ".";
    assert.equal(onlyQuantity(text, value, { value, quote: text }).pass, true, word);
  }
  assert.equal(supported("8 FRASCOS", "units", { value: 8, quote: "8 FRASCOS" }), true);
});

test("out-of-vocabulary references fail before model scoring and lexical fragments stay rejected", () => {
  const quote = "Solicitamos 8 lámparas.";
  assert.throws(() => onlyQuantity(quote, 8, { value: 8, quote }), /Unverifiable reference J1 \/ units.*TUTORIAL/);
  for (const text of ["8", "8 lámparas", "8 playeras2", "8 frascosá", "ñ8 jars", "−8 shirts",
    "7–8 cajas", "7.8 playeras", "1,008 frascos", "0 frascos", "4/8 jars"]) {
    assert.deepEqual(mentions(text, "units"), [], text);
  }
});

test("quoting a valid inner quantity can still be a package-count error", () => {
  const text = "4 cajas de 25 frascos.";
  const result = onlyQuantity(text, 4, { value: 25, quote: "25 frascos" });
  assert.equal(result.summary.wrong, 1);
  assert.equal(result.summary.ungroundedClaims, 0);
  assert.equal(result.pass, false);
});
