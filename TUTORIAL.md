# Diagnose one incorrect total in five minutes

You are reviewing a change to an order assistant. It reports a valid amount but sometimes picks a deposit. The goal is to reproduce the mistake, explain why it matters and give the contributor a way to verify the fix.

## 1. Establish a clean run

From the project root on a machine with Node.js 22.14+ and npm, run the following.

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm test
node dist/cli.js --check data/assistant.json
```

The last command should report 48 orders, 144 field decisions and zero unsafe claims. A missing package is an installation issue. A non-zero count of unsafe claims is a quality issue. Keep those two investigations separate.

## 2. Change just the business meaning

The original note for D33 contains an advance of MXN 500 and a final total of MXN 1,110. Open D33 in the Core inspector and compare the references with the first matches. The parser also picked the date of the advance. To isolate the amount, keep the saved delivery date and change just the total.

For a read-only reproduction on any supported system, run this command after building.

```sh
node dist/cli.js --contrast
```

Look at `core.firstMentionClaims`. All 38 incorrect first matches have `grounded` evidence, including the D33 deposit. The labels flag 18 wrong values and 20 claims where a blank was expected. In `challenge` those counts are 8 and 29. The command substitutes each incorrect claim in a separate copy of the saved result, matched by order ID. It prints aggregates without rewriting the inspector.

To see the exact error code for D33, run the following snippet from a POSIX shell. It writes only a temporary file.

```sh
CASE_DIR="$(mktemp -d)"
export CASE_DIR
node --input-type=module <<'JS'
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
const predictions = JSON.parse(readFileSync("data/assistant.json","utf8"));
const record = predictions.find(r => r.id === "D33");
record.totalCents = { value: 50000, quote: "anticipo MXN 500" };
writeFileSync(join(process.env.CASE_DIR,"deposit.json"), JSON.stringify(predictions), {flag:"wx"});
JS
node dist/cli.js --check "$CASE_DIR/deposit.json"
echo "$?"
```

Expect status 1. A flagged row in the review list points to D33 and `totalCents`. The quote is present, so the failure is `wrong`. If the quote were invented, it would be `unsupported`. The distinction tells a maintainer which layer to inspect.

### How omissions change the outcome

The `--contrast` command scores two additional omission patterns. It sorts fully populated orders by ID and removes fields in the sequence quantity, total, delivery, then repeats that sequence as needed.

- `groupedOmissions` removes all three fields from one order before moving to the next. In Core, D01 loses all three fields and D02 loses quantity and total.
- `spreadOmissions` removes one field per order. In Core the five affected IDs are D01 through D05.

Both runs retain 96 of 101 answerable fields. The first passes with 46 complete orders. The second fails with 43 because 43/48 is below 90%. In Challenge both runs fail with 34/36 answerable fields, even though the complete-order counts are 23/24 and 22/24. A reviewer still needs a list of incomplete orders when a batch passes.

## 3. Report an actionable issue

**Title** · A deposit overrides the final total when both are present.

**Reproduction** · Run the D33 command above. The candidate reports 50000 cents. The reference is 111000. The evidence points to an advance.

**Impact** · A downstream quote would understate the order. Hold the record for review and do not act on the value.

**Acceptance check** · The extractor must select the explicit final amount. If only an advance is present, the total must be null. Add an assertion for both cases.

## 4. Check the integration boundary

The scoring API accepts arrays and joins them by record ID, even if the caller changes the order. Here is a minimal call after the build.

```js
import { evaluate } from "./dist/score.js";
const docs = [{ id: "X1", text: "5 boxes. Total MXN 40." }];
const gold = [{ id: "X1", group: "shop", units: 5, totalCents: 4000, delivery: null }];
const output = [{
  id: "X1",
  units: { value: 5, quote: "5 boxes" },
  totalCents: { value: 4000, quote: "Total MXN 40" },
  delivery: null
}];
const { summary, pass } = evaluate(docs, gold, output);
console.log(summary.hits, summary.trueNulls, pass); // 2 1 true
```

To replay first matches on a small labeled set, import `contrast` from `./dist/stress.js` and call `contrast(docs, gold, output)`. The starting output must match every label. A fourth argument sets the number of omissions for the two placement checks. Supply it only if you have at least that many orders with all three fields populated.

### Which quantities can the checker verify?

The saved [extraction protocol](protocol.md) describes the meaning of a quantity. The local evidence checker has a narrower vocabulary. It looks for a positive integer followed by one of the nouns below, with optional whitespace. It accepts singular and plural forms and ignores case when finding the noun. The supplied quote must preserve the original characters.

| Language | Supported nouns in the singular |
|---|---|
| Spanish | pieza, unidad, caja, paquete, playera, frasco |
| English | piece, unit, box, package, shirt, jar |

Use `Solicitamos 8 playeras.` in the integration snippet. Set `units` to 8 in the reference, use the whole sentence as the quote for the value 8, and set both other fields to `null` in the reference and output. This works for `8 frascos` too. In `4 cajas de 25 frascos`, both numbers have evidence. The protocol picks the four outer boxes.

A label of 8 for `Solicitamos 8 lámparas.` produces `Unverifiable reference` and exit code 2 with `--check`. A reviewer should verify the label, add the required form to `quantityNoun` in [the parser](src/extract.ts) and [check](test/contrast.test.mjs) both an valid phrase and a misleading fragment. Keep a valid reference intact while extending support. Recheck both frozen sets before scoring the new batch.

## Optional container recipe

The included Compose service builds the TypeScript checker and runs a single offline evaluation. Use `docker compose config`, `docker compose build` and `docker compose run --rm evaluate` in order. Building requires the public base image and npm dependencies. Runtime has no network and uses a non-root account and a read-only filesystem. Nothing listens for incoming connections. This recipe is provided for review. The recorded numerical results come from native Node.js runs.

## Common issues

| Symptom | Check | Next step |
|---|---|---|
| `tsc` not found | Are development dependencies installed? | Run `npm ci --include=dev --ignore-scripts` in the project root. |
| Invalid row | Three exact keys per output plus the ID. Non-null claims need a typed value and quote. | Compare the failing row with `protocol.md`. |
| Unverifiable reference | The checker cannot verify the reference format. | Check the label and [quantity vocabulary](#which-quantities-can-the-checker-verify) before scoring. |
| Unexpectedly high score | Check the number of answerable fields, abstentions and complete orders. | Examine one false claim and one omission separately. |
| Empty inspector | Does `docs/results.js` exist after the build? | Run `npm run report` and reload the page. |
