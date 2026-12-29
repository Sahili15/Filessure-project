import type { CompanyRecord } from "@/data/companies";

export interface RankedCompany {
  company: CompanyRecord;
  score: number;
}

export function normalizeSearchText(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("en-IN")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function compact(value: string): string {
  return normalizeSearchText(value).replace(/\s/g, "");
}

/** Bounded Damerau–Levenshtein distance, including adjacent transpositions. */
function distanceAtMost(a: string, b: string, limit: number): number {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  const previousPrevious = new Array<number>(b.length + 1).fill(0);
  let previous = Array.from({ length: b.length + 1 }, (_, index) => index);
  let current = new Array<number>(b.length + 1).fill(0);

  for (let i = 1; i <= a.length; i += 1) {
    current[0] = i;
    let rowMinimum = current[0];
    const start = Math.max(1, i - limit);
    const end = Math.min(b.length, i + limit);
    for (let j = 1; j < start; j += 1) current[j] = limit + 1;
    for (let j = start; j <= end; j += 1) {
      const substitution = previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1, substitution);
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        current[j] = Math.min(current[j], previousPrevious[j - 2] + 1);
      }
      rowMinimum = Math.min(rowMinimum, current[j]);
    }
    for (let j = end + 1; j <= b.length; j += 1) current[j] = limit + 1;
    if (rowMinimum > limit) return limit + 1;
    previousPrevious.splice(0, previousPrevious.length, ...previous);
    [previous, current] = [current, previous];
  }
  return previous[b.length];
}

function fuzzyTokenScore(query: string, target: string): number {
  const queryTokens = query.split(" ").filter((token) => token.length > 1);
  const targetTokens = target.split(" ").filter((token) => token.length > 1);
  if (queryTokens.length === 0 || targetTokens.length === 0) return 0;

  let matched = 0;
  let quality = 0;
  for (const token of queryTokens) {
    let best = 0;
    for (const candidate of targetTokens) {
      if (token === candidate) best = Math.max(best, 28);
      else if (candidate.startsWith(token) || (token.startsWith(candidate) && candidate.length >= 4 && token.length - candidate.length <= 2)) best = Math.max(best, 20);
      else if (token.length >= 4 && candidate.length >= 4) {
        const limit = Math.min(2, token.length >= 8 ? 2 : 1);
        const distance = distanceAtMost(token, candidate, limit);
        if (distance <= limit) best = Math.max(best, 19 - distance * 5);
      }
    }
    if (best > 0) {
      matched += 1;
      quality += best;
    }
  }

  const coverage = matched / queryTokens.length;
  if (coverage < 0.75) return 0;
  return 32 + quality + Math.round(coverage * 8);
}

function scoreCompany(query: string, company: CompanyRecord): number {
  const normalized = normalizeSearchText(query);
  const compactQuery = compact(query);
  const name = normalizeSearchText(company.name);
  const oldName = company.previousName ? normalizeSearchText(company.previousName) : "";
  const number = compact(company.companyNumber);

  if (compactQuery && number === compactQuery) return 160;
  if (compactQuery && number.includes(compactQuery)) return compactQuery.length >= 5 ? 150 : 112;
  if (name === normalized) return 145;
  if (oldName && oldName === normalized) return 138;
  if (name.startsWith(normalized)) return 126;
  if (oldName.startsWith(normalized)) return 116;
  if (name.includes(normalized)) return 110;
  if (oldName && oldName.includes(normalized)) return 101;

  const currentScore = fuzzyTokenScore(normalized, name);
  const previousScore = oldName ? fuzzyTokenScore(normalized, oldName) : 0;
  const bestTokenScore = Math.max(currentScore, previousScore);
  if (bestTokenScore) return bestTokenScore + (currentScore >= previousScore ? 3 : 0);

  if (normalized.length >= 6) {
    const currentDistance = distanceAtMost(normalized, name, 2);
    if (currentDistance <= 2) return 78 - currentDistance * 8;
    if (oldName) {
      const previousDistance = distanceAtMost(normalized, oldName, 2);
      if (previousDistance <= 2) return 72 - previousDistance * 8;
    }
  }
  return 0;
}

/** Search current names, previous names and IDs; exact identifier matches rank first. */
export function searchCompanies(query: string, records: CompanyRecord[]): RankedCompany[] {
  const safeQuery = query.slice(0, 120).trim();
  if (!safeQuery) {
    return records
      .map((company) => ({ company, score: 0 }))
      .sort((a, b) => a.company.name.localeCompare(b.company.name, "en-IN"));
  }
  const normalized = normalizeSearchText(safeQuery);
  if (!normalized) return [];
  return records
    .map((company) => ({ company, score: scoreCompany(safeQuery, company) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || a.company.name.localeCompare(b.company.name, "en-IN"));
}
