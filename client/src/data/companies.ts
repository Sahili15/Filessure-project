export type CompanyStatus = "Active" | "Struck off" | "Under liquidation";
export type EntityType = "Private limited" | "Public limited" | "LLP";

export interface CompanyRecord {
  companyNumber: string;
  name: string;
  previousName: string | null;
  entityType: EntityType;
  status: CompanyStatus;
  city: string;
  state: string;
  sector: string;
  incorporated: string;
}

const locations = [
  ["Andhra Pradesh", "AP", "Vijayawada"],
  ["Arunachal Pradesh", "AR", "Itanagar"],
  ["Assam", "AS", "Guwahati"],
  ["Bihar", "BR", "Patna"],
  ["Chhattisgarh", "CG", "Raipur"],
  ["Goa", "GA", "Panaji"],
  ["Gujarat", "GJ", "Ahmedabad"],
  ["Haryana", "HR", "Gurugram"],
  ["Himachal Pradesh", "HP", "Shimla"],
  ["Jharkhand", "JH", "Ranchi"],
  ["Karnataka", "KA", "Bengaluru"],
  ["Kerala", "KL", "Kochi"],
  ["Madhya Pradesh", "MP", "Indore"],
  ["Maharashtra", "MH", "Mumbai"],
  ["Manipur", "MN", "Imphal"],
  ["Meghalaya", "ML", "Shillong"],
  ["Mizoram", "MZ", "Aizawl"],
  ["Nagaland", "NL", "Kohima"],
  ["Odisha", "OD", "Bhubaneswar"],
  ["Punjab", "PB", "Ludhiana"],
  ["Rajasthan", "RJ", "Jaipur"],
  ["Sikkim", "SK", "Gangtok"],
  ["Tamil Nadu", "TN", "Chennai"],
  ["Telangana", "TS", "Hyderabad"],
  ["Tripura", "TR", "Agartala"],
  ["Uttar Pradesh", "UP", "Lucknow"],
  ["Uttarakhand", "UK", "Dehradun"],
  ["West Bengal", "WB", "Kolkata"],
  ["Andaman and Nicobar Islands", "AN", "Port Blair"],
  ["Chandigarh", "CH", "Chandigarh"],
  ["Dadra and Nagar Haveli and Daman and Diu", "DH", "Daman"],
  ["Delhi", "DL", "New Delhi"],
  ["Jammu and Kashmir", "JK", "Jammu"],
  ["Ladakh", "LA", "Leh"],
  ["Lakshadweep", "LD", "Kavaratti"],
  ["Puducherry", "PY", "Puducherry"],
] as const;

const industries = [
  "Bioenergy",
  "Digital Systems",
  "Marine Logistics",
  "Agro Industries",
  "Health Devices",
  "Urban Works",
  "Renewable Power",
  "Financial Services",
  "Precision Components",
  "Learning Technologies",
  "Food Sciences",
  "Mobility Solutions",
  "Textile Works",
  "Water Research",
  "Cloud Services",
] as const;

const nameRoots = [
  "Aarna", "Aarohi", "Aavik", "Aurum Field", "Bluegrain", "Bramble", "Cedarline", "Clearbrook",
  "Cloudloom", "Copperleaf", "Coralbridge", "Dharini", "Ekam", "Evergrove", "Fableworks", "Fernway",
  "Fieldnote", "Glimmer Bay", "Grovepath", "Harborlight", "Hearthstone", "Indigo Vale", "Ivory Kite",
  "Jovian", "Juniper Lane", "Kaveri", "Kindred North", "Lattice", "Lumenfield", "Maple Root",
  "Meridian Grove", "Mistral Point", "Monsoon Arc", "Navira", "North Canvas", "Oryx Lane", "Paperplane",
  "Pinehaven", "Quiet River", "Quillstone", "Red Fern", "Riverstone", "Saffron Harbor", "Silver Banyan",
  "Solace Works", "Sunward", "Tandem Vale", "Umberline", "Veda Trail", "Woven Orbit",
] as const;

