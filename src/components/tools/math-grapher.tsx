"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

/** Interactive graph tool for Relations, Functions and Graphs. */
export function MathGrapher() {
  const [mode, setMode] = React.useState<"linear" | "quadratic">("quadratic");
  const [a, setA] = React.useState(1);
  const [b, setB] = React.useState(-2);
  const [c, setC] = React.useState(-3);

  const W = 320;
  const H = 320;
  const scale = 16; // px per unit, -10..10

  const f = React.useCallback(
    (x: number) => (mode === "linear" ? a * x + b : a * x * x + b * x + c),
    [a, b, c, mode],
  );

  const points = React.useMemo(() => {
    const pts: string[] = [];
    for (let px = 0; px <= W; px += 2) {
      const x = (px - W / 2) / scale;
      const y = f(x);
      const py = H / 2 - y * scale;
      if (py >= -50 && py <= H + 50) pts.push(`${px},${py.toFixed(1)}`);
    }
    return pts.join(" ");
  }, [f]);

  // Roots for quadratic (real only)
  const disc = b * b - 4 * a * c;
  const roots =
    mode === "quadratic" && a !== 0 && disc >= 0
      ? [(-b - Math.sqrt(disc)) / (2 * a), (-b + Math.sqrt(disc)) / (2 * a)]
      : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Interactive graph plotter</CardTitle>
        <p className="text-xs text-muted-foreground">
          CSEC Section 7 — Relations, Functions and Graphs. Change the
          coefficients and watch the curve respond.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="space-y-1.5">
            <Label>Type</Label>
            <Select value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
              <SelectTrigger className="h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="linear">y = ax + b</SelectItem>
                <SelectItem value="quadratic">y = ax² + bx + c</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <NumberField label="a" value={a} onChange={setA} />
          <NumberField label="b" value={b} onChange={setB} />
          {mode === "quadratic" && (
            <NumberField label="c" value={c} onChange={setC} />
          )}
        </div>

        <div className="overflow-x-auto">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mx-auto block h-auto w-full max-w-sm rounded-lg border bg-card"
            role="img"
            aria-label="Graph of the chosen function"
          >
            {/* grid */}
            {Array.from({ length: 21 }, (_, i) => i * scale).map((p) => (
              <g key={p} stroke="currentColor" strokeOpacity={0.08}>
                <line x1={p} y1={0} x2={p} y2={H} />
                <line x1={0} y1={p} x2={W} y2={p} />
              </g>
            ))}
            {/* axes */}
            <line x1={0} y1={H / 2} x2={W} y2={H / 2} stroke="currentColor" strokeOpacity={0.45} />
            <line x1={W / 2} y1={0} x2={W / 2} y2={H} stroke="currentColor" strokeOpacity={0.45} />
            {/* curve */}
            <polyline
              points={points}
              fill="none"
              stroke="var(--primary)"
              strokeWidth={2.5}
            />
            {/* roots */}
            {roots?.map(
              (r, i) =>
                Math.abs(r) <= 10 && (
                  <circle
                    key={i}
                    cx={W / 2 + r * scale}
                    cy={H / 2}
                    r={4}
                    fill="var(--gold)"
                    stroke="currentColor"
                  />
                ),
            )}
          </svg>
        </div>

        <div className="rounded-lg bg-muted/50 p-3 text-sm">
          <p className="font-mono">
            y = {mode === "linear" ? `${a}x + ${b}` : `${a}x² + ${b}x + ${c}`}
          </p>
          {mode === "quadratic" && a !== 0 && (
            <p className="mt-1 text-xs text-muted-foreground">
              Discriminant b² − 4ac = {disc.toFixed(2)} →{" "}
              {disc > 0
                ? `two real roots: x = ${roots![0].toFixed(2)}, x = ${roots![1].toFixed(2)}`
                : disc === 0
                  ? `one repeated root: x = ${(-b / (2 * a)).toFixed(2)}`
                  : "no real roots (curve does not cross the x-axis)"}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

function NumberField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (n: number) => void;
}) {
  return (
    <div className="space-y-1.5">
      <Label>{label}</Label>
      <Input
        type="number"
        inputMode="decimal"
        step="0.5"
        value={value}
        onChange={(e) => onChange(Number(e.target.value) || 0)}
        className="h-10"
      />
    </div>
  );
}
