# Project memory

## Product intent & audience

- Minchi Business (minchihq.com): a SaaS platform for small/growing businesses to organize transactions, accounts, documents and business information in one place. App lives at app.minchihq.com (untouched).
- Homepage audiences: business owners, and their accountants/bookkeepers/professionals.
- Core value messaging: brings information together, provides insights, simplifies bank reconciliation, and supports sharing/collaboration with trusted professionals.
- Differentiator: Minchi adapts to existing systems, professional relationships, and the user's preferred pace — no workflow overhaul required.
- Tagline: "Minchi HQ — Business. Refreshed."

## Brand personality & voice

- Premium, intelligent, approachable modern SaaS tone — confident but honest.
- Emphasizes flexibility and non-disruptiveness ("Already have a system? Good." pattern).
- AI is framed as an intelligence/assistant layer across the workspace ("Meet your intelligent business assistant"), never as an autonomous executor.

## Visual design & UX direction

- Homepage was fully redesigned (Vite + React + Tailwind), homepage only.
- Illustrative animated product-UI system in `src/components/productui/`: shared window chrome, consistent sidebar/navigation, realistic transaction tables, account cards, reconciliation views, financial charts, document previews, AI panels. No new animation deps — CSS keyframes/SVG via tailwind.config + index.css.
- Hero: headline "Your business information. Finally, in one place.", adapts-to-you panel, Get Started / Explore CTAs, animated dashboard centerpiece (sequenced loading: insight cards, cash-flow chart, balances, transactions, reconciliation progress, alerts, AI insight) with floating module previews on desktop.
- Six module showcases: Home/Dashboard, Records, Match (side-by-side bank reconciliation), Accounts, Reports (filters + charts), Docs (upload/preview).
- Minchi AI section: dark-themed; AI Agent demo answering "What needs my attention?" with structured results (unmatched transactions, missing info, account activity, insights) plus highlight of relevant UI; floating chatbot with bubbles, typing indicator, suggested questions, structured responses/data cards, contextual module links. AI replies link to modules; no implied write/execute actions.
- Additional sections: Minchi Adapts to You (animated cards), four-step How It Works (Organize → Maintain → Understand → Share), final CTA.
- Sample transactions, balances, and report values must be clearly labeled illustrative; no fabricated features, integrations, or real customer data.
- Animation: smooth, restrained, sequential; no distracting loops; respect `prefers-reduced-motion`; mobile-friendly; content understandable with animations disabled; lightweight (no video/heavy GIFs).

## Decisions, constraints & rationale

- Homepage only; navbar and footer preserved untouched; all other pages, routing, URLs, SEO preserved.
- Preserved "Trusted by growing businesses" marquee (same logos) and "Why businesses choose Minchi" (same verified stats), restyled only.
- No changes to app.minchihq.com, backend, databases, auth, or permissions; no unverified third-party integrations.
- Build passes; nothing deployed/published — awaiting explicit authorization and user review.
- Implemented per requested sequence: audit → preserve → UI system → hero → modules → AI → remaining sections → test → verify.

## Open questions & assumptions

- Which AI capabilities (agent/chatbot) are actually implemented vs. conceptual UI illustration — unimplemented examples must be verified before presenting as real functionality.
- Real product screenshots not yet available; illustrative mockups used, to be replaced with actual screenshots where possible.
- Awaiting user review of the redesigned homepage before any deploy approval.