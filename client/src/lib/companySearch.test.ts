import { describe, expect, it } from "vitest";
import { companies } from "@/data/companies";
import { normalizeSearchText, searchCompanies } from "./companySearch";

describe("fictional company sample dataset", () => {
  it("contains exactly 600 records with unique names and company numbers", () => {
    expect(companies).toHaveLength(600);
    expect(new Set(companies.map(({ name }) => name.toLocaleLowerCase("en-IN"))).size).toBe(600);
    expect(new Set(companies.map(({ companyNumber }) => companyNumber)).size).toBe(600);
    expect(companies.every(({ name, state, companyNumber }) => name && state && companyNumber)).toBe(true);
  });
});

describe("searchCompanies", () => {
  it("finds a misspelled current name and ranks the intended company first", () => {
    const results = searchCompanies("Aarohi Bioenrgy", companies);
    expect(results[0]?.company.name).toBe("Aarohi Bioenergy Private Limited");
    expect(results.some(({ company }) => company.name === "Aarohi Bioenergy Solutions Private Limited")).toBe(true);
  });

  it("finds a previous name and returns its current company name", () => {
    const results = searchCompanies("Kaveri Agro Products", companies);
    expect(results[0]?.company.name).toBe("Kaveri Agro Systems Private Limited");
  });

  it("prioritizes an exact company number", () => {
    const id = companies[0].companyNumber;
    expect(searchCompanies(id, companies)[0]?.company.companyNumber).toBe(id);
  });

  it("normalizes case, punctuation and diacritics", () => {
    expect(normalizeSearchText("  ÁAROHÍ—Bioenergy!  ")).toBe("aarohi bioenergy");
    expect(searchCompanies("aarohi-bioenergy", companies)[0]?.company.name).toBe("Aarohi Bioenergy Private Limited");
  });

  it("returns the full, alphabetized sample for an empty query and no results for nonsense", () => {
    expect(searchCompanies("", companies)).toHaveLength(600);
    expect(searchCompanies("zzqvwxnotacompany", companies)).toHaveLength(0);
  });
});
