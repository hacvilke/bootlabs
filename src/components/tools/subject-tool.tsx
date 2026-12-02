import dynamic from "next/dynamic";
import { Skeleton } from "@/components/ui/skeleton";

const loading = () => <Skeleton className="h-64 rounded-xl" />;

// Each entry is dynamically imported so a subject page only downloads the
// JS for the tool the student actually opens, not all seven subjects' tools.
const toolRegistry: Record<string, { label: string; Component: React.ComponentType }[]> = {
  mathematics: [
    { label: "Graph plotter", Component: dynamic(() => import("@/components/tools/math-grapher").then((m) => m.MathGrapher), { loading }) },
    { label: "Quadratic solver", Component: dynamic(() => import("@/components/tools/quadratic-solver").then((m) => m.QuadraticSolver), { loading }) },
  ],
  physics: [
    { label: "Formula calculator", Component: dynamic(() => import("@/components/tools/physics-calculator").then((m) => m.PhysicsCalculator), { loading }) },
    { label: "Circuit calculator", Component: dynamic(() => import("@/components/tools/circuit-calculator").then((m) => m.CircuitCalculator), { loading }) },
  ],
  "english-a": [
    { label: "Sentence correction", Component: dynamic(() => import("@/components/tools/grammar-practice").then((m) => m.GrammarPractice), { loading }) },
    { label: "Vocabulary in context", Component: dynamic(() => import("@/components/tools/vocabulary-practice").then((m) => m.VocabularyPractice), { loading }) },
  ],
  history: [
    { label: "Interactive timeline", Component: dynamic(() => import("@/components/tools/history-timeline").then((m) => m.HistoryTimeline), { loading }) },
    { label: "Source analysis", Component: dynamic(() => import("@/components/tools/source-analysis").then((m) => m.SourceAnalysis), { loading }) },
  ],
  "principles-of-accounts": [
    { label: "Trial balance practice", Component: dynamic(() => import("@/components/tools/ledger-practice").then((m) => m.LedgerPractice), { loading }) },
    { label: "Depreciation calculator", Component: dynamic(() => import("@/components/tools/depreciation-calculator").then((m) => m.DepreciationCalculator), { loading }) },
  ],
  edpm: [
    { label: "Keyboarding practice", Component: dynamic(() => import("@/components/tools/typing-practice").then((m) => m.TypingPractice), { loading }) },
    { label: "Letter format check", Component: dynamic(() => import("@/components/tools/letter-format-check").then((m) => m.LetterFormatCheck), { loading }) },
  ],
  "customer-service": [
    { label: "Complaint scenario", Component: dynamic(() => import("@/components/tools/service-scenario").then((m) => m.ServiceScenario), { loading }) },
    { label: "Professional tone", Component: dynamic(() => import("@/components/tools/tone-rewrite").then((m) => m.ToneRewrite), { loading }) },
  ],
};

export function getSubjectTools(slug: string) {
  return toolRegistry[slug] ?? [];
}
