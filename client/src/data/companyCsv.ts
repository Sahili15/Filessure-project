import rawCompaniesCsv from "./companies.csv?raw";

export type CompanyStatus = "Active" | "Amalgamated" | "Strike Off" | "Under Liquidation";
export type EntityType = "Private limited" | "Public limited" | "LLP";

export interface CompanyRecord {
  companyNumber: string;
  name: string;
  previousName: string | null;
  state: string;
  incorporated: string;
  status: CompanyStatus;
  paidUpCapitalInr: number;
  entityType: EntityType;
}

const REQUIRED_COLUMNS = [
  "company_number",
  "name",
  "old_name",
  "state",
  "incorporated",
  "status",
  "paid_up_capital_inr",
] as const;

const STATUS_ORDER: CompanyStatus[] = ["Active", "Amalgamated", "Strike Off", "Under Liquidation"];

function parseCsvRows(csvText: string): string[][] {
  const text = csvText.replace(/^\uFEFF/, "");
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (character === '"') {
      if (quoted && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else {
        quoted = !quoted;
      }
    } else if (character === "," && !quoted) {
      row.push(field);
      field = "";
    } else if ((character === "\n" || character === "\r") && !quoted) {
      row.push(field);
      field = "";
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      if (character === "\r" && text[index + 1] === "\n") index += 1;
    } else {
      field += character;
    }
  }

  if (quoted) throw new Error("The companies CSV has an unterminated quoted field.");
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }
  return rows;
}

function inferEntityType(companyNumber: string): EntityType {
  if (/LLP/i.test(companyNumber)) return "LLP";
  if (/PLC/i.test(companyNumber)) return "Public limited";
  return "Private limited";
}

/** Parse the user's CSV, preserving all source fields used by the interface and export. */
export function parseCompaniesCsv(csvText: string): CompanyRecord[] {
  const [rawHeaders, ...rawRows] = parseCsvRows(csvText);
  if (!rawHeaders) throw new Error("The companies CSV is empty.");
  const headers = rawHeaders.map((header) => header.trim().toLocaleLowerCase("en-IN"));
  const indexes = new Map(headers.map((header, index) => [header, index]));
  const missing = REQUIRED_COLUMNS.filter((column) => !indexes.has(column));
  if (missing.length) throw new Error(`The companies CSV is missing required columns: ${missing.join(", ")}`);

  const cell = (row: string[], column: (typeof REQUIRED_COLUMNS)[number]) => row[indexes.get(column)!]?.trim() ?? "";
  return rawRows.map((row, rowIndex) => {
    const companyNumber = cell(row, "company_number");
    const name = cell(row, "name");
    const state = cell(row, "state");
    const incorporated = cell(row, "incorporated");
    const statusText = cell(row, "status");
    const capitalText = cell(row, "paid_up_capital_inr");
    const capital = Number(capitalText);

    if (!companyNumber || !name || !state || !incorporated || !statusText || !capitalText || !Number.isFinite(capital)) {
      throw new Error(`The companies CSV has an invalid required value on data row ${rowIndex + 1}.`);
    }
    if (!STATUS_ORDER.includes(statusText as CompanyStatus)) {
      throw new Error(`The companies CSV contains an unsupported status on data row ${rowIndex + 1}: ${statusText}`);
    }

    return {
      companyNumber,
      name,
      previousName: cell(row, "old_name") || null,
      state,
      incorporated,
      status: statusText as CompanyStatus,
      paidUpCapitalInr: capital,
      entityType: inferEntityType(companyNumber),
    };
  });
}

export const companies = parseCompaniesCsv(rawCompaniesCsv);
export const indianStates = [...new Set(companies.map(({ state }) => state))].sort((a, b) => a.localeCompare(b, "en-IN"));
export const companyStatuses = STATUS_ORDER.filter((status) => companies.some((company) => company.status === status));
