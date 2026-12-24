# When an order changes, which number wins?

[**Explore the live comparison**](https://erickhdez616.github.io/pruebas-de-extraccion/) · [Five-minute tutorial](TUTORIAL.md) · [Extraction protocol](protocol.md) · [Contribute a case](CONTRIBUTING.md)

A shop gets a note asking for 16 boxes, then revising the number to 14. A parser that finds the first quantity returns 16 and can even point to the exact words. I built a TypeScript evaluation tool to distinguish a number that appears in the text from the one a reviewer should use.

![Side-by-side review of an order correction, its evidence and the scoring threshold](preview.jpg)

## Try it in one minute

Open the [inspector](https://erickhdez616.github.io/pruebas-de-extraccion/) and select **Challenge → H01**. Read the correction in Spanish. Switch to **Core → D33**. The note contains both a deposit of MXN 500 and a final total of MXN 1,110. Which one belongs in the total field? A blank is often useful. It can mean that someone still needs to ask the customer a question.

The project compares a first-token parser with frozen AI outputs for quantity, total in MXN cents and confirmed delivery or pickup date. It checks the field type, the answer and a verbatim quote. It also scores cases where the right decision is to abstain.

## Reproduce the comparison

Use Node.js 22.14 or later with npm. The lockfile pins the development dependencies. The scorer has no runtime dependencies and needs no API credentials.

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm test
npm run demo
node dist/cli.js --contrast
node dist/cli.js --check data/assistant.json
node dist/cli.js --check data/challenge-assistant.json data/challenge.json data/challenge-reference.json
```

The demo regenerates `docs/results.js`. Open `docs/index.html` to inspect it offline. `--contrast` runs separate experiments in memory and prints counts by set. `--check` exits with 0 for review eligibility, 1 for a measured quality failure and 2 for unusable input. It prints record IDs and error types without echoing the source passages.

## What I measured

| Set | Method | Correct fields, including correct blanks | Fully correct orders | Incorrect non-null claims |
|---|---|---:|---:|---:|
| Core | First matching token | 106/144 | 22/48 | 38 |
| Core | Blind AI pass | 144/144 | 48/48 | 0 |
| Challenge | First matching token | 35/72 | 3/24 | 37 |
| Challenge | Blind AI pass | 72/72 | 24/24 | 0 |

These are two small synthetic exercises using text with explicit conventions. **No production accuracy estimate follows from these results.** The first-match parser is intentionally simple. A production alternative would include business rules and human verification. The interesting result is how a seemingly good score can mask a risky error.

### What a matching quote misses

**With reference labels, I caught 216 fabricated claims without literal support. All 75 incorrect first matches, however, quoted a value actually present in the note.** A check limited to literal evidence would have let those 75 through.

I started from the fully correct saved output for each set. In every trial I changed one field, rescored the entire labeled set and then restored the original. The [comparison](src/stress.ts) keeps these experiments separate.

| Change per trial | Core trials | Challenge trials | Value supported by quote | Batches blocked with labels |
|---|---:|---:|---:|---:|
| Fabricated value | 144 | 72 | 0/216 | 216/216 |
| Incorrect first match copied with its quote | 38 | 37 | 75/75 | 75/75 |
| Omit an answerable value | 101 | 36 | No claim | 0/137 |

The fabricated values replaced 137 answers and filled 79 blanks. The second row replays the 38 Core and 37 Challenge errors already counted for the first-match parser. Of those, **26** used the wrong value, like the deposit in D33. The other **49** supplied a value where the protocol called for a blank, as in cancelled order H08. These trials add no new orders or model runs.

### Why missing values still need review

In Core, five missing fields left 96 of 101 answerable values correct. Concentrating those losses in two orders left 46 of 48 orders complete and the batch passed. Spreading the same five omissions across five orders left 43 complete and the batch failed the 90% threshold. In Challenge, losing just two fields left 34 of 36 answerable values correct, below the 95% recall threshold regardless of placement.

A batch can pass while a particular order still lacks its quantity, total or date. I would keep those records in the review queue. The [tutorial](TUTORIAL.md) explains how to reproduce the experiments and check the supported quantity formats.

## How the data was produced

The 48 core examples cover routine orders, missing fields, corrections, uncertainty, distractions and boundary conditions. A separate authoring pass generated the 24 challenge examples and their labels using the same protocol. Different AI sessions received only the extraction protocol and their respective input records. Their first submitted outputs were saved before comparison with the references.

The input notes and reference labels were also AI-assisted. Shared assumptions are possible. No independent human adjudication or field trial was performed. There was one extraction per set. The prompts and saved outputs are included to reproduce the scoring. Replaying the local scorer does not rerun inference. A fresh model pass may differ.

## Scoring rules

- A supported hit requires a correct normalized value and an exact quote containing the full numeric token or date in the source.
- Precision divides supported hits by the number of non-null claims. Recall divides those hits by the number of answerable fields. Empty denominators produce `null`.
- Field accuracy also counts correct abstentions. An order counts as correct only if all three fields pass.
- The illustrative batch gate requires zero unsafe claims, at least 95% recall and at least 90% fully correct orders. These are design choices. They must be recalibrated before a real pilot.
- A quote is a lexical check. Meaning comes from the reference label. An amount can be present as a deposit and still be wrong as an invoice total.
- A non-null quantity label must have a recognizable integer and a [supported noun](TUTORIAL.md#which-quantities-can-the-checker-verify). The verifier accepts a limited vocabulary within the broader extraction protocol. Unsupported labels stop scoring before any quality decision.

## Before using this with real operations

Start with operator-approved labels, a separate test period, agreed currency conventions and no identifying data. Measure the time users spend fixing errors. Review false positives and missing critical fields individually. A passing batch never authorizes a payment, delivery or customer message. The checker handles short structured text. It does not read scans, split mixed orders or reconcile several currencies.

## En español

Construí un evaluador con referencias para 72 pedidos ficticios. Detecté las 216 alteraciones sin respaldo literal. En cambio, las 75 respuestas equivocadas de la regla de primera mención sí citaban texto auténtico. En D33, por ejemplo, el anticipo de 500 pesos aparecía antes del total de 1,110. Al evaluar cada error por separado, las etiquetas permitieron detectar los 75. Las 137 omisiones aisladas pasaron el umbral de su lote. Por eso revisaría los campos faltantes de cada pedido antes de actuar.

Personal portfolio project by Erick Hernández, developed with AI assistance. All messages are fictional.
