# BootLabs — UI Design System

Three real, verified, shadcn-CLI-compatible libraries, each used for what it's actually good at — no invented components.

| Library | Install mechanism | Used for |
|---|---|---|
| **shadcn/ui** | `npx shadcn@latest add <component>` | Base primitives: button, input, dialog, dropdown-menu, tabs, table, form, sheet, avatar, badge, select, checkbox, separator, skeleton, sonner. The foundation every screen is built from. |
| **Watermelon UI** (`ui.watermelon.sh`) | `npx shadcn@latest add https://registry.watermelon.sh/r/<name>.json` | Dashboards, blocks and templates for the product screens: the diff-viewer layout, team-settings pages, pricing block, FAQ accordion, footer. |
| **React Bits** (`reactbits.dev`) | `npx shadcn@latest add @react-bits/<Name>-TS-TW` | Marketing-site animation: hero background, text-reveal headline, scroll-based reveals. Free for commercial use under MIT + Commons Clause (components can't be resold standalone, which doesn't affect using them in-product). |

## Screen-by-screen component mapping

### Marketing site
| Screen element | Component source | Notes |
|---|---|---|
| Hero background | React Bits — a Backgrounds-category component (e.g. a shader/gradient background) | Sets the tone: a professional dev-tool, not a template-looking SaaS page. |
| Hero headline | React Bits — a Text Animations component (e.g. split/reveal text) | Used once, sparingly — the homepage headline only, not elsewhere. |
| "How it works" steps | Watermelon UI block (step/process block from `/blocks`) | Verify against the live catalogue before using, same rule as before — no invented components. |
| Pricing | Watermelon UI pricing block | |
| FAQ | Watermelon UI `faq-1` (already proven in the JamLearn build) | |
| Footer | Watermelon UI `footer-2` (already proven) | |

### Product dashboard
| Screen | Component source | Notes |
|---|---|---|
| Shell / nav | shadcn primitives (sheet for mobile nav, dropdown-menu for account) | Plain, fast, no decoration — this is a tool, not a marketing surface. |
| Team/project list | Watermelon UI dashboard template (from `/dashboards`, e.g. a list/table-style dashboard) | Pick the closest real match from the catalogue at build time. |
| **Visual diff viewer** | Custom component built on shadcn primitives (table/tree rows, badge for added/removed/changed, collapsible for nested instances) | This is BootLabs's actual product surface — not a generic template. No UI kit has an "Instance tree diff" component; it's hand-built using primitives for structure and colour (green/red/amber) for change type, matching conventional diff-tool colour semantics. |
| Merge request / comments | shadcn (textarea, avatar, separator) + Watermelon UI if a matching comment-thread block exists in the catalogue | |
| Lock indicators | shadcn `badge` + Supabase Realtime presence, small and functional | |
| Settings | shadcn `form` + `input` + `select` | |

## Visual tone
Professional developer tool — closer to Linear/Vercel/GitHub than a flashy consumer product. Minimal gradients, no oversized cards, animation reserved for the marketing site only (the dashboard itself should feel instant and quiet, since it's used by people mid-work).

## Theming
Dark mode as the default (developer-tool convention), light mode supported. Colour tokens follow the same CSS-variable + `@theme inline` pattern already established (Tailwind v4, shadcn `new-york` style, `cn()` utility).
