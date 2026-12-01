import { Card, CardContent } from "@/components/ui/card";
import { MathGrapher } from "@/components/tools/math-grapher";
import { PhysicsCalculator } from "@/components/tools/physics-calculator";
import { GrammarPractice } from "@/components/tools/grammar-practice";
import { HistoryTimeline } from "@/components/tools/history-timeline";
import { LedgerPractice } from "@/components/tools/ledger-practice";
import { TypingPractice } from "@/components/tools/typing-practice";
import { ServiceScenario } from "@/components/tools/service-scenario";

/**
 * Subject-specific interactive tools. Each subject registers its own tools —
 * new subjects can add theirs here without touching the rest of the platform.
 */
export function SubjectTool({ slug }: { slug: string }) {
  switch (slug) {
    case "mathematics":
      return <MathGrapher />;
    case "physics":
      return <PhysicsCalculator />;
    case "english-a":
      return <GrammarPractice />;
    case "history":
      return <HistoryTimeline />;
    case "principles-of-accounts":
      return <LedgerPractice />;
    case "edpm":
      return <TypingPractice />;
    case "customer-service":
      return <ServiceScenario />;
    default:
      return (
        <Card>
          <CardContent className="py-10 text-center text-sm text-muted-foreground">
            Interactive tools for this subject are in development.
          </CardContent>
        </Card>
      );
  }
}
