# Project memory

## Product intent & audience

- Minchi Business (minchihq.com): SaaS platform for small/growing businesses to organize transactions, accounts, documents, and business information in one place. App lives at app.minchihq.com (untouched).
- Homepage audiences: business owners, and their accountants/bookkeepers/professionals.
- Core value messaging: brings information together, provides insights, simplifies bank reconciliation, supports sharing/collaboration with trusted professionals.
- Differentiator: Minchi adapts to existing systems, professional relationships, and the user's preferred pace — no workflow overhaul required.
- Tagline: "Minchi HQ — Business. Refreshed."

## Brand personality & voice

- Premium, intelligent, approachable modern SaaS tone — confident but honest.
- Emphasizes flexibility and non-disruptiveness ("Already have a system? Good." pattern).
- AI framed as an intelligence/assistant layer, never an autonomous executor.

## Visual design & UX direction

- Homepage only (Vite + React + Tailwind); navbar and footer preserved untouched.
- User prefers original uploaded images over generated mock UI in the hero: the previously built animated/generative dashboard centerpiece was removed and reverted to the user's uploaded tablet and phone images. User directions to "revert to uploaded images" mean restoring those assets, not regenerating replacements.
- Illustrative product-UI components remain in `src/components/productui/` for other homepage sections (module showcases, AI demo). Six module showcases: Home/Dashboard, Records, Match (side-by-side reconciliation with aligned connectors), Accounts, Reports, Docs.
- Minchi AI section: dark theme; AI Agent demo with structured results; floating chatbot with typing indicator, suggested questions, data cards, contextual module links. No implied write/execute actions.
- Mobile/tablet section "Your business, in your pocket" with phone mockups (dashboard, reconciliation review, AI chat) plus a tablet workspace mockup; labeled illustrative.
- Other sections: Minchi Adapts to You, four-step How It Works (Organize → Maintain → Understand → Share), final CTA.
- Sample values clearly labeled illustrative; no fabricated features, integrations, or real customer data.
- Animation: restrained, sequential, CSS keyframes/SVG only (no new animation deps); respect `prefers-reduced-motion`; understandable with animations disabled.
- UI-quality bar: avoid overlapping/clipped panels, mismatched proportions, misaligned connectors, uneven card heights — equalize into clean grids; verify alignment across breakpoints.

## Decisions, constraints & rationale

- Hero visuals reverted to the user's uploaded images per explicit request; the generated dashboard component and its replacement-only styling were removed, and unused references cleaned up. Type check and production build pass.
- Preserved "Trusted by growing businesses" marquee (same logos) and "Why businesses choose Minchi" (same verified stats), restyled only.
- No changes to app.minchihq.com, backend, databases, auth, or permissions; no unverified third-party integrations.
- Nothing deployed/published — awaiting explicit authorization and user review.

## Open questions & assumptions

- Which AI capabilities are implemented vs. conceptual illustration — must be verified before presenting as real functionality.
- Real product screenshots not yet available; uploaded images currently used in the hero, illustrative mockups elsewhere — clarify which should be replaced long-term.
- Whether real native mobile/tablet apps exist or the showcase is aspirational — needs confirmation.
- Awaiting user review of the reverted hero before any deploy approval.