# When an order changes, which number wins?

[**Explore the live comparison**](https://erickhdez616.github.io/pruebas-de-extraccion/) · [Five-minute tutorial](TUTORIAL.md) · [Extraction protocol](protocol.md) · [Contribute a case](CONTRIBUTING.md)

A shop gets a note asking for 16 boxes, then revising the number to 14. A parser that finds the first quantity returns 16 and can even point to the exact words. I built a TypeScript evaluation tool to distinguish a number that appears in the text from the one a reviewer should use.

![Side-by-side review of an order correction, its evidence and the scoring threshold](preview.jpg)

## Try it in one minute

Open the [inspector](https://erickhdez616.github.io/pruebas-de-extraccion/) and select **Challenge → H01**. Read the correction in Spanish. Switch to **Core → D11** to see an issue date mistaken for a delivery date. A blank is often useful. It can mean that someone still needs to ask the customer a question.

The project compares a first-token parser with frozen AI outputs for quantity, total in MXN cents and confirmed delivery or pickup date. It checks the field type, the answer and a verbatim quote. It also scores cases where the right decision is to abstain.

## Reproduce the comparison

Use Node.js 22.14 or later with npm. The lockfile pins the development dependencies. The scorer has no runtime dependencies and needs no API credentials.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run demo
node dist/cli.js --check data/assistant.json
node dist/cli.js --check data/challenge-assistant.json data/challenge.json data/challenge-reference.json
```

The demo regenerates `docs/results.js`. Open `docs/index.html` to inspect it offline. `--check` exits with 0 for review eligibility, 1 for a measured quality failure and 2 for unusable input. It prints record IDs and error types without echoing the source passages.

## What I measured

| Set | Method | Correct fields, including correct blanks | Fully correct orders | Incorrect non-null claims |
|---|---|---:|---:|---:|
| Core | First matching token | 106/144 | 22/48 | 38 |
| Core | Blind AI pass | 144/144 | 48/48 | 0 |
| Challenge | First matching token | 35/72 | 3/24 | 37 |
| Challenge | Blind AI pass | 72/72 | 24/24 | 0 |

These are two small synthetic exercises using text with explicit conventions. **No production accuracy estimate follows from these results.** The first-match parser is intentionally simple. A production alternative would include business rules and human verification. The interesting result is how a seemingly good score can mask a risky error.

I changed one field per run in a separate stress test. The gate stopped **216 of 216** introduced false claims. It allowed all **137** single omissions through because each batch still met the recall and complete-order thresholds. An operator must still inspect omissions before taking action. The [stress-test source](src/stress.ts) shows how these mutations differ from the saved AI outputs.

## How the data was produced

The 48 core examples cover routine orders, missing fields, corrections, uncertainty, distractions and boundary conditions. A separate authoring pass generated the 24 challenge examples and their labels using the same protocol. Different AI sessions received only the extraction protocol and their respective input records. Their first submitted outputs were saved before comparison with the references.

The input notes and reference labels were also AI-assisted. Shared assumptions are possible. No independent human adjudication or field trial was performed. There was one extraction per set. The prompts and saved outputs are included to reproduce the scoring. Replaying the local scorer does not rerun inference. A fresh model pass may differ.

## Scoring rules

- A supported hit requires a correct normalized value and an exact quote containing the full numeric token or date in the source.
- Precision divides supported hits by the number of non-null claims. Recall divides those hits by the number of answerable fields. Empty denominators produce `null`.
- Field accuracy also counts correct abstentions. An order counts as correct only if all three fields pass.
- The illustrative batch gate requires zero unsafe claims, at least 95% recall and at least 90% fully correct orders. These are design choices. They must be recalibrated before a real pilot.
- A quote is a lexical check. Meaning comes from the reference label. An amount can be present as a deposit and still be wrong as an invoice total.

## Before using this with real operations

Start with operator-approved labels, a separate test period, agreed currency conventions and no identifying data. Measure the time users spend fixing errors. Review false positives and missing critical fields individually. A passing batch never authorizes a payment, delivery or customer message. The checker handles short structured text. It does not read scans, split mixed orders or reconcile several currencies.

## En español

Construí una herramienta para revisar si una extracción de IA respeta cantidades, importes y entregas. En 72 pedidos ficticios separé los aciertos, las omisiones y las respuestas sin sustento. La prueba más útil fue cambiar un dato a la vez. El control detuvo las 216 afirmaciones falsas introducidas, pero una omisión aislada podía superar el umbral del lote. Por eso mantuve la revisión por pedido.

Personal portfolio project by Erick Hernández, developed with AI assistance. All messages are fictional.
