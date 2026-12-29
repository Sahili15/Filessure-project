import { ArrowDownToLine, ArrowLeft, ArrowRight, Building2, ChevronDown, FileSearch, MapPin, Search, ShieldCheck, Sparkles, X } from "lucide-react";
import { useMemo, useState } from "react";
import { companies, companyStatuses, indianStates, type CompanyRecord, type CompanyStatus } from "@/data/companies";
import { searchCompanies } from "@/lib/companySearch";

const PAGE_SIZE = 12;
const EXAMPLES = ["Bluepeak Infra India Limted", "Everline Foods Pvt Ltd", companies[0].companyNumber];
const EXAMPLE_LABELS = ["Bluepeak typo", "A former name", "CIN example"];

function escapeCsv(value: string | null | undefined): string {
  const text = value ?? "";
  return `"${text.replace(/"/g, '""')}"`;
}

function formatCapital(value: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(value);
}

function downloadCsv(records: CompanyRecord[]) {
  const columns: Array<[string, keyof CompanyRecord]> = [
    ["company_number", "companyNumber"],
    ["name", "name"],
    ["old_name", "previousName"],
    ["state", "state"],
    ["incorporated", "incorporated"],
    ["status", "status"],
    ["paid_up_capital_inr", "paidUpCapitalInr"],
  ];
  const rows = [columns.map(([label]) => escapeCsv(label)).join(",")];
  for (const record of records) {
    rows.push(columns.map(([, key]) => escapeCsv(String(record[key] ?? ""))).join(","));
  }
  const blob = new Blob([`\uFEFF${rows.join("\r\n")}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "companies.csv";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function statusClass(status: CompanyStatus): string {
  if (status === "Active") return "status status-active";
  if (status === "Strike Off") return "status status-inactive";
  if (status === "Amalgamated") return "status status-amalgamated";
  return "status status-review";
}

function ResultCard({ company }: { company: CompanyRecord }) {
  return (
    <article className="result-card">
      <div className="result-main">
        <div className="result-title-row">
          <h3>{company.name}</h3>
          <span className={statusClass(company.status)}><span className="status-dot" />{company.status}</span>
        </div>
        <div className="company-number"><span className="meta-label">{company.companyNumber.toUpperCase().includes("LLP") ? "LLPIN" : "CIN"}</span><span className="mono">{company.companyNumber}</span></div>
        {company.previousName && <div className="previous-name"><span>Formerly</span> {company.previousName}</div>}
      </div>
      <div className="result-meta">
        <div className="location-line"><MapPin size={15} strokeWidth={1.8} aria-hidden="true" /><span>{company.state}</span></div>
        <div className="meta-detail"><span>Entity type</span><strong>{company.entityType}</strong></div>
        <div className="meta-detail"><span>Incorporated</span><strong>{new Date(`${company.incorporated}T00:00:00`).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</strong></div>
        <div className="meta-detail capital-detail"><span>Paid-up capital</span><strong>{formatCapital(company.paidUpCapitalInr)}</strong></div>
      </div>
    </article>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [stateFilter, setStateFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [wasTruncated, setWasTruncated] = useState(false);

  const ranked = useMemo(() => searchCompanies(query, companies), [query]);
  const filtered = useMemo(() => ranked.filter(({ company }) =>
    (stateFilter === "all" || company.state === stateFilter)
    && (statusFilter === "all" || company.status === statusFilter),
  ), [ranked, stateFilter, statusFilter]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const visible = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const hasFilters = stateFilter !== "all" || statusFilter !== "all";
  const hasQuery = query.trim().length > 0;

  function resetSearch() {
    setQuery("");
    setStateFilter("all");
    setStatusFilter("all");
    setPage(1);
    setWasTruncated(false);
  }

  function changeQuery(value: string) {
    setQuery(value.slice(0, 120));
    setWasTruncated(value.length > 120);
    setPage(1);
  }

  function setExample(value: string) {
    changeQuery(value);
    document.getElementById("company-search")?.focus();
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#top" aria-label="FileSure company search home">
          <span className="brand-mark" aria-hidden="true"><span /><span /><span /></span>
          <span className="brand-word">filesure<span className="brand-period">.</span><small>COMPANY INTELLIGENCE</small></span>
        </a>
        <nav className="top-nav" aria-label="Main navigation">
          <a className="nav-link nav-link-active" href="#search">Company search</a>
          <a className="nav-link" href="#data-note">About this dataset</a>
        </nav>
        <div className="trust-note"><ShieldCheck size={16} strokeWidth={1.8} /><span>Registry search prototype</span></div>
      </header>

      <main id="top" className="main-content">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" />INDIAN COMPANY RECORDS</div>
            <h1 id="hero-title">Find the company<br /><em>behind the name.</em></h1>
            <p>Search company names, former names or CINs—even if you don’t have the spelling quite right.</p>
          </div>
          <aside className="dataset-stamp" aria-label="Dataset summary">
            <div className="stamp-icon"><Building2 size={20} strokeWidth={1.7} /></div>
            <div className="stamp-copy"><strong>One search. <span>{companies.length} records.</span></strong><small>User-provided CSV · {indianStates.length} states</small></div>
            <div className="stamp-spark"><Sparkles size={16} /></div>
          </aside>
        </section>

        <section className="search-panel" id="search" aria-label="Search company records">
          <label className="search-label" htmlFor="company-search">What are you looking for?</label>
          <div className="search-row">
            <div className="search-input-wrap">
              <Search size={21} strokeWidth={1.8} aria-hidden="true" />
              <input
                id="company-search"
                type="search"
                value={query}
                maxLength={120}
                autoComplete="off"
                placeholder="Company name, former name or CIN"
                onChange={(event) => changeQuery(event.currentTarget.value)}
                aria-describedby="search-guidance search-count"
              />
              {query && <button className="clear-query" type="button" onClick={() => changeQuery("")} aria-label="Clear search"><X size={17} /></button>}
            </div>
            <button className="search-button" type="button" onClick={() => setPage(1)}><Search size={17} />Search records</button>
          </div>
          <div className="search-footer">
            <p id="search-guidance">Try a former name or a few characters from a company number.</p>
            <div className="examples"><span>Try:</span>{EXAMPLES.map((example, index) => <button type="button" key={example} onClick={() => setExample(example)}>{EXAMPLE_LABELS[index]}</button>)}</div>
          </div>
          {wasTruncated && <p className="input-notice" role="status">Search is limited to the first 120 characters.</p>}
        </section>

        <section className="records-section" aria-labelledby="records-heading">
          <div className="records-heading-row">
            <div>
              <div className="section-kicker">THE REGISTRY INDEX</div>
              <h2 id="records-heading">Company records</h2>
            </div>
            <button className="export-button" type="button" onClick={() => downloadCsv(companies)}><ArrowDownToLine size={17} />Download CSV <span>{companies.length}</span></button>
          </div>

          <div className="filters-row">
            <div className="filters-left">
              <span className="filter-intro">Narrow results</span>
              <label className="select-wrap"><span className="sr-only">Filter by state</span><MapPin size={15} aria-hidden="true" /><select value={stateFilter} onChange={(event) => { setStateFilter(event.currentTarget.value); setPage(1); }}><option value="all">All states &amp; UTs</option>{indianStates.map((state) => <option key={state} value={state}>{state}</option>)}</select><ChevronDown size={14} aria-hidden="true" /></label>
              <label className="select-wrap"><span className="sr-only">Filter by status</span><span className="select-status-dot" /><select value={statusFilter} onChange={(event) => { setStatusFilter(event.currentTarget.value); setPage(1); }}><option value="all">Any status</option>{companyStatuses.map((status) => <option key={status} value={status}>{status}</option>)}</select><ChevronDown size={14} aria-hidden="true" /></label>
              {hasFilters && <button className="reset-button" type="button" onClick={resetSearch}>Clear all</button>}
            </div>
            <div className="result-count" id="search-count"><strong>{filtered.length.toLocaleString("en-IN")}</strong> {filtered.length === 1 ? "record" : "records"}{hasQuery ? " found" : " in dataset"}</div>
          </div>

          {visible.length > 0 ? (
            <div className="result-list" aria-live="polite" aria-label="Company search results">
              {visible.map(({ company }) => <ResultCard key={company.companyNumber} company={company} />)}
            </div>
          ) : (
            <div className="empty-state" role="status">
              <div className="empty-icon"><FileSearch size={25} strokeWidth={1.5} /></div>
              <h3>{hasFilters ? (hasQuery ? "No matches with these filters" : "No records in these filters") : "No close matches this time"}</h3>
              <p>{hasFilters ? "Try another state or status, clear the filters, or adjust your search." : "Check the spelling, try a shorter part of the name, or search by a former name or company number."}</p>
              <div className="empty-actions">{hasQuery && <button type="button" className="suggestion-chip" onClick={() => changeQuery(query.split(" ").slice(0, 2).join(" "))}>Try a shorter search <ArrowRight size={14} /></button>}<button type="button" className="text-action" onClick={resetSearch}>Clear search and filters</button></div>
              <div className="empty-examples"><span>Or try</span>{EXAMPLES.slice(0, 2).map((example, index) => <button type="button" key={example} onClick={() => setExample(example)}>{index === 0 ? "Bluepeak typo" : "Former name"}</button>)}</div>
            </div>
          )}

          {filtered.length > 0 && <div className="pagination-row">
            <span className="pagination-summary">Showing <strong>{(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)}</strong> of {filtered.length.toLocaleString("en-IN")}</span>
            <div className="pagination-controls">
              <button type="button" className="page-button" onClick={() => setPage((current) => Math.max(1, current - 1))} disabled={safePage === 1} aria-label="Previous page"><ArrowLeft size={16} /></button>
              <span>Page <strong>{safePage}</strong> of {pageCount}</span>
              <button type="button" className="page-button" onClick={() => setPage((current) => Math.min(pageCount, current + 1))} disabled={safePage === pageCount} aria-label="Next page"><ArrowRight size={16} /></button>
            </div>
          </div>}
        </section>

        <footer id="data-note" className="site-footer">
          <div className="footer-rule" />
          <div className="footer-content"><span><strong>About the data</strong> This list comes from the CSV supplied for this project and has not been independently verified. Check official MCA records before relying on it.</span><span className="footer-mark">FILESURE <i>·</i> COMPANY SEARCH</span></div>
        </footer>
      </main>
    </div>
  );
}
