"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

/** Quadratic equation solver with full working — complements the grapher. */
export function QuadraticSolver() {
  const [a, setA] = React.useState(1);
  const [b, setB] = React.useState(-5);
  const [c, setC] = React.useState(6);

  const disc = b * b - 4 * a * c;
  const valid = a !== 0;
  const root1 = valid && disc >= 0 ? (-b - Math.sqrt(disc)) / (2 * a) : null;
  const root2 = valid && disc >= 0 ? (-b + Math.sqrt(disc)) / (2 * a) : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Quadratic equation solver</CardTitle>
        <p className="text-xs text-muted-foreground">
          Solves ax² + bx + c = 0 using the quadratic formula, with full working shown.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          <div className="space-y-1.5">
            <Label>a</Label>
            <Input type="number" value={a} onChange={(e) => setA(Number(e.target.value) || 0)} className="h-10" />
          </div>
          <div className="space-y-1.5">
            <Label>b</Label>
            <Input type="number" value={b} onChange={(e) => setB(Number(e.target.value) || 0)} className="h-10" />
          </div>
          <div className="space-y-1.5">
            <Label>c</Label>
            <Input type="number" value={c} onChange={(e) => setC(Number(e.target.value) || 0)} className="h-10" />
          </div>
        </div>

        {!valid ? (
          <p className="text-sm text-muted-foreground">
            &quot;a&quot; cannot be 0 — that would make it a linear equation.
          </p>
        ) : (
          <div className="space-y-2 rounded-lg bg-muted/50 p-3 text-sm">
            <p className="font-mono">
              {a}x² {b >= 0 ? "+" : "−"} {Math.abs(b)}x {c >= 0 ? "+" : "−"} {Math.abs(c)} = 0
            </p>
            <p className="text-xs text-muted-foreground">
              Discriminant: b² − 4ac = ({b})² − 4({a})({c}) = <strong>{disc}</strong>
            </p>
            {disc > 0 && root1 !== null && root2 !== null ? (
              <p>
                Two real roots: <strong className="text-primary">x = {root1.toFixed(3)}</strong> or{" "}
                <strong className="text-primary">x = {root2.toFixed(3)}</strong>
              </p>
            ) : disc === 0 && root1 !== null ? (
              <p>
                One repeated root: <strong className="text-primary">x = {root1.toFixed(3)}</strong>
              </p>
            ) : (
              <p className="text-muted-foreground">
                No real roots — the discriminant is negative, so the graph never crosses the x-axis.
              </p>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
