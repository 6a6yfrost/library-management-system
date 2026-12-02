import { describe, expect, it } from "@jest/globals";
import { calculateFine } from "./fine-calculator";

describe("calculateFine", () => {
  const rate = 0.5; // $0.50 per day late

  it("returns 0 when returned on the due date", () => {
    const due = new Date("2026-01-10T00:00:00Z");
    expect(calculateFine(due, new Date("2026-01-10T00:00:00Z"), rate)).toBe(0);
  });

  it("returns 0 when returned before the due date", () => {
    const due = new Date("2026-01-10T00:00:00Z");
    expect(calculateFine(due, new Date("2026-01-05T00:00:00Z"), rate)).toBe(0);
  });

  it("calculates fine for a late return", () => {
    const due = new Date("2026-01-10T00:00:00Z");
    const returned = new Date("2026-01-15T00:00:00Z"); // 5 days late
    expect(calculateFine(due, returned, rate)).toBe(2.5); // 5 * 0.5
  });

  it("rounds partial days up", () => {
    const due = new Date("2026-01-10T00:00:00Z");
    const returned = new Date("2026-01-11T06:00:00Z"); // 1.25 days → 2
    expect(calculateFine(due, returned, rate)).toBe(1.0);
  });
});