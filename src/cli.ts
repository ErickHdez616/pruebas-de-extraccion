import { readFileSync, writeFileSync, statSync } from "node:fs";
import { firstMention } from "./extract.js";
import { orders, predictions, references } from "./validate.js";
import { contrast, stress } from "./stress.js";
import { evaluate } from "./score.js";

function read(file: string): unknown {
  const stat = statSync(file);
  if (!stat.isFile() || stat.size > 10_000_000) throw new Error("Expected a JSON file under 10 MB");
  return JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, ""));
}

function run(args: string[]): number {
  if (args.length === 1 && args[0] === "--contrast") {
    const compare = (set: "core" | "challenge", losses: number) => {
      const prefix = set === "core" ? "" : "challenge-";
      return contrast(
        orders(read(set === "core" ? "data/orders.json" : "data/challenge.json")),
        references(read(`data/${prefix}reference.json`)),
        predictions(read(`data/${prefix}assistant.json`)),
        losses
      );
    };
    console.log(JSON.stringify({ core: compare("core", 5), challenge: compare("challenge", 2) }, null, 2));
    return 0;
  }
  if (args.length === 1 && args[0] === "--report") {
    const docs = orders(read("data/orders.json"));
    const ref = read("data/reference.json");
    const baseline = evaluate(docs, ref, docs.map(firstMention));
    const assistant = evaluate(docs, ref, read("data/assistant.json"));
    const hard = orders(read("data/challenge.json"));
    const hardLabels = read("data/challenge-reference.json");
    const challenge = {
      baseline: evaluate(hard, hardLabels, hard.map(firstMention)),
      assistant: evaluate(hard, hardLabels, read("data/challenge-assistant.json"))
    };
    const stressRuns = {
      original: stress(docs, references(ref), predictions(read("data/assistant.json"))),
      challenge: stress(hard, references(hardLabels), predictions(read("data/challenge-assistant.json")))
    };
    const payload = JSON.stringify({ baseline, assistant, challenge, stressRuns }, null, 2).replaceAll("<", "\\u003c");
    console.log("Injected faults", JSON.stringify(stressRuns));
    writeFileSync("docs/results.js", "const RESULTS = " + payload + ";\n");
    for (const [name, result] of Object.entries({ baseline, assistant,
      challengeBaseline: challenge.baseline, challengeAssistant: challenge.assistant })) {
      console.log(name, JSON.stringify({ pass: result.pass, ...result.summary }, null, 2));
    }
    return 0;
  }
  if (args[0] === "--check" && args[1] && (args.length === 2 || args.length === 4)) {
    const result = evaluate(read(args[2] ?? "data/orders.json"), read(args[3] ?? "data/reference.json"), read(args[1]));
    const { rows, ...score } = result;
    const review = rows.flatMap(row => row.cells
      .filter(c => !["hit","safe_null"].includes(c.result))
      .map(c => ({ id: row.id, field: c.field, result: c.result })));
    console.log(JSON.stringify({ ...score, review }, null, 2));
    return result.pass ? 0 : 1;
  }
  console.error("Usage: node dist/cli.js --report | --contrast | --check predictions.json [orders.json reference.json]");
  return 2;
}

try {
  process.exitCode = run(process.argv.slice(2));
} catch (err) {
  console.error(err instanceof Error && !(err instanceof SyntaxError) ? err.message : "Invalid JSON input");
  process.exitCode = 2;
}
