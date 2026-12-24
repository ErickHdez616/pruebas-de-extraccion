import { fields } from "./extract.js";
import type { Order, Prediction, Reference, Scalar } from "./extract.js";
import { evaluate } from "./score.js";

/**
 * Mutations are constructed experiments, separate from actual assistant outputs.
 * Each mutation affects exactly one cell in an otherwise unmodified transcript.
 */
export function stress(docs: Order[], ref: Reference[], candidate: Prediction[]) {
  const clean = evaluate(docs, ref, candidate);
  if (!clean.pass || clean.summary.exactOrders !== docs.length) {
    throw new Error("Stress test requires a fully matching starting point. Review the base run first.");
  }
  const summary = { critical: { tested: 0, stopped: 0 }, omission: { tested: 0, stopped: 0 } };
  for (let i = 0; i < candidate.length; i++) {
    const row = candidate[i]!;
    for (const f of fields) {
      const old = row[f];
      const value: Scalar = f === "delivery" ?
        (old?.value === "2001-01-01" ? "2001-01-02" : "2001-01-01") :
        (old?.value === 1 ? 2 : 1);
      const change = { ...row, [f]: { value, quote: old?.quote ?? "Missing evidence" } };
      const broken = [...candidate];
      broken[i] = change;
      const check = evaluate(docs, ref, broken);
      summary.critical.tested++;
      if (!check.pass) summary.critical.stopped++;
      if (old !== null) {
        broken[i] = { ...row, [f]: null };
        const omission = evaluate(docs, ref, broken);
        summary.omission.tested++;
        if (!omission.pass) summary.omission.stopped++;
      }
    }
  }
  return summary;
}
