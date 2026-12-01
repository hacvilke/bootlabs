"use client";

import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

type Era = "all" | "encounter" | "slavery" | "emancipation" | "modern";

const events: {
  year: string;
  title: string;
  detail: string;
  era: Exclude<Era, "all">;
}[] = [
  { year: "1494", title: "Columbus reaches Jamaica", detail: "Second voyage; the island was home to the Taíno people long before European arrival.", era: "encounter" },
  { year: "1655", title: "English capture Jamaica", detail: "England seizes Jamaica from Spain; many enslaved Africans escape to the interior and form Maroon communities.", era: "encounter" },
  { year: "1692", title: "Port Royal earthquake", detail: "The trading hub of Port Royal is destroyed, shifting commerce to Kingston.", era: "slavery" },
  { year: "1739", title: "First Maroon Treaty", detail: "Treaty between the British and the Leeward Maroons led by Cudjoe.", era: "slavery" },
  { year: "1760", title: "Tacky's Revolt", detail: "Major uprising of enslaved people in St Mary — one of the largest in the 18th-century British Caribbean.", era: "slavery" },
  { year: "1831–32", title: "Sam Sharpe Rebellion", detail: "The Christmas Rebellion in western Jamaica accelerates the push for emancipation.", era: "slavery" },
  { year: "1834", title: "Abolition Act takes effect", detail: "Slavery formally ends in the British colonies; the Apprenticeship system begins.", era: "emancipation" },
  { year: "1838", title: "Full freedom", detail: "Apprenticeship ends on 1 August 1838 — full emancipation.", era: "emancipation" },
  { year: "1865", title: "Morant Bay Rebellion", detail: "Led by Paul Bogle; brutally suppressed, it leads to Crown Colony rule.", era: "emancipation" },
  { year: "1938", title: "Labour rebellions", detail: "Island-wide unrest produces modern trade unions and political parties (BITU, PNP, later JLP).", era: "modern" },
  { year: "1944", title: "Universal adult suffrage", detail: "All Jamaican adults gain the right to vote for the first time.", era: "modern" },
  { year: "1962", title: "Independence", detail: "Jamaica becomes independent on 6 August 1962, after leaving the West Indies Federation.", era: "modern" },
];

const eras: { key: Era; label: string }[] = [
  { key: "all", label: "All" },
  { key: "encounter", label: "Encounter & settlement" },
  { key: "slavery", label: "Slavery & resistance" },
  { key: "emancipation", label: "Emancipation era" },
  { key: "modern", label: "Towards independence" },
];

export function HistoryTimeline() {
  const [era, setEra] = React.useState<Era>("all");
  const list = events.filter((e) => era === "all" || e.era === era);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Interactive timeline — Jamaica</CardTitle>
        <p className="text-xs text-muted-foreground">
          Key events from the Core and Themes of CSEC Caribbean History.
        </p>
      </CardHeader>
      <CardContent>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {eras.map((e) => (
            <button
              key={e.key}
              onClick={() => setEra(e.key)}
              className={cn(
                "rounded-full border px-3 py-1.5 text-xs font-medium transition-colors",
                era === e.key
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:bg-accent",
              )}
            >
              {e.label}
            </button>
          ))}
        </div>

        <ol className="relative space-y-4 border-l pl-5">
          {list.map((e) => (
            <li key={e.year + e.title} className="relative">
              <span className="absolute -left-[26px] top-1.5 size-2.5 rounded-full border-2 border-background bg-primary" />
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline" className="font-mono">
                  {e.year}
                </Badge>
                <p className="text-sm font-semibold">{e.title}</p>
              </div>
              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                {e.detail}
              </p>
            </li>
          ))}
        </ol>
      </CardContent>
    </Card>
  );
}
