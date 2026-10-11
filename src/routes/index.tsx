import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Activity, BookOpen, Calculator, ClipboardList, GitCompare, Info, Printer, RotateCcw, Save, SlidersHorizontal, Table2, Trash2, TriangleAlert, Workflow } from "lucide-react";
import { DEFAULTS, simulate, fmt, type Inputs } from "@/lib/water";
import { Section, Metric } from "@/components/sim/ui";
import { InputPanel } from "@/components/sim/Inputs";
import { FlowDiagram } from "@/components/sim/FlowDiagram";
import { Charts } from "@/components/sim/Charts";

const TITLE = "Smart Water Treatment Process Simulator — BIET Jhansi";
const DESC = "Interactive educational simulator of coagulation, sedimentation and filtration with stage-wise turbidity material balance.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
    ],
  }),
  component: Index,
});

type Scenario = { name: string; inputs: Inputs };

const btn = "inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors";
const btnPrimary = `${btn} bg-primary text-primary-foreground hover:bg-primary/90`;
const btnOutline = `${btn} border border-border bg-background text-primary hover:bg-secondary`;

function Index() {
  // Single source of truth: every view derives from these inputs.
  const [inputs, setInputs] = useState<Inputs>(DEFAULTS);
  const [scenarios, setScenarios] = useState<Scenario[]>([]); // session-only
  const [name, setName] = useState("");
  const r = simulate(inputs);
  const eff: [number, number, number] = [inputs.e1, inputs.e2, inputs.e3];

  const saveScenario = () => {
    if (scenarios.length >= 3) return;
    setScenarios([...scenarios, { name: name.trim() || `Scenario ${scenarios.length + 1}`, inputs }]);
    setName("");
  };

  const rows = [
    { stage: "Coagulation", e: inputs.e1, tin: r.t0, tout: r.t1 },
    { stage: "Sedimentation", e: inputs.e2, tin: r.t1, tout: r.t2 },
    { stage: "Filtration", e: inputs.e3, tin: r.t2, tout: r.t3 },
  ];

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="border-b border-border bg-secondary">
        <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4 px-4 py-6">
          <div>
            <div className="text-xs font-medium uppercase tracking-widest text-accent-foreground/70">B.Tech Chemical Engineering · Mini-Project · BIET Jhansi</div>
            <h1 className="mt-1 text-2xl font-bold text-primary sm:text-3xl">Smart Water Treatment Process Simulator</h1>
            <p className="mt-1 max-w-2xl text-sm text-muted-foreground">Follow raw water through coagulation, sedimentation and filtration, and see how each unit operation changes predicted turbidity.</p>
          </div>
          <div className="no-print flex gap-2">
            <button className={btnOutline} onClick={() => setInputs(DEFAULTS)}><RotateCcw className="h-4 w-4" />Restore defaults</button>
            <button className={btnPrimary} onClick={() => window.print()}><Printer className="h-4 w-4" />Print report</button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6">
        {/* Dashboard overview */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Metric label="Initial turbidity" value={fmt(r.t0)} unit="NTU" />
          <Metric label="Predicted final turbidity" value={fmt(r.t3)} unit="NTU" tone="success" />
          <Metric label="Overall predicted removal" value={fmt(r.overall)} unit="%" tone="success" />
        </div>

        <Section title="Process Flow Diagram" icon={<Workflow className="h-5 w-5" />}>
          <FlowDiagram r={r} eff={eff} />
        </Section>

        <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
          <Section title="Input Control Panel" icon={<SlidersHorizontal className="h-5 w-5" />} className="no-print">
            <InputPanel inputs={inputs} onChange={setInputs} />
          </Section>

          <Section title="Stage-by-Stage Results" icon={<Table2 className="h-5 w-5" />}>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-muted-foreground">
                    <th className="py-2 pr-3">Stage</th><th className="py-2 pr-3">Assumed E (%)</th><th className="py-2 pr-3">Inlet (NTU)</th><th className="py-2 pr-3">Outlet (NTU)</th><th className="py-2">Removed (NTU)</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {rows.map((x) => (
                    <tr key={x.stage} className="border-b border-border">
                      <td className="py-2 pr-3 font-sans font-medium text-primary">{x.stage}</td>
                      <td className="py-2 pr-3">{fmt(x.e)}</td><td className="py-2 pr-3">{fmt(x.tin)}</td><td className="py-2 pr-3">{fmt(x.tout)}</td><td className="py-2">{fmt(x.tin - x.tout)}</td>
                    </tr>
                  ))}
                  <tr className="bg-success-soft font-semibold">
                    <td className="py-2 pr-3 font-sans text-success">Overall</td>
                    <td className="py-2 pr-3 text-success">{fmt(r.overall)}</td><td className="py-2 pr-3">{fmt(r.t0)}</td><td className="py-2 pr-3">{fmt(r.t3)}</td><td className="py-2">{fmt(r.t0 - r.t3)}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4 rounded-md bg-muted p-3 font-mono text-xs leading-relaxed text-muted-foreground">
              T₁ = T₀(1 − E₁/100) · T₂ = T₁(1 − E₂/100) · T₃ = T₂(1 − E₃/100)<br />
              Overall (%) = (T₀ − T₃)/T₀ × 100
            </div>
          </Section>
        </div>

        <Section title="Interactive Charts" icon={<Activity className="h-5 w-5" />}>
          <Charts r={r} eff={eff} />
        </Section>

        <Section title="Scenario Comparison" icon={<GitCompare className="h-5 w-5" />}>
          <div className="no-print mb-4 flex flex-wrap gap-2">
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Scenario name" className="rounded-md border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            <button className={btnPrimary} onClick={saveScenario} disabled={scenarios.length >= 3}><Save className="h-4 w-4" />Save current ({scenarios.length}/3)</button>
            <button className={btnOutline} onClick={() => setScenarios([])}><Trash2 className="h-4 w-4" />Reset scenarios</button>
          </div>
          {scenarios.length === 0 ? (
            <p className="text-sm text-muted-foreground">No scenarios saved yet. Adjust inputs and save up to three to compare (kept only for this browser session).</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead><tr className="border-b border-border text-left text-muted-foreground"><th className="py-2 pr-3">Name</th><th className="py-2 pr-3">T₀ (NTU)</th><th className="py-2 pr-3">E₁/E₂/E₃ (%)</th><th className="py-2 pr-3">Final T (NTU)</th><th className="py-2">Overall (%)</th></tr></thead>
                <tbody className="font-mono">
                  {scenarios.map((s, i) => {
                    const sr = simulate(s.inputs);
                    return (
                      <tr key={i} className="border-b border-border">
                        <td className="py-2 pr-3 font-sans font-medium text-primary">{s.name}</td>
                        <td className="py-2 pr-3">{fmt(sr.t0)}</td>
                        <td className="py-2 pr-3">{fmt(s.inputs.e1)} / {fmt(s.inputs.e2)} / {fmt(s.inputs.e3)}</td>
                        <td className="py-2 pr-3">{fmt(sr.t3)}</td>
                        <td className="py-2 font-semibold text-success">{fmt(sr.overall)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </Section>

        <div className="grid gap-6 lg:grid-cols-2">
          <Section title="Process Information" icon={<Info className="h-5 w-5" />}>
            <dl className="space-y-3 text-sm">
              <div><dt className="font-semibold text-primary">Coagulation</dt><dd className="text-muted-foreground">A chemical treatment (e.g. alum dosing) that helps fine suspended particles aggregate into larger flocs.</dd></div>
              <div><dt className="font-semibold text-primary">Sedimentation</dt><dd className="text-muted-foreground">Heavier flocs settle under gravity in a clarifier and are removed as sludge.</dd></div>
              <div><dt className="font-semibold text-primary">Filtration</dt><dd className="text-muted-foreground">A filter medium (sand, gravel) removes remaining suspended particles.</dd></div>
            </dl>
            <h3 className="mt-5 mb-2 text-sm font-semibold text-primary">Chemical engineering concepts</h3>
            <ul className="space-y-1.5 text-sm text-muted-foreground">
              <li><strong className="text-foreground">Unit operations:</strong> each stage is a distinct physical/chemical step in series.</li>
              <li><strong className="text-foreground">Material balance:</strong> inlet = outlet + removed, applied to turbidity at every stage.</li>
              <li><strong className="text-foreground">Separation processes:</strong> settling and filtration separate solids from liquid.</li>
              <li><strong className="text-foreground">Process efficiency:</strong> overall removal = 1 − Π(1 − Eᵢ), not the sum of stage efficiencies.</li>
              <li><strong className="text-foreground">Environmental engineering:</strong> applying these principles to water quality.</li>
            </ul>
          </Section>

          <Section title="Sample Calculation (default values)" icon={<Calculator className="h-5 w-5" />}>
            <div className="space-y-1.5 font-mono text-sm">
              <div>T₀ = 100 NTU</div>
              <div>T₁ = 100 × (1 − 30/100) = <strong className="text-primary">70 NTU</strong></div>
              <div>T₂ = 70 × (1 − 40/100) = <strong className="text-primary">42 NTU</strong></div>
              <div>T₃ = 42 × (1 − 50/100) = <strong className="text-primary">21 NTU</strong></div>
              <div>Overall = (100 − 21)/100 × 100 = <strong className="text-success">79 %</strong></div>
            </div>
            <h3 className="mt-5 mb-2 text-sm font-semibold text-primary">How to use</h3>
            <ol className="list-decimal space-y-1 pl-5 text-sm text-muted-foreground">
              <li>Set the initial turbidity and the three assumed stage efficiencies.</li>
              <li>Watch the flow diagram, table and charts update instantly.</li>
              <li>Save up to three scenarios and compare them.</li>
              <li>Print the report or restore defaults at any time.</li>
            </ol>
          </Section>
        </div>

        <Section title="Project Overview" icon={<BookOpen className="h-5 w-5" />}>
          <div className="grid gap-5 text-sm text-muted-foreground md:grid-cols-2 lg:grid-cols-4">
            <div><h3 className="mb-1 font-semibold text-primary">Objectives</h3><p>Demonstrate how sequential unit operations reduce turbidity and illustrate material balance and treatment efficiency.</p></div>
            <div><h3 className="mb-1 font-semibold text-primary">Methodology</h3><p>Each stage removes a fixed fraction of incoming turbidity; outputs are computed in series and visualised.</p></div>
            <div><h3 className="mb-1 font-semibold text-primary">Assumptions</h3><p>Steady state, constant efficiencies, turbidity as the only quality parameter, no recycle or bypass streams.</p></div>
            <div><h3 className="mb-1 font-semibold text-primary">Limitations</h3><p>Ignores pH, dose, temperature, mixing, floc kinetics, filter clogging and other contaminants (microbes, dissolved solids).</p></div>
          </div>
        </Section>

        <div className="flex gap-3 rounded-lg border border-chart-4 bg-muted p-4 text-sm text-foreground">
          <TriangleAlert className="h-5 w-5 shrink-0 text-chart-5" />
          <p>“This application is an educational process simulation. Its results are based on user-defined assumptions and simplified calculations. They do not establish actual treatment performance or drinking-water safety. Real treatment efficiency depends on water composition, operating conditions, and equipment design. Laboratory validation is required.”</p>
        </div>

        <footer className="flex items-center gap-2 border-t border-border pt-4 text-xs text-muted-foreground">
          <ClipboardList className="h-4 w-4" /> Department of Chemical Engineering, BIET Jhansi · Educational mini-project
        </footer>
      </main>
    </div>
  );
}
