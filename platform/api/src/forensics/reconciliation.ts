/**
 * Deterministic, side-effect-free reconciliation for synthetic forensic training data.
 * This reports record-level differences only; it makes no attribution or causation claims.
 */
export type ReconciliationRecord = Record<string, unknown>;

export type ReconciliationResult = {
  sourceCount: number;
  parsedCount: number;
  sourceMalformedIndexes: number[];
  parsedMalformedIndexes: number[];
  sourceDuplicateIds: string[];
  parsedDuplicateIds: string[];
  missingFromParser: string[];
  extraInParser: string[];
  fieldDifferences: Array<{ id: string; source: ReconciliationRecord; parsed: ReconciliationRecord }>;
};

function isRecord(value: unknown): value is ReconciliationRecord {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

function canonical(value: unknown): string {
  // Date instances have no enumerable own keys; treating them as ordinary
  // objects would make every Date compare equal. Preserve the represented
  // instant, and keep invalid Date values distinct from valid timestamps.
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? "date:invalid" : `date:${value.toISOString()}`;
  }
  if (Array.isArray(value)) return `[${value.map(canonical).join(",")}]`;
  if (isRecord(value)) {
    return `{${Object.keys(value).sort().map((key) => `${JSON.stringify(key)}:${canonical(value[key])}`).join(",")}}`;
  }
  // JSON.stringify maps NaN and infinities to "null", which would hide a
  // parser/source discrepancy. Preserve their distinct numeric identities.
  if (typeof value === "number" && !Number.isFinite(value)) {
    return `number:${String(value)}`;
  }
  return JSON.stringify(value) ?? "undefined";
}

function indexRecords(records: readonly unknown[], idField: string) {
  const byId = new Map<string, ReconciliationRecord>();
  const duplicates = new Set<string>();
  const malformedIndexes: number[] = [];

  records.forEach((value, index) => {
    if (!isRecord(value) || typeof value[idField] !== "string" || !value[idField].trim()) {
      malformedIndexes.push(index);
      return;
    }
    const id = value[idField] as string;
    if (byId.has(id)) duplicates.add(id);
    else byId.set(id, value);
  });

  return { byId, duplicates: [...duplicates].sort(), malformedIndexes };
}

/**
 * Compare source records with parser output using a caller-declared stable ID.
 * Duplicate IDs are reported and excluded from field comparison because choosing
 * one duplicate as authoritative would conceal ambiguity.
 */
export function reconcileRecords(
  source: readonly unknown[],
  parsed: readonly unknown[],
  idField = "id"
): ReconciliationResult {
  if (!idField.trim()) throw new Error("idField must be a non-empty field name.");

  const left = indexRecords(source, idField);
  const right = indexRecords(parsed, idField);
  const ambiguous = new Set([...left.duplicates, ...right.duplicates]);
  const missingFromParser: string[] = [];
  const extraInParser: string[] = [];
  const fieldDifferences: ReconciliationResult["fieldDifferences"] = [];

  for (const [id, sourceRecord] of left.byId) {
    if (ambiguous.has(id)) continue;
    const parsedRecord = right.byId.get(id);
    if (!parsedRecord) {
      missingFromParser.push(id);
      continue;
    }
    if (canonical(sourceRecord) !== canonical(parsedRecord)) {
      fieldDifferences.push({ id, source: sourceRecord, parsed: parsedRecord });
    }
  }

  for (const id of right.byId.keys()) {
    if (!left.byId.has(id) && !ambiguous.has(id)) extraInParser.push(id);
  }

  return {
    sourceCount: source.length,
    parsedCount: parsed.length,
    sourceMalformedIndexes: left.malformedIndexes,
    parsedMalformedIndexes: right.malformedIndexes,
    sourceDuplicateIds: left.duplicates,
    parsedDuplicateIds: right.duplicates,
    missingFromParser: missingFromParser.sort(),
    extraInParser: extraInParser.sort(),
    fieldDifferences: fieldDifferences.sort((a, b) => a.id.localeCompare(b.id))
  };
}
