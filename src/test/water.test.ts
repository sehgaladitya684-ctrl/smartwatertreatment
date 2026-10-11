import { describe, it, expect } from "vitest";
import { simulate, DEFAULTS } from "@/lib/water";

describe("water model", () => {
  it("default inputs give 70 / 42 / 21 NTU and 79%", () => {
    const r = simulate(DEFAULTS);
    expect(r.t1).toBeCloseTo(70);
    expect(r.t2).toBeCloseTo(42);
    expect(r.t3).toBeCloseTo(21);
    expect(r.overall).toBeCloseTo(79);
  });
  it("zero turbidity does not divide by zero", () => {
    expect(simulate({ ...DEFAULTS, t0: 0 }).overall).toBe(0);
  });
  it("clamps efficiencies above 100 and negative turbidity", () => {
    expect(simulate({ t0: 100, e1: 150, e2: 0, e3: 0 }).t3).toBe(0);
    expect(simulate({ ...DEFAULTS, t0: -5 }).t0).toBe(0);
  });
});
