import { clampEff, clampTurb, type Inputs } from "@/lib/water";

/** One labelled control: slider + number box kept in sync. */
function Field({ label, value, max, unit, onChange, isEff }: { label: string; value: number; max: number; unit: string; onChange: (v: number) => void; isEff: boolean }) {
  const set = (raw: string) => {
    const n = parseFloat(raw);
    onChange(isEff ? clampEff(n) : clampTurb(n)); // validation
  };
  return (
    <div>
      <div className="mb-1 flex items-center justify-between gap-2">
        <label className="text-sm font-medium text-foreground">{label}</label>
        <div className="flex items-center gap-1">
          <input
            type="number"
            min={0}
            max={isEff ? 100 : undefined}
            step="any"
            value={value}
            onChange={(e) => set(e.target.value)}
            className="w-24 rounded-md border border-input bg-background px-2 py-1 text-right font-mono text-sm focus:outline-none focus:ring-2 focus:ring-ring"
          />
          <span className="w-8 text-xs text-muted-foreground">{unit}</span>
        </div>
      </div>
      <input type="range" min={0} max={max} step={1} value={Math.min(value, max)} onChange={(e) => set(e.target.value)} className="w-full accent-[var(--primary)]" aria-label={label} />
    </div>
  );
}

export function InputPanel({ inputs, onChange }: { inputs: Inputs; onChange: (i: Inputs) => void }) {
  const upd = (k: keyof Inputs) => (v: number) => onChange({ ...inputs, [k]: v });
  return (
    <div className="space-y-5">
      <Field label="Initial turbidity (T₀)" value={inputs.t0} max={1000} unit="NTU" onChange={upd("t0")} isEff={false} />
      <p className="rounded-md bg-muted px-3 py-2 text-xs text-muted-foreground">
        Efficiencies below are <strong>assumed model inputs</strong>, not guaranteed real-world performance.
      </p>
      <Field label="Coagulation efficiency (E₁)" value={inputs.e1} max={100} unit="%" onChange={upd("e1")} isEff />
      <Field label="Sedimentation efficiency (E₂)" value={inputs.e2} max={100} unit="%" onChange={upd("e2")} isEff />
      <Field label="Filtration efficiency (E₃)" value={inputs.e3} max={100} unit="%" onChange={upd("e3")} isEff />
    </div>
  );
}
