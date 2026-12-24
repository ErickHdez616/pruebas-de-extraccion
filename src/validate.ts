import { fields, validValue } from "./extract.js";
import type { Order, Prediction, Reference } from "./extract.js";

function exactKeys(row: unknown, names: readonly string[]): row is Record<string, unknown> {
  return typeof row === "object" && row !== null && !Array.isArray(row)
    && Object.keys(row).length === names.length && names.every(k => Object.hasOwn(row, k));
}

function list<T>(value: unknown, keys: string[], validate: (entry: Record<string, unknown>) => boolean): T[] {
  if (!Array.isArray(value) || value.length === 0 || value.length > 10000) {
    throw new Error("Expected 1 to 10,000 rows");
  }
  const seen = new Set<string>();
  for (const [index, item] of value.entries()) {
    if (!exactKeys(item, ["id", ...keys]) || typeof item.id !== "string"
        || !/^[A-Z][0-9A-Z_-]{1,31}$/.test(item.id) || !validate(item)) {
      throw new Error(`Invalid row ${index+1}. Check keys, types, date and quote lengths.`);
    }
    if (seen.has(item.id)) throw new Error("Duplicate record ID " + item.id);
    seen.add(item.id);
  }
  return value as T[];
}

export function orders(value: unknown): Order[] {
  return list<Order>(value, ["text"], row =>
    typeof row.text === "string" && !!row.text.trim() && row.text.length <= 4000);
}

export function references(value: unknown): Reference[] {
  return list<Reference>(value, ["group", ...fields], row =>
    typeof row.group === "string" && /^[a-z_]{1,32}$/.test(row.group)
    && fields.every(k => row[k] === null || validValue(k, row[k])));
}

export function predictions(value: unknown): Prediction[] {
  return list<Prediction>(value, [...fields], row => fields.every(k => {
    const claim = row[k];
    return claim === null || (
      exactKeys(claim, ["quote", "value"]) && validValue(k, claim.value)
      && typeof claim.quote === "string" && !!claim.quote.trim() && claim.quote.length <= 110
    );
  }));
}
