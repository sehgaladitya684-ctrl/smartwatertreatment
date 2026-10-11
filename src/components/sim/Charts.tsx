import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { fmt } from "@/lib/water";

type R = { t0: number; t1: number; t2: number; t3: number; overall: number };

const C1 = "var(--chart-1)", C2 = "var(--chart-2)", C3 = "var(--chart-3)";

export function Charts({ r, eff }: { r: R; eff: [number, number, number] }) {
  // A. Turbidity profile across the process
  const line = [
    { stage: "Raw", T: +fmt(r.t0) },
    { stage: "Coagulation", T: +fmt(r.t1) },
    { stage: "Sedimentation", T: +fmt(r.t2) },
    { stage: "Filtration", T: +fmt(r.t3) },
  ];
  // B. Inlet vs outlet turbidity for each unit
  const bars = [
    { stage: "Coagulation", Inlet: +fmt(r.t0), Outlet: +fmt(r.t1) },
    { stage: "Sedimentation", Inlet: +fmt(r.t1), Outlet: +fmt(r.t2) },
    { stage: "Filtration", Inlet: +fmt(r.t2), Outlet: +fmt(r.t3) },
  ];
  // C. Efficiency summary (stage-wise + overall)
  const effs = [
    { stage: "Coagulation", E: eff[0] },
    { stage: "Sedimentation", E: eff[1] },
    { stage: "Filtration", E: eff[2] },
    { stage: "Overall", E: +fmt(r.overall) },
  ];
  const box = "rounded-lg border border-border bg-background p-3";
  const h = "mb-2 text-sm font-semibold text-primary";
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className={box}>
        <div className={h}>A. Turbidity at each stage (NTU)</div>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={line}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="stage" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip />
            <Line type="monotone" dataKey="T" name="Turbidity" stroke={C1} strokeWidth={2} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className={box}>
        <div className={h}>B. Before vs after each stage (NTU)</div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={bars}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="stage" fontSize={11} />
            <YAxis fontSize={11} />
            <Tooltip />
            <Legend />
            <Bar dataKey="Inlet" fill={C2} isAnimationActive={false} />
            <Bar dataKey="Outlet" fill={C1} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className={box}>
        <div className={h}>C. Removal efficiency summary (%)</div>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={effs}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="stage" fontSize={11} />
            <YAxis domain={[0, 100]} fontSize={11} />
            <Tooltip />
            <Bar dataKey="E" name="Efficiency %" fill={C3} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
