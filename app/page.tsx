import Link from "next/link";
import Threads from "@/components/Threads";
import SplitText from "@/components/SplitText";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Faq1 } from "@/components/ui/faq-1";
import { Pricing1 } from "@/components/ui/pricing-1";
import { Footer1 } from "@/components/ui/footer-1";
import { ArrowRight, GitBranch, GitMerge, Lock } from "lucide-react";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Pricing", href: "#pricing" },
  { label: "Docs", href: "/docs" },
];

const FEATURES = [
  {
    icon: GitBranch,
    title: "Structural diffing",
    description:
      "See exactly which instances changed between two snapshots — added, removed, reparented, or edited — down to the property level. Not a binary blob, a real diff.",
  },
  {
    icon: GitMerge,
    title: "Three-way merge",
    description:
      "Two teammates editing the same place? BootLabs auto-merges non-conflicting changes and flags true conflicts for review, the same way Git merges text.",
  },
  {
    icon: Lock,
    title: "Advisory locks",
    description:
      "Soft-lock a subtree you're working on so teammates see a warning before editing the same area — no enforced restriction, just visibility.",
  },
];

const FAQS = [
  {
    id: "rojo",
    question: "Does BootLabs replace Rojo?",
    answer:
      "No. Rojo solves version control for scripts. BootLabs solves it for everything Rojo doesn't manage — place layout, terrain, UI built in Studio, models, and meshes. BootLabs calls Rojo's own CLI and reads its project format; it runs alongside Rojo, not instead of it.",
  },
  {
    id: "why-now",
    question: "Why doesn't Roblox just build this?",
    answer:
      "They plan to — Roblox's own public Creator Roadmap lists native place-file branch and merge support for Early 2027. BootLabs exists to close that gap today, for teams who can't wait.",
  },
  {
    id: "how-parsed",
    question: "How does BootLabs read place files?",
    answer:
      "BootLabs is built on rbx-dom — the same open-source Rust crates Rojo's own maintainers publish and depend on for reading and writing .rbxl and .rbxlx files. We're not reverse-engineering the format from scratch; we're building the diff and merge logic on top of an already-solved, battle-tested parser.",
  },
  {
    id: "license",
    question: "Is BootLabs open source?",
    answer:
      "The CLI's core is built on open-source rbx-dom crates (MIT/Apache-2.0) and interoperates with Rojo (MPL-2.0) purely through its public CLI and project format, with no shared source — so BootLabs carries no copyleft obligations and can be licensed independently.",
  },
];

