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

type FormulaKey = "v=u+at" | "s=ut+0.5at2" | "F=ma" | "rho=m/V" | "P=F/A" | "v=f*lambda";

const formulas: Record<
  FormulaKey,
  {
    label: string;
    inputs: { key: string; label: string; unit: string }[];
    compute: (v: Record<string, number>) => { value: number; unit: string };
    note: string;
  }
> = {
  "v=u+at": {
    label: "v = u + at (final velocity)",
    inputs: [
      { key: "u", label: "Initial velocity u", unit: "m/s" },
      { key: "a", label: "Acceleration a", unit: "m/s²" },
      { key: "t", label: "Time t", unit: "s" },
    ],
    compute: (x) => ({ value: x.u + x.a * x.t, unit: "m/s" }),
    note: "Section A — Mechanics. Uniformly accelerated motion.",
  },
  "s=ut+0.5at2": {
    label: "s = ut + ½at² (displacement)",
    inputs: [
      { key: "u", label: "Initial velocity u", unit: "m/s" },
      { key: "a", label: "Acceleration a", unit: "m/s²" },
      { key: "t", label: "Time t", unit: "s" },
    ],
    compute: (x) => ({ value: x.u * x.t + 0.5 * x.a * x.t * x.t, unit: "m" }),
    note: "Section A — Mechanics. Uniformly accelerated motion.",
  },
  "F=ma": {
    label: "F = ma (Newton's second law)",
    inputs: [
      { key: "m", label: "Mass m", unit: "kg" },
      { key: "a", label: "Acceleration a", unit: "m/s²" },
    ],
    compute: (x) => ({ value: x.m * x.a, unit: "N" }),
    note: "Section A — Mechanics. Force, mass and acceleration.",
  },
  "rho=m/V": {
    label: "ρ = m / V (density)",
    inputs: [
      { key: "m", label: "Mass m", unit: "kg" },
      { key: "V", label: "Volume V", unit: "m³" },
    ],
    compute: (x) => ({ value: x.V === 0 ? NaN : x.m / x.V, unit: "kg/m³" }),
    note: "Section A — Mechanics. Density of a substance.",
  },
  "P=F/A": {
    label: "P = F / A (pressure)",
    inputs: [
      { key: "F", label: "Force F", unit: "N" },
      { key: "A", label: "Area A", unit: "m²" },
    ],
    compute: (x) => ({ value: x.A === 0 ? NaN : x.F / x.A, unit: "Pa" }),
    note: "Section A — Mechanics. Pressure on a surface.",
  },
  "v=f*lambda": {
    label: "v = fλ (wave speed)",
    inputs: [
      { key: "f", label: "Frequency f", unit: "Hz" },
      { key: "lambda", label: "Wavelength λ", unit: "m" },
    ],
    compute: (x) => ({ value: x.f * x.lambda, unit: "m/s" }),
    note: "Section C — Waves and Optics. The wave equation, works for any wave type.",
  },
};

export function PhysicsCalculator() {
  const [formula, setFormula] = React.useState<FormulaKey>("v=u+at");
  const [values, setValues] = React.useState<Record<string, number>>({});

  const def = formulas[formula];
  const ready = def.inputs.every((i) => Number.isFinite(values[i.key]));
  const result = ready ? def.compute(values) : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Formula calculator</CardTitle>
        <p className="text-xs text-muted-foreground">
          CSEC Physics formulas with instant calculation. Always include units
          in your written answers.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-1.5">
          <Label>Formula</Label>
          <Select
            value={formula}
            onValueChange={(v) => {
              setFormula(v as FormulaKey);
              setValues({});
            }}
          >
            <SelectTrigger className="h-10 w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {Object.entries(formulas).map(([k, f]) => (
                <SelectItem key={k} value={k}>
                  {f.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {def.inputs.map((inp) => (
            <div key={inp.key} className="space-y-1.5">
              <Label>
                {inp.label}{" "}
                <span className="text-muted-foreground">({inp.unit})</span>
              </Label>
              <Input
                type="number"
                inputMode="decimal"
                value={values[inp.key] ?? ""}
                onChange={(e) =>
                  setValues((v) => ({
                    ...v,
                    [inp.key]: e.target.value === "" ? NaN : Number(e.target.value),
                  }))
                }
                className="h-10"
              />
            </div>
          ))}
        </div>

        <div className="rounded-lg bg-muted/50 p-3">
          {result && Number.isFinite(result.value) ? (
            <p className="text-sm">
              Result:{" "}
              <span className="font-mono text-base font-semibold text-primary">
                {Number(result.value.toFixed(4))} {result.unit}
              </span>
            </p>
          ) : (
            <p className="text-sm text-muted-foreground">
              Enter all values to calculate.
            </p>
          )}
          <p className="mt-1 text-xs text-muted-foreground">{def.note}</p>
        </div>
      </CardContent>
    </Card>
  );
}
