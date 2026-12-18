import { describe, expect, it } from "vitest";

import { gradeLabel, isPassed, weightedAverage } from "../src/gradeCalculator";

describe("weightedAverage", () => {
  it("returns the simple mean when all credits are equal", () => {
    expect(
      weightedAverage([
        { grade: 1.0, credits: 5 },
        { grade: 3.0, credits: 5 },
      ]),
    ).toBe(2.0);
  });

  it("weights grades by ECTS credits", () => {
    // (1.3 * 5 + 2.0 * 10) / 15 = 1.766... -> truncated 1.7
    expect(
      weightedAverage([
        { grade: 1.3, credits: 5 },
        { grade: 2.0, credits: 10 },
      ]),
    ).toBe(1.7);
  });

  it("truncates after the first decimal instead of rounding", () => {
    // (1.0 + 2.0 + 2.0) / 3 = 1.666... -> 1.6 (not 1.7)
    expect(
      weightedAverage([
        { grade: 1.0, credits: 1 },
        { grade: 2.0, credits: 1 },
        { grade: 2.0, credits: 1 },
      ]),
    ).toBe(1.6);
  });

  it("throws for an empty list", () => {
    expect(() => weightedAverage([])).toThrow(RangeError);
  });

  it.each([0.7, 5.3, -1])("throws for invalid grade %s", (grade) => {
    expect(() => weightedAverage([{ grade, credits: 5 }])).toThrow(RangeError);
  });

  it("throws for non-positive credits", () => {
    expect(() => weightedAverage([{ grade: 2.0, credits: 0 }])).toThrow(RangeError);
  });
});

describe("isPassed", () => {
  it.each([
    { grade: 1.0, expected: true },
    { grade: 4.0, expected: true },
    { grade: 4.3, expected: false },
    { grade: 5.0, expected: false },
  ])("grade $grade -> passed: $expected", ({ grade, expected }) => {
    expect(isPassed(grade)).toBe(expected);
  });
});

describe("gradeLabel", () => {
  it.each([
    { grade: 1.0, expected: "very good" },
    { grade: 1.5, expected: "very good" },
    { grade: 1.6, expected: "good" },
    { grade: 2.5, expected: "good" },
    { grade: 2.6, expected: "satisfactory" },
    { grade: 3.5, expected: "satisfactory" },
    { grade: 3.6, expected: "sufficient" },
    { grade: 4.0, expected: "sufficient" },
    { grade: 4.3, expected: "insufficient" },
    { grade: 5.0, expected: "insufficient" },
  ])("grade $grade -> $expected", ({ grade, expected }) => {
    expect(gradeLabel(grade)).toBe(expected);
  });

  it("throws for an invalid grade", () => {
    expect(() => gradeLabel(6.0)).toThrow(RangeError);
  });
});