const curated = [
  { name: "Aarohi Bioenergy Private Limited", entityType: "Private limited", city: "Mumbai", state: "Maharashtra", sector: "Bioenergy", previousName: null },
  { name: "Aarohi Bioenergy Solutions Private Limited", entityType: "Private limited", city: "Bengaluru", state: "Karnataka", sector: "Renewable Power", previousName: null },
  { name: "Aranya Bioenergy Private Limited", entityType: "Private limited", city: "Ahmedabad", state: "Gujarat", sector: "Bioenergy", previousName: null },
  { name: "Saffron Harbor Logistics Private Limited", entityType: "Private limited", city: "Chennai", state: "Tamil Nadu", sector: "Marine Logistics", previousName: "Saffron Coast Freight Private Limited" },
  { name: "Saffron Harbour Logistics LLP", entityType: "LLP", city: "Kochi", state: "Kerala", sector: "Marine Logistics", previousName: null },
  { name: "Nivara Urban Works LLP", entityType: "LLP", city: "New Delhi", state: "Delhi", sector: "Urban Works", previousName: null },
  { name: "Kaveri Agro Systems Private Limited", entityType: "Private limited", city: "Coimbatore", state: "Tamil Nadu", sector: "Agro Industries", previousName: "Kaveri Agro Products Private Limited" },
  { name: "Meridian Health Devices Private Limited", entityType: "Private limited", city: "Pune", state: "Maharashtra", sector: "Health Devices", previousName: null },
  { name: "Cerulean Data Systems Private Limited", entityType: "Private limited", city: "Hyderabad", state: "Telangana", sector: "Digital Systems", previousName: null },
  { name: "Aroha Electric Mobility Limited", entityType: "Public limited", city: "Jaipur", state: "Rajasthan", sector: "Mobility Solutions", previousName: "Aroha Mobility Systems Limited" },
  { name: "Aarohi Bio Energy Private Limited", entityType: "Private limited", city: "Panaji", state: "Goa", sector: "Bioenergy", previousName: null },
  { name: "Kaveri Agro Systems LLP", entityType: "LLP", city: "Mysuru", state: "Karnataka", sector: "Agro Industries", previousName: null },
] satisfies Array<{
  name: string;
  entityType: EntityType;
  city: string;
  state: string;
  sector: string;
  previousName: string | null;
}>;

const statuses: CompanyStatus[] = ["Active", "Active", "Active", "Active", "Active", "Struck off", "Under liquidation"];

function makeNumber(index: number, state: string, entityType: EntityType): string {
  const location = locations.find(([name]) => name === state) ?? locations[0];
  const serial = String(index).padStart(6, "0");
  if (entityType === "LLP") return `AAB${serial}`;
  const code = location[1];
  const activity = String(72200 + ((index * 37) % 999)).padStart(5, "0");
  const year = String(2012 + (index % 14));
  const companyKind = entityType === "Public limited" ? "PLC" : "PTC";
  return `U${activity}${code}${year}${companyKind}${serial}`;
}

function makeRecord(
  index: number,
  details: {
    name: string;
    entityType: EntityType;
    city: string;
    state: string;
    sector: string;
    previousName: string | null;
  },
): CompanyRecord {
  return {
    companyNumber: makeNumber(index, details.state, details.entityType),
    name: details.name,
    previousName: details.previousName,
    entityType: details.entityType,
    status: statuses[(index * 3 + 1) % statuses.length],
    city: details.city,
    state: details.state,
    sector: details.sector,
    incorporated: `${2012 + (index % 14)}-${String((index % 12) + 1).padStart(2, "0")}-${String(((index * 7) % 27) + 1).padStart(2, "0")}`,
  };
}

function createCompanies(): CompanyRecord[] {
  const records = curated.map((details, index) => makeRecord(index + 1, details));
  const seenNames = new Set(records.map(({ name }) => name.toLocaleLowerCase("en-IN")));
  let cursor = 0;

  for (const root of nameRoots) {
    for (const sector of industries) {
      const entityType: EntityType = cursor % 17 === 0 ? "LLP" : cursor % 9 === 0 ? "Public limited" : "Private limited";
      const suffix = entityType === "LLP" ? "LLP" : entityType === "Public limited" ? "Limited" : "Private Limited";
      const name = `${root} ${sector} ${suffix}`;
      const nameKey = name.toLocaleLowerCase("en-IN");
      if (seenNames.has(nameKey)) continue;
      const location = locations[(cursor * 11 + 4) % locations.length];
      records.push(makeRecord(records.length + 1, {
        name,
        entityType,
        city: location[2],
        state: location[0],
        sector,
        previousName: cursor % 19 === 4 ? `${root} ${sector} Ventures Private Limited` : null,
      }));
      seenNames.add(nameKey);
      cursor += 1;
      if (records.length === 600) return records;
    }
  }
  throw new Error(`Expected 600 sample company records, generated ${records.length}`);
}

/** A deterministic, fictional dataset for the FileSure search assignment demo. */
export const companies = createCompanies();
export const indianStates = [...new Set(locations.map(([state]) => state))].sort((a, b) => a.localeCompare(b, "en-IN"));
export const companyStatuses: CompanyStatus[] = ["Active", "Struck off", "Under liquidation"];
