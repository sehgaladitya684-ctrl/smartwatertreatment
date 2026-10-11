// Core water-treatment model: sequential removal with stage efficiencies.
// T_out = T_in × (1 − E/100) for each stage (simple material balance).

export interface Inputs {
  t0: number; // initial turbidity, NTU
  e1: number; // coagulation efficiency, %
  e2: number; // sedimentation efficiency, %
  e3: number; // filtration efficiency, %
}

export const DEFAULTS: Inputs = { t0: 100, e1: 30, e2: 40, e3: 50 };

/** Clamp an efficiency to 0–100 and turbidity to ≥ 0 (input validation). */
export const clampEff = (v: number) => (Number.isFinite(v) ? Math.min(100, Math.max(0, v)) : 0);
export const clampTurb = (v: number) => (Number.isFinite(v) ? Math.max(0, v) : 0);

export function simulate(i: Inputs) {
  const t0 = clampTurb(i.t0);
  const t1 = t0 * (1 - clampEff(i.e1) / 100);
  const t2 = t1 * (1 - clampEff(i.e2) / 100);
  const t3 = t2 * (1 - clampEff(i.e3) / 100);
  // Guard against division by zero when raw water has zero turbidity.
  const overall = t0 === 0 ? 0 : ((t0 - t3) / t0) * 100;
  return { t0, t1, t2, t3, overall };
}

export const fmt = (n: number, d = 2) => Number(n.toFixed(d)).toString();
