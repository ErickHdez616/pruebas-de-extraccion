/** A token can exist in the source and still describe the wrong business fact. */
export const fields = ["units", "totalCents", "delivery"] as const;
export type Field = typeof fields[number];
export type Scalar = number | string;
export type Claim = { value: Scalar; quote: string };
export type Order = { id: string; text: string };
export type Prediction = { id: string } & Record<Field, Claim | null>;
export type Reference = { id: string; group: string } & Record<Field, Scalar | null>;
type Mention = { start: number; end: number; value: Scalar; literal: string };

export function normalizeDate(raw: string): string | null {
  const iso = /^([1-9][0-9]{3})-(\d{2})-(\d{2})$/.exec(raw);
  const local = /^(\d{1,2})\/(\d{1,2})\/([1-9][0-9]{3})$/.exec(raw);
  if (!iso && !local) return null;
  const y = Number(iso ? iso[1] : local![3]);
  const m = Number(iso ? iso[2] : local![2]);
  const d = Number(iso ? iso[3] : local![1]);
  const value = new Date(Date.UTC(y, m - 1, d)).toISOString().slice(0, 10);
  return value === [y, String(m).padStart(2, "0"), String(d).padStart(2, "0")].join("-") ? value : null;
}

export function toCents(raw: string): number | null {
  if (!/^(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?$/.test(raw)) return null;
  const [whole, decimal = ""] = raw.replaceAll(",", "").split(".");
  const value = Number(whole + decimal.padEnd(2, "0"));
  return Number.isSafeInteger(value) && value >= 0 ? value : null;
}

export function validValue(field: Field, value: unknown): value is Scalar {
  if (field === "delivery") return typeof value === "string" && normalizeDate(value) === value;
  return typeof value === "number" && Number.isSafeInteger(value) && value >= (field === "units" ? 1 : 0);
}

const money = String.raw`(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?`;
// A finite list for verifying evidence, not a list of all quantities allowed by the protocol.
const quantityNoun = String.raw`(?:piezas?|unidad(?:es)?|cajas?|paquetes?|playeras?|frascos?|pieces?|units?|box(?:es)?|packages?|shirts?|jars?)`;
function pattern(field: Field): RegExp {
  if (field === "units") {
    return new RegExp(
      String.raw`(?<![\p{L}\p{M}\p{N}\p{Pd}_.,/+\u2212])(\d+)\s*${quantityNoun}(?![\p{L}\p{M}\p{N}_])`, "giu"
    );
  }
  if (field === "totalCents") {
    return new RegExp(String.raw`\bMXN\s*(${money})(?!\w|[.,]\d)|(?<![\w.,/+\-])(${money})\s*MXN\b`, "giu");
  }
  return /(?<![\w/\-])(?:\d{4}-\d{2}-\d{2}|\d{1,2}\/\d{1,2}\/\d{4})(?![\w/\-])/gu;
}

export function mentions(text: string, field: Field): Mention[] {
  const out: Mention[] = [];
  for (const match of text.matchAll(pattern(field))) {
    const literal = match[0];
    const numeric = match[1] ?? match[2] ?? literal;
    const value = field === "totalCents" ? toCents(numeric) :
      field === "delivery" ? normalizeDate(literal) : Number(numeric);
    if (!validValue(field, value)) continue;
    const start = match.index + literal.indexOf(numeric);
    out.push({ start, end: start + numeric.length, value, literal });
  }
  return out;
}

export function supported(text: string, field: Field, claim: Claim): boolean {
  // Parse the full source first. Quoting "5" inside "125" should never count.
  if (!claim.quote.trim() || claim.quote.length > 110) return false;
  const spans = mentions(text, field).filter(m => m.value === claim.value);
  for (let start = text.indexOf(claim.quote); start >= 0; start = text.indexOf(claim.quote, start + 1)) {
    if (spans.some(m => m.start >= start && m.end <= start + claim.quote.length)) return true;
  }
  return false;
}

export function firstMention(order: Order): Prediction {
  const result: Prediction = { id: order.id, units: null, totalCents: null, delivery: null };
  for (const field of fields) {
    const first = mentions(order.text, field)[0];
    if (first) result[field] = { value: first.value, quote: first.literal };
  }
  return result;
}
