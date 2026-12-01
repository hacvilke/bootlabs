"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

/**
 * Trial balance practice — decide whether each account balance belongs in
 * the debit or credit column, then check the totals.
 */
const accounts = [
  { name: "Cash", amount: 85000, side: "debit" },
  { name: "Capital", amount: 150000, side: "credit" },
  { name: "Equipment", amount: 120000, side: "debit" },
  { name: "Accounts payable (creditors)", amount: 45000, side: "credit" },
  { name: "Sales", amount: 95000, side: "credit" },
  { name: "Purchases", amount: 60000, side: "debit" },
  { name: "Rent expense", amount: 18000, side: "debit" },
  { name: "Loan from NCB", amount: 40000, side: "credit" },
  { name: "Accounts receivable (debtors)", amount: 32000, side: "debit" },
  { name: "Drawings", amount: 15000, side: "debit" },
] as const;

const fmt = (n: number) => `$${n.toLocaleString("en-JM")}`;

export function LedgerPractice() {
  const [choices, setChoices] = React.useState<Record<string, "debit" | "credit">>({});
  const [checked, setChecked] = React.useState(false);

  const allAnswered = accounts.every((a) => choices[a.name]);
  const correctCount = accounts.filter((a) => choices[a.name] === a.side).length;

  const debitTotal = accounts
    .filter((a) => choices[a.name] === "debit")
    .reduce((s, a) => s + a.amount, 0);
  const creditTotal = accounts
    .filter((a) => choices[a.name] === "credit")
    .reduce((s, a) => s + a.amount, 0);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Trial balance practice</CardTitle>
        <p className="text-xs text-muted-foreground">
          POA Section 4 — Ledgers and the Trial Balance. Place each balance on
          the correct side. A correct trial balance has equal totals.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="overflow-x-auto rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Account</TableHead>
                <TableHead className="text-right">Balance</TableHead>
                <TableHead className="text-center">Dr</TableHead>
                <TableHead className="text-center">Cr</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {accounts.map((a) => {
                const pick = choices[a.name];
                const correct = checked && pick === a.side;
                const wrong = checked && pick && pick !== a.side;
                return (
                  <TableRow key={a.name} className={cn(wrong && "bg-destructive/5", correct && "bg-primary/5")}>
                    <TableCell className="min-w-44 text-[13px]">
                      {a.name}
                      {checked && (
                        <span className="ml-1.5 inline-flex align-middle">
                          {correct ? (
                            <Check className="size-3.5 text-primary" />
                          ) : (
                            <X className="size-3.5 text-destructive" />
                          )}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-mono text-[13px]">
                      {fmt(a.amount)}
                    </TableCell>
                    {(["debit", "credit"] as const).map((side) => (
                      <TableCell key={side} className="text-center">
                        <button
                          aria-label={`${a.name} ${side}`}
                          onClick={() => {
                            setChecked(false);
                            setChoices((c) => ({ ...c, [a.name]: side }));
                          }}
                          className={cn(
                            "size-6 rounded-full border-2 align-middle transition-colors",
                            pick === side
                              ? "border-primary bg-primary"
                              : "border-muted-foreground/30 hover:border-primary/60",
                          )}
                        />
                      </TableCell>
                    ))}
                  </TableRow>
                );
              })}
              <TableRow className="bg-muted/40 font-medium">
                <TableCell>Totals</TableCell>
                <TableCell />
                <TableCell className="text-center font-mono text-[13px]">
                  {fmt(debitTotal)}
                </TableCell>
                <TableCell className="text-center font-mono text-[13px]">
                  {fmt(creditTotal)}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>

        {checked && (
          <div
            className={cn(
              "rounded-lg border p-3 text-sm",
              correctCount === accounts.length
                ? "border-primary/40 bg-primary/5"
                : "border-amber-500/40 bg-amber-500/5",
            )}
          >
            <p className="font-medium">
              {correctCount} of {accounts.length} placed correctly.
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              Remember: assets, expenses and drawings carry debit balances;
              capital, liabilities and income carry credit balances. When every
              item is placed correctly both columns total {fmt(190000 + 140000)}… check
              that Dr = Cr!
            </p>
          </div>
        )}

        <Button onClick={() => setChecked(true)} disabled={!allAnswered}>
          Check trial balance
        </Button>
      </CardContent>
    </Card>
  );
}
