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

/** Series/parallel resistor calculator applying Ohm's law. */
export function CircuitCalculator() {
  const [mode, setMode] = React.useState<"series" | "parallel">("series");
  const [r1, setR1] = React.useState(10);
  const [r2, setR2] = React.useState(20);
  const [voltage, setVoltage] = React.useState(12);

  const total =
    mode === "series"
      ? r1 + r2
      : r1 > 0 && r2 > 0
        ? (r1 * r2) / (r1 + r2)
        : 0;
  const current = total > 0 ? voltage / total : 0;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Circuit calculator</CardTitle>
        <p className="text-xs text-muted-foreground">
          Section D — Electricity. Combine two resistors in series or parallel and apply Ohm&apos;s law (V = IR).
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="space-y-1.5">
            <Label>Arrangement</Label>
            <Select value={mode} onValueChange={(v) => setMode(v as typeof mode)}>
              <SelectTrigger className="h-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="series">Series</SelectItem>
                <SelectItem value="parallel">Parallel</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>R1 (Ω)</Label>
            <Input type="number" value={r1} onChange={(e) => setR1(Number(e.target.value) || 0)} className="h-10" />
          </div>
          <div className="space-y-1.5">
            <Label>R2 (Ω)</Label>
            <Input type="number" value={r2} onChange={(e) => setR2(Number(e.target.value) || 0)} className="h-10" />
          </div>
          <div className="space-y-1.5">
            <Label>Supply V (V)</Label>
            <Input type="number" value={voltage} onChange={(e) => setVoltage(Number(e.target.value) || 0)} className="h-10" />
          </div>
        </div>

        {/* simple circuit diagram */}
        <svg viewBox="0 0 240 100" className="mx-auto block h-auto w-full max-w-xs rounded-lg border bg-card">
          <rect x="4" y="4" width="232" height="92" fill="none" stroke="currentColor" strokeOpacity={0.3} />
          {mode === "series" ? (
            <>
              <line x1="10" y1="50" x2="80" y2="50" stroke="var(--primary)" strokeWidth={2} />
              <rect x="80" y="38" width="40" height="24" fill="none" stroke="var(--primary)" strokeWidth={2} />
              <text x="100" y="54" textAnchor="middle" fontSize="11" fill="currentColor">R1</text>
              <line x1="120" y1="50" x2="150" y2="50" stroke="var(--primary)" strokeWidth={2} />
              <rect x="150" y="38" width="40" height="24" fill="none" stroke="var(--primary)" strokeWidth={2} />
              <text x="170" y="54" textAnchor="middle" fontSize="11" fill="currentColor">R2</text>
              <line x1="190" y1="50" x2="230" y2="50" stroke="var(--primary)" strokeWidth={2} />
            </>
          ) : (
            <>
              <line x1="10" y1="50" x2="60" y2="50" stroke="var(--primary)" strokeWidth={2} />
              <line x1="60" y1="20" x2="60" y2="80" stroke="var(--primary)" strokeWidth={2} />
              <line x1="60" y1="30" x2="100" y2="30" stroke="var(--primary)" strokeWidth={2} />
              <rect x="100" y="18" width="40" height="24" fill="none" stroke="var(--primary)" strokeWidth={2} />
              <text x="120" y="34" textAnchor="middle" fontSize="10" fill="currentColor">R1</text>
              <line x1="140" y1="30" x2="180" y2="30" stroke="var(--primary)" strokeWidth={2} />
              <line x1="60" y1="70" x2="100" y2="70" stroke="var(--primary)" strokeWidth={2} />
              <rect x="100" y="58" width="40" height="24" fill="none" stroke="var(--primary)" strokeWidth={2} />
              <text x="120" y="74" textAnchor="middle" fontSize="10" fill="currentColor">R2</text>
              <line x1="140" y1="70" x2="180" y2="70" stroke="var(--primary)" strokeWidth={2} />
              <line x1="180" y1="20" x2="180" y2="80" stroke="var(--primary)" strokeWidth={2} />
              <line x1="180" y1="50" x2="230" y2="50" stroke="var(--primary)" strokeWidth={2} />
            </>
          )}
        </svg>

        <div className="rounded-lg bg-muted/50 p-3 text-sm">
          <p>
            Total resistance:{" "}
            <strong className="font-mono text-primary">{total.toFixed(2)} Ω</strong>
          </p>
          <p className="mt-1">
            Current from supply (I = V/R):{" "}
            <strong className="font-mono text-primary">{current.toFixed(3)} A</strong>
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            {mode === "series"
              ? "Series: resistances simply add (R = R1 + R2); the same current flows through both."
              : "Parallel: 1/R = 1/R1 + 1/R2; each resistor has the full supply voltage across it."}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
