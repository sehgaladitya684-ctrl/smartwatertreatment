import { ArrowRight, ArrowDown, Droplets, FlaskConical, Layers, Filter, GlassWater } from "lucide-react";
import { Fragment } from "react";
import { fmt } from "@/lib/water";

type R = { t0: number; t1: number; t2: number; t3: number };

/** Process-flow diagram: Raw → Coagulation → Sedimentation → Filtration → Output. */
export function FlowDiagram({ r, eff }: { r: R; eff: [number, number, number] }) {
  const stages = [
    { name: "Raw Water Input", icon: Droplets, t: r.t0, note: "Feed" },
    { name: "Coagulation", icon: FlaskConical, t: r.t1, note: `E₁ = ${fmt(eff[0])}%` },
    { name: "Sedimentation", icon: Layers, t: r.t2, note: `E₂ = ${fmt(eff[1])}%` },
    { name: "Filtration", icon: Filter, t: r.t3, note: `E₃ = ${fmt(eff[2])}%` },
    { name: "Predicted Treated Water", icon: GlassWater, t: r.t3, note: "Output", out: true },
  ];
  return (
    <div className="flex flex-col items-stretch gap-2 lg:flex-row lg:items-center">
      {stages.map((s, i) => (
        <Fragment key={s.name}>
          <div className={`flex-1 rounded-lg border-2 p-3 text-center ${s.out ? "border-success bg-success-soft" : i === 0 ? "border-accent bg-secondary" : "border-primary/30 bg-background"}`}>
            <s.icon className={`mx-auto h-7 w-7 ${s.out ? "text-success" : "text-primary"}`} />
            <div className="mt-1 text-sm font-semibold text-primary">{s.name}</div>
            <div className="text-xs text-muted-foreground">{s.note}</div>
            <div className="mt-1 font-mono text-lg font-semibold text-foreground">{fmt(s.t)} NTU</div>
          </div>
          {i < stages.length - 1 && (
            <div className="flex justify-center text-accent">
              <ArrowRight className="hidden h-6 w-6 lg:block" />
              <ArrowDown className="h-6 w-6 lg:hidden" />
            </div>
          )}
        </Fragment>
      ))}
    </div>
  );
}
