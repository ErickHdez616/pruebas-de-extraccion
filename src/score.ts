import { fields, supported, mentions } from "./extract.js";
import { orders, predictions, references } from "./validate.js";
import type { Claim, Field, Scalar } from "./extract.js";

export type Result = "hit" | "safe_null" | "omission" | "wrong" | "unsupported" | "overclaim";
export type Cell = {
  field: Field;
  expected: Scalar | null;
  actual: Claim | null;
  grounded: boolean | null;
  result: Result;
};
export type Row = { id: string; group: string; text: string; cells: Cell[] };

function classify(field: Field, text: string, expected: Scalar | null, actual: Claim | null): Cell {
  const grounded = actual === null ? null : supported(text, field, actual);
  const result = actual === null
    ? expected === null ? "safe_null" : "omission"
    : expected === null ? "overclaim"
    : !grounded ? "unsupported"
    : actual.value !== expected ? "wrong" : "hit";
  return { field, expected, actual, grounded, result };
}

const ratio = (n: number, d: number): number | null => d === 0 ? null : n / d;
const correct = (c: Cell) => c.result === "hit" || c.result === "safe_null";

export function summarize(rows: Row[]) {
  const c = rows.flatMap(row => row.cells);
  const count = (result: Result) => c.filter(x => x.result === result).length;
  const hits = count("hit");
  const trueNulls = count("safe_null");
  const claimed = c.filter(x => x.actual !== null).length;
  const answerable = c.filter(x => x.expected !== null).length;
  const unsafe = claimed - hits;
  const exactOrders = rows.filter(row => row.cells.every(correct)).length;
  return {
    orders: rows.length, decisions: c.length, answerable, claimed, hits, trueNulls, exactOrders,
    omissions: count("omission"), overclaims: count("overclaim"),
    wrong: count("wrong"), unsupported: count("unsupported"), unsafe,
    ungroundedClaims: c.filter(x => x.grounded === false).length,
    accuracy: ratio(hits + trueNulls, c.length), precision: ratio(hits, claimed),
    recall: ratio(hits, answerable), abstentionAccuracy: ratio(trueNulls, c.length - answerable),
    exactOrderRate: ratio(exactOrders, rows.length)
  };
}

export function evaluate(source: unknown, labels: unknown, model: unknown) {
  const docs = orders(source);
  const gold = new Map(references(labels).map(r => [r.id, r]));
  const guesses = new Map(predictions(model).map(r => [r.id, r]));
  if (gold.size !== docs.length || guesses.size !== docs.length) {
    throw new Error("Record counts differ. Include explicit nulls instead of dropping rows.");
  }
  const rows = docs.map(({ id, text }) => {
    const ref = gold.get(id);
    const result = guesses.get(id);
    if (!ref || !result) throw new Error("Record IDs disagree at " + id);
    for (const field of fields) {
      if (ref[field] !== null && !mentions(text, field).some(v => v.value === ref[field])) {
        const hint = field === "units" ? ". Check the integer and supported nouns in TUTORIAL.md." : "";
        throw new Error(`Unverifiable reference ${id} / ${field}${hint}`);
      }
    }
    return { id, text, group: ref.group, cells: fields.map(f => classify(f, text, ref[f], result[f])) };
  });
  const byGroup = Object.fromEntries([...new Set(rows.map(r => r.group))].map(
    k => [k, summarize(rows.filter(row => row.group === k))]));
  const byField = Object.fromEntries(fields.map(field => [field, summarize(rows.map(row =>
    ({...row, cells: row.cells.filter(c => c.field === field)})))]));
  const summary = summarize(rows);
  // A gate decides whether to invite review. It never approves an actual order.
  const gates = [
    { rule: "No incorrect or unsupported claims", pass: summary.unsafe === 0 },
    { rule: "At least 95% recall", pass: (summary.recall ?? 0) >= 0.95 },
    { rule: "At least 90% fully correct orders", pass: (summary.exactOrderRate ?? 0) >= 0.90 },
  ];
  const pass = gates.every(g => g.pass);
  return { summary, byGroup, byField, gates, pass, rows };
}
