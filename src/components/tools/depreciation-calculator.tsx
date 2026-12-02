"use client";

import * as React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const fmt = (n: number) => `$${n.toLocaleString("en-JM", { maximumFractionDigits: 0 })}`;

/** Straight-line and reducing-balance depreciation schedule builder. */
export function DepreciationCalculator() {
  const [method, setMethod] = React.useState<"straight" | "reducing">("straight");
  const [cost, setCost] = React.useState(500000);
  const [residual, setResidual] = React.useState(50000);
  const [years, setYears] = React.useState(5);
  const [rate, setRate] = React.useState(20);

  const rows: { year: number; depreciation: number; carrying: number }[] = [];
  if (method === "straight") {
    const annual = (cost - residual) / Math.max(years, 1);
    let carrying = cost;
    for (let y = 1; y <= years; y++) {
      carrying -= annual;
      rows.push({ year: y, depreciation: annual, carrying: Math.max(carrying, residual) });
    }
  } else {
    let carrying = cost;
    for (let y = 1; y <= years; y++) {
      const dep = carrying * (rate / 100);
      carrying -= dep;
      rows.push({ year: y, depreciation: dep, carrying });
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Depreciation calculator</CardTitle>
        <p className="text-xs text-muted-foreground">
          POA Section 6 — End of Period Adjustments. Build a depreciation schedule using either method.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="space-y-1.5">
            <Label>Method</Label>
            <Select value={method} onValueChange={(v) => setMethod(v as typeof method)}>
              <SelectTrigger className="h-10"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="straight">Straight-line</SelectItem>
                <SelectItem value="reducing">Reducing balance</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <Label>Cost ($)</Label>
            <Input type="number" value={cost} onChange={(e) => setCost(Number(e.target.value) || 0)} className="h-10" />
          </div>
          {method === "straight" ? (
            <div className="space-y-1.5">
              <Label>Residual value ($)</Label>
              <Input type="number" value={residual} onChange={(e) => setResidual(Number(e.target.value) || 0)} className="h-10" />
            </div>
          ) : (
            <div className="space-y-1.5">
              <Label>Rate (%)</Label>
              <Input type="number" value={rate} onChange={(e) => setRate(Number(e.target.value) || 0)} className="h-10" />
            </div>
          )}
          <div className="space-y-1.5">
            <Label>Useful life (years)</Label>
            <Input type="number" min={1} max={10} value={years} onChange={(e) => setYears(Math.max(1, Number(e.target.value) || 1))} className="h-10" />
          </div>
        </div>

        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Year</TableHead>
                <TableHead className="text-right">Depreciation</TableHead>
                <TableHead className="text-right">Carrying value</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((r) => (
                <TableRow key={r.year}>
                  <TableCell>{r.year}</TableCell>
                  <TableCell className="text-right font-mono text-[13px]">{fmt(r.depreciation)}</TableCell>
                  <TableCell className="text-right font-mono text-[13px]">{fmt(r.carrying)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <p className="text-xs text-muted-foreground">
          {method === "straight"
            ? "Straight-line: the same amount is depreciated every year — (Cost − Residual value) ÷ Useful life."
            : "Reducing balance: depreciation is a fixed rate applied to the carrying value remaining each year, so it falls over time."}
        </p>
      </CardContent>
    </Card>
  );
}
