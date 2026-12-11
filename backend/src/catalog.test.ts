import { describe, expect, it } from "vitest";
import { schoolCatalog } from "./schoolCatalog.js";

describe("school catalog", () => {
  it("contains 20 schools across all three categories", () => {
    expect(schoolCatalog).toHaveLength(20);
    expect(schoolCatalog.filter((school) => school.schoolType === "Day School")).toHaveLength(15);
    expect(schoolCatalog.filter((school) => school.schoolType === "Boarding School")).toHaveLength(3);
    expect(schoolCatalog.filter((school) => school.schoolType === "Online School")).toHaveLength(2);
  });
});
