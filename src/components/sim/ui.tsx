import type { ReactNode } from "react";

/** Simple card section with a title, used across the dashboard. */
export function Section({ title, icon, children, className = "" }: { title: string; icon?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`rounded-lg border border-border bg-card p-5 ${className}`}>
      <h2 className="mb-4 flex items-center gap-2 text-lg font-semibold text-primary">
        {icon}
        {title}
      </h2>
      {children}
    </section>
  );
}

/** Metric tile for the dashboard overview. */
export function Metric({ label, value, unit, tone = "default" }: { label: string; value: string; unit?: string; tone?: "default" | "success" }) {
  const toneCls = tone === "success" ? "bg-success-soft border-success/30" : "bg-secondary border-accent/30";
  const valCls = tone === "success" ? "text-success" : "text-primary";
  return (
    <div className={`rounded-lg border p-4 ${toneCls}`}>
      <div className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</div>
      <div className={`mt-1 font-mono text-3xl font-semibold ${valCls}`}>
        {value}
        {unit && <span className="ml-1 text-base font-normal text-muted-foreground">{unit}</span>}
      </div>
    </div>
  );
}
