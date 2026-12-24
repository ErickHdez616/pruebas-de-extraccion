# Diagnose one incorrect total in five minutes

You are reviewing a change to an order assistant. It reports a valid amount but sometimes picks a deposit. The goal is to reproduce the mistake, explain why it matters and give the contributor a test.

## 1. Establish a clean run

From the project root on a machine with Node.js 22.14+ and npm, run the following.

```sh
npm ci --ignore-scripts --no-fund --no-audit
npm test
node dist/cli.js --check data/assistant.json
```

The last command should report 48 orders, 144 field decisions and zero unsafe claims. A missing package is an installation issue. A non-zero count of unsafe claims is a quality issue. Keep those two investigations separate.

## 2. Change just the business meaning

The original note for D33 contains an advance of MXN 500 and a final total of MXN 1,110. The snippet below writes a new test file in a temporary directory. It leaves the source dataset unchanged. Run it from a POSIX shell such as Bash.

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

## 3. Report an actionable issue

**Title** · A deposit overrides the final total when both are present.

**Reproduction** · Run the D33 example above. The candidate reports 50000 cents. The reference is 111000. The evidence points to an advance.

**Impact** · A downstream quote would understate the order. Hold the record for review and do not act on the value.

**Acceptance check** · The extractor must select the explicit final amount. If only an advance is present, the total must be null. Add a test for both cases.

## 4. Check the integration boundary

The scoring API accepts arrays and joins them by record ID, even if the caller changes the order. Here is a minimal example after the build.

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

## Optional container recipe

The included Compose service builds the TypeScript checker and runs a single offline evaluation. Use `docker compose config`, `docker compose build` and `docker compose run --rm evaluate` in order. Building requires the public base image and npm dependencies. Runtime has no network and uses a non-root account and a read-only filesystem. Nothing listens for incoming connections. This recipe is provided for review. The recorded numerical results come from native Node.js runs.

## Common issues

| Symptom | Check | Next step |
|---|---|---|
| `tsc` not found | Are development dependencies installed? | Run `npm ci --include=dev --ignore-scripts` in the project root. |
| Invalid row | Three exact keys per output plus the ID. Non-null claims need a typed value and quote. | Compare the failing row with `protocol.md`. |
| Unverifiable reference | The reference value must be present in a supported format. | Review the label before changing the parser. |
| Unexpectedly high score | Check the number of answerable fields, abstentions and complete orders. | Examine one false claim and one omission separately. |
| Empty inspector | Does `docs/results.js` exist after the build? | Run `npm run demo` and reload the page. |
