import { fields, firstMention } from "./extract.js";
import type { Claim, Order, Prediction, Reference, Scalar } from "./extract.js";
import { evaluate } from "./score.js";
import type { Cell } from "./score.js";

function counts() {
  return { tested: 0, stopped: 0, grounded: 0, ungrounded: 0, wrong: 0, unsupported: 0, overclaim: 0 };
}

function record(stats: ReturnType<typeof counts>, trial: { cell: Cell; pass: boolean }) {
  const { result, grounded } = trial.cell;
  if (grounded === null || (result !== "wrong" && result !== "unsupported" && result !== "overclaim")) {
    throw new Error("Expected one incorrect non-null claim.");
  }
  stats.tested++;
  if (!trial.pass) stats.stopped++;
  stats[grounded ? "grounded" : "ungrounded"]++;
  stats[result]++;
}

// Change one cell, then rescore the complete labeled batch from its clean starting point.
function run(docs: Order[], ref: Reference[], candidate: Prediction[], replayFirst: boolean) {
  const clean = evaluate(docs, ref, candidate);
  if (!clean.pass || clean.summary.exactOrders !== docs.length) {
    throw new Error("Stress test requires a fully matching starting point. Review the base run first.");
  }
  const syntheticClaims = counts();
  const firstMentionClaims = counts();
  const isolatedOmissions = { tested: 0, stopped: 0 };
  const position = new Map(docs.map((order, i) => [order.id, i]));
  for (const [i, row] of candidate.entries()) {
    // Input, labels and predictions can arrive in three different orders.
    const sourceIndex = position.get(row.id)!;
    const first = replayFirst ? firstMention(docs[sourceIndex]!) : null;
    for (const [j, field] of fields.entries()) {
      const trial = (replacement: Claim | null) => {
        const copy = [...candidate];
        copy[i] = { ...row, [field]: replacement };
        const { rows, pass } = evaluate(docs, ref, copy);
        return { cell: rows[sourceIndex]!.cells[j]!, pass };
      };
      const old = row[field];
      const value: Scalar = field === "delivery" ?
        (old?.value === "2001-01-01" ? "2001-01-02" : "2001-01-01") :
        (old?.value === 1 ? 2 : 1);
      record(syntheticClaims, trial({ value, quote: old?.quote ?? "Missing evidence" }));

      const alternate = first?.[field];
      if (alternate && alternate.value !== old?.value) {
        record(firstMentionClaims, trial(alternate));
      }
      if (old !== null) {
        isolatedOmissions.tested++;
        if (!trial(null).pass) isolatedOmissions.stopped++;
      }
    }
  }
  return { syntheticClaims, firstMentionClaims, isolatedOmissions };
}

/** Retain the original experiment and its published report shape. */
export function stress(docs: Order[], ref: Reference[], candidate: Prediction[]) {
  const { syntheticClaims: { tested, stopped }, isolatedOmissions } = run(docs, ref, candidate, false);
  return { critical: { tested, stopped }, omission: isolatedOmissions };
}

/** Replay first mentions. Supply a loss count to also test where the same fields go missing. */
export function contrast(docs: Order[], ref: Reference[], candidate: Prediction[], losses?: number) {
  const runs = run(docs, ref, candidate, true);
  if (losses === undefined) return runs;
  const complete = candidate.filter(row => fields.every(f => row[f] !== null)).map(row => row.id).sort();
  if (!Number.isSafeInteger(losses) || losses < 1 || losses > complete.length) {
    throw new Error("Supply a positive omission count with enough fully populated orders.");
  }

  function omit(count: number, spread: boolean) {
    const rows = new Map(candidate.map(row => [row.id, { ...row }]));
    for (let i = 0; i < count; i++) {
      const id = complete[spread ? i : Math.floor(i / fields.length)]!;
      rows.get(id)![fields[i % fields.length]!] = null;
    }
    const { summary: s, pass } = evaluate(docs, ref, [...rows.values()]);
    return { omissions: s.omissions, hits: s.hits, answerable: s.answerable,
      exactOrders: s.exactOrders, orders: s.orders, pass };
  }
  return { ...runs, groupedOmissions: omit(losses, false), spreadOmissions: omit(losses, true) };
}