const PRICING_PLANS = [
  {
    id: "free",
    title: "Solo",
    description: "For individual builders tracking their own place files.",
    price: "$0",
    priceSuffix: "/month",
    features: [
      { text: "Unlimited local snapshots & diffs" },
      { text: "CLI diff/merge, fully offline" },
      { text: "1 project in the web dashboard" },
    ],
    buttonText: "free",
  },
  {
    id: "team",
    title: "Team",
    description: "For studios collaborating on shared place files.",
    price: "$15",
    priceSuffix: "/editor/month",
    isPopular: true,
    features: [
      { text: "Everything in Solo" },
      { text: "Unlimited projects & team members" },
      { text: "Visual diff viewer & merge requests" },
      { text: "Advisory locks with live presence" },
    ],
    buttonText: "$15/mo",
  },
  {
    id: "studio",
    title: "Studio",
    description: "For larger teams needing CI and governance.",
    price: "Custom",
    features: [
      { text: "Everything in Team" },
      { text: "GitHub Action PR diff comments" },
      { text: "Open Cloud publish tracking" },
      { text: "Priority support" },
    ],
    buttonText: "talk to us",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* ── Hero ── */}
      <section className="relative isolate overflow-hidden border-b">
        <div className="absolute inset-0 -z-10">
          <Threads
            color="#7c7c7c"
            amplitude={1.1}
            distance={0}
            enableMouseInteraction
            opacity={0.35}
          />
        </div>

        <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <Link href="/" className="flex items-center gap-2 font-semibold tracking-tight">
            <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-foreground text-background text-xs font-bold">
              B
            </span>
            BootLabs
          </Link>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-foreground transition-colors">
                {link.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm">Sign in</Button>
            <Button size="sm">Get started</Button>
          </div>
        </header>

        <div className="mx-auto flex w-full max-w-6xl flex-col items-start px-6 pb-24 pt-16 md:pb-32 md:pt-24">
          <Badge variant="secondary" className="mb-6 rounded-full px-3 py-1">
            Roblox place-file version control
          </Badge>

          <SplitText
            tag="h1"
            text="Git, for the parts of your Roblox place that Rojo can't track."
            splitType="words"
            effect="rise"
            trigger="load"
            delay={40}
            duration={0.7}
            className="max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight md:text-6xl"
          />

          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Diff, branch, and merge terrain, UI, models, and layout — the binary place content
            Rojo deliberately leaves alone. Built on the same open-source rbx-dom crates Rojo
            itself uses.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" className="group">
              Get started free
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Button>
            <Button size="lg" variant="outline">
              Read the docs
            </Button>
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            Roblox&apos;s own roadmap doesn&apos;t ship native place version control until Early 2027.
          </p>
        </div>
      </section>

      {/* ── Features ── */}
      <section id="features" className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
            Everything Rojo doesn&apos;t cover
          </h2>
          <p className="mt-4 text-muted-foreground">
            Rojo syncs scripts. BootLabs tracks the rest of the place — the content your team
            builds directly in Studio.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {FEATURES.map((feature) => (
            <div key={feature.title} className="rounded-lg border p-6">
              <feature.icon className="mb-4 h-6 w-6" strokeWidth={1.5} />
              <h3 className="mb-2 text-lg font-medium">{feature.title}</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── How it works ── */}
      <section id="how-it-works" className="border-y bg-muted/30">
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <h2 className="mb-12 text-3xl font-semibold tracking-tight md:text-4xl">
            How it works
          </h2>
          <ol className="grid grid-cols-1 gap-8 md:grid-cols-4">
            {[
              { step: "01", title: "bootlabs init", body: "Add BootLabs to an existing Rojo project in one command." },
              { step: "02", title: "bootlabs snapshot", body: "Parses your place file into a diffable, git-friendly tree." },
              { step: "03", title: "bootlabs diff / merge", body: "Review structural changes, auto-merge, resolve real conflicts." },
              { step: "04", title: "bootlabs diff --open", body: "Hand off to the visual dashboard for team review." },
            ].map((item) => (
              <li key={item.step}>
                <div className="mb-3 font-mono text-sm text-muted-foreground">{item.step}</div>
                <h3 className="mb-2 font-medium">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className="mx-auto w-full max-w-6xl px-6 py-24">
        <div className="mb-4 text-center">
          <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">Pricing</h2>
          <p className="mt-4 text-muted-foreground">Free for solo builders. Simple per-editor pricing for teams.</p>
        </div>
        <Pricing1 plans={PRICING_PLANS} />
      </section>

      {/* ── FAQ ── */}
      <Faq1 badge="FAQ" title="Questions, answered" faqs={FAQS} />

      {/* ── Footer ── */}
      <Footer1
        logo={
          <span className="flex h-6 w-6 items-center justify-center rounded-sm bg-foreground text-background text-xs font-bold">
            B
          </span>
        }
        brandName="BootLabs"
        newsletterTitle="Stay in the loop"
        newsletterDescription="Occasional updates on new BootLabs features. No spam."
        linkGroups={[
          {
            title: "Product",
            links: [
              { label: "Features", href: "#features" },
              { label: "Pricing", href: "#pricing" },
              { label: "Docs", href: "/docs" },
            ],
          },
          {
            title: "Company",
            links: [
              { label: "About", href: "#" },
              { label: "GitHub", href: "https://github.com/hacvilke/bootlabs" },
            ],
          },
          {
            title: "Legal",
            links: [
              { label: "Privacy", href: "#" },
              { label: "Terms", href: "#" },
            ],
          },
        ]}
        copyright="© 2026 BootLabs. Not affiliated with Roblox Corporation or the Rojo project."
      />
    </div>
  );
}
