# Project memory

## Product intent & audience

- Minchi Business (minchihq.com): a SaaS platform for small/growing businesses to organize transactions, accounts, documents and business information in one place. App lives at app.minchihq.com (untouched).
- Homepage audiences: business owners, and their accountants/bookkeepers/professionals.
- Core value messaging: brings information together, provides insights, simplifies bank reconciliation, supports sharing/collaboration with trusted professionals.
- Differentiator: Minchi adapts to existing systems, professional relationships, and the user's preferred pace — no workflow overhaul required.
- Tagline: "Minchi HQ — Business. Refreshed."

## Brand personality & voice

- Premium, intelligent, approachable modern SaaS tone — confident but honest.
- Emphasizes flexibility and non-disruptiveness ("Already have a system? Good." pattern).
- AI framed as an intelligence/assistant layer ("Meet your intelligent business assistant"), never an autonomous executor.

## Visual design & UX direction

- Homepage redesigned (Vite + React + Tailwind), homepage only.
- Illustrative animated product-UI system in `src/components/productui/`: shared window chrome, consistent sidebar/nav, realistic transaction tables, account cards, reconciliation views, financial charts, document previews, AI panels. No new animation deps — CSS keyframes/SVG via tailwind.config + index.css.
- Hero: "Your business information. Finally, in one place.", adapts-to-you panel, Get Started / Explore CTAs, animated dashboard centerpiece (sequenced loading: insight cards, cash-flow chart, balances, transactions, reconciliation progress, alerts, AI insight), floating module previews (5 modules represented, large screens only, scaled down and tucked tight to avoid overlap/clipping).
- Six module showcases: Home/Dashboard, Records, Match (side-by-side reconciliation with connectors aligned across widths), Accounts, Reports, Docs.
- Minchi AI section: dark theme; AI Agent demo answering "What needs my attention?" with structured results; floating chatbot with bubbles, typing indicator, suggested questions, structured responses/data cards, contextual module links. No implied write/execute actions.
- Mobile/tablet section "Your business, in your pocket" (between modules and Minchi AI): three phone mockups (dashboard summary, reconciliation review with match-confirmation card, AI chat) plus a tablet mockup of the full workspace, with benefit bullets; same design language and restrained animation; labeled illustrative.
- Other sections: Minchi Adapts to You, four-step How It Works (Organize → Maintain → Understand → Share), final CTA.
- Sample values must be clearly labeled illustrative; no fabricated features, integrations, or real customer data.
- Animation: smooth, restrained, sequential; respect `prefers-reduced-motion`; mobile-friendly; understandable with animations disabled; lightweight.
- UI-quality bar (user-driven): avoid overlapping/clipped panels, mismatched portrait/landscape proportions, misaligned connectors, uneven card heights — equalize heights into clean grids; verify alignment across breakpoints.

## Decisions, constraints & rationale

- Homepage only; navbar and footer preserved untouched; all other pages, routing, URLs, SEO preserved.
- Preserved "Trusted by growing businesses" marquee (same logos) and "Why businesses choose Minchi" (same verified stats), restyled only.
- No changes to app.minchihq.com, backend, databases, auth, or permissions; no unverified third-party integrations.
- Nothing deployed/published — awaiting explicit authorization and user review.
- User flagged UI screens as unfinished (overlaps, portrait mismatches, incomplete screens); fixes applied and mobile/tablet showcase added; build and type checks pass.

## Open questions & assumptions

- Which AI capabilities are actually implemented vs. conceptual UI illustration — unimplemented examples must be verified before presenting as real functionality.
- Real product screenshots not yet available; illustrative mockups used, to be replaced where possible.
- Mobile/tablet apps: unclear whether real native apps exist or the section is aspirational illustration — needs user confirmation.
- Awaiting user review of fixed homepage and new mobile/tablet section before any deploy approval.