import { describe, expect, it } from "vitest";
import { companies } from "@/data/companies";
import { normalizeSearchText, searchCompanies } from "./companySearch";

describe("user-provided company CSV", () => {
  it("loads 600 records with unique company numbers and preserves duplicate names", () => {
    expect(companies).toHaveLength(600);
    expect(new Set(companies.map(({ name }) => name.toLocaleLowerCase("en-IN"))).size).toBeLessThan(600);
    expect(new Set(companies.map(({ companyNumber }) => companyNumber)).size).toBe(600);
    expect(companies.every(({ name, state, companyNumber, incorporated, status, paidUpCapitalInr }) => name && state && companyNumber && incorporated && status && paidUpCapitalInr > 0)).toBe(true);
    expect(new Set(companies.map(({ status }) => status))).toEqual(new Set(["Active", "Amalgamated", "Strike Off", "Under Liquidation"]));
  });
});

describe("searchCompanies", () => {
  it("finds a misspelled current name and ranks the intended company first", () => {
    const results = searchCompanies("Bluepeak Infra India Limted", companies);
    expect(results[0]?.company.name).toBe("Bluepeak Infra India Limited");
  });

  it("finds a previous name and returns its current company name", () => {
    const results = searchCompanies("Everline Foods Pvt Ltd", companies);
    expect(results[0]?.company.name).toBe("Quillon Agro India Private Limited");
  });

  it("prioritizes an exact company number", () => {
    const id = companies[0].companyNumber;
    expect(searchCompanies(id, companies)[0]?.company.companyNumber).toBe(id);
  });

  it("normalizes case, punctuation and diacritics", () => {
    expect(normalizeSearchText("  CHANDIKÁ—Textiles!  ")).toBe("chandika textiles");
    expect(searchCompanies("chandika-textiles", companies).some(({ company }) => company.name === "Chandika Textiles Private Limited")).toBe(true);
  });

  it("returns the full source for an empty query and no results for nonsense", () => {
    expect(searchCompanies("", companies)).toHaveLength(600);
    expect(searchCompanies("zzqvwxnotacompany", companies)).toHaveLength(0);
  });
});
