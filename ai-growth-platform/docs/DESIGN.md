# تطوير — Design system

The visual direction comes from the **ui-ux-pro-max** skill (`.claude/skills/ui-ux-pro-max`, MIT, from github.com/nextlevelbuilder/ui-ux-pro-max-skill). Its generated output is saved in `design-system/tatweer/`:

- `MASTER.md`: the full rules (palette, spacing, shadows, button specs, pattern, checklist).
- `tokens.json` / `tokens.css`: the tokens, mapped onto Tailwind in `src/app/globals.css`.

Regenerate or extend it from `.claude/skills/ui-ux-pro-max`:

```bash
python3 scripts/search.py "b2b consulting professional strategy roi" --design-system -p "Tatweer" --variance 5 --motion 4
```

## How the skill's output was applied

| Skill decision | Where |
|---|---|
| Category **B2B Service**, style **Accessible & Ethical**, pattern **Trust & Authority + Conversion** | Home order: Hero › Proof (our three commitments; no client logos are shown because we have none yet) › Solution (program, services, dashboard, leads) › Transparent pricing › CTA |
| Palette: navy `#0F172A`, slate `#334155`, blue CTA `#0369A1`, background `#F8FAFC`, border `#E2E8F0`, muted text `#475569` | `globals.css` tokens (`night`, `fuchsia-brand` (legacy name for the CTA blue), `paper`, `line`, `muted`) |
| Typography: the skill's **Arabic Elegant** pairing, Noto Naskh Arabic (headings) + Noto Sans Arabic (body). The default B2B pairing (EB Garamond + Lato) has no Arabic glyphs | `src/app/layout.tsx` |
| Buttons: 8px radius, 2px navy outline for secondary, 200ms, lift on hover | `src/components/ui/index.tsx` |
| Focus rings 3px, pointer cursor on every clickable element, 44px touch targets, reduced motion respected | `globals.css`, `card-stack.tsx` |
| Carousel rules: pause/play and previous/next controls, stops on hover, focus and reduced motion | `src/components/skiper/card-stack.tsx` |
| Anti-patterns to avoid: playful design, hidden credentials, AI purple/pink gradients | ThreeUI visuals are tinted to the palette blues (see below); no pink/purple |

The first two skill queries ("marketing agency" profiles) returned pink Brutalism. That did not fit the brief or the client's feedback, so per the skill's query contract the query was narrowed once, to the B2B Service profile above.

## Motion components

Animated components come from **Skiper UI** (free tier, attribution in the footer), adapted for Arabic and our content: card stack (skiper48), sticky stacked cards (skiper16), hover-expand panels (skiper52), text roll on nav links (skiper58). See `src/components/skiper/`.

## ThreeUI visuals (kept at the client's request)

All recoloured to the design system's blues in `src/components/visuals/threeui.tsx` (props where the component has them, a CSS filter where it does not). Only self-contained components are used, so pages make no third-party requests.

| Component | Where |
|---|---|
| StreamConvergence | Home hero, inner-page heroes, login, 404 |
| OrbitalSphere | Home "how it works" loop, contact |
| GlobeCollection (energy orb) | CTA band on every page |
| RibbonField | Program schedule, client portal welcome card |
| LiquidForm | Ads studio |
