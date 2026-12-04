# تطوير — Design plan (frontend-design skill)

## Subject, audience, job
- **Subject:** تطوير, an agency that grows sales for Saudi and Gulf stores selling through Instagram, TikTok and WhatsApp, in a 30-day program run by a team with AI help.
- **Audience:** owners of small and mid-size stores (perfume, abayas, coffee, gifts) who already have followers but not enough orders.
- **Primary job:** get the owner to request the free store audit.

## The one memorable thing
The moment a follower becomes an order. The hero shows customer streams converging (ThreeUI StreamConvergence) into a feed of incoming orders: city, product, amount, channel. The feed is labelled as an example. It arrives once, in sequence, on page load; that is the only ambient motion on the page.

## Colour
| Name | Hex | Role |
|---|---|---|
| Night (ليل) | `#17153A` | Hero, header, footer, dark bands, app sidebar |
| Paper (ورق) | `#F5F4F9` | Page ground for content |
| Saffron (زعفران) | `#E3A23B` | The single bold accent: primary action, key figures |
| Indigo (نيلي) | `#2E2A78` | Links, active states, secondary emphasis |
| Approval (موافقة) | `#C2185B` | Only for "waiting for your approval" |
| Ink / Slate | `#1C1B29` / `#6B6982` | Text / secondary text |

## Type
- **Display:** Noto Kufi Arabic 700–800. Its geometry echoes Gulf shop signage; used large and tight for headlines.
- **Text:** IBM Plex Sans Arabic 400–600, 17px, line-height 1.8.
- Scale (≈1.333): 14 · 17 · 22 · 30 · 44 · 68.
- No coloured single words in headlines, no all-caps labels, no labels above headings.

## Layout
```
HEADER (night)  logo | nav | EN · login · [Request audit]
HERO (night, stream bg)
  headline + sub + 2 actions (start)   |  order feed (example)
PROGRAM (paper)  30-tick ruler, 5 phases under it (a real sequence, so numbered)
SERVICES (paper) list rows: name (Kufi) + one line; no icon-in-square cards
RULES (night)    3 plain commitments
LOOP (paper)     4 steps + constellation visual
DASHBOARD (paper) one white panel with the chart
CTA (night)      text + saffron button, globe visual
FOOTER (night)
```
- Everything is start-aligned (right in Arabic). No centred section headings.
- Radii vary by role: 10px controls, 16px panels, 24px large media.

## Review against generic defaults (what changed)
- Draft 1 was all near-black with a pink accent (generic trait 2). Changed to an indigo night only for framing bands, with content on light paper and a saffron accent tied to gifting and oud retail.
- Draft 1 had identical glass cards with numbered markers for services (traits 4 and 5). Changed services to list rows; numbers only on the 30-day program.
- Removed eyebrows, middle-dot meta strings, arrows on buttons, gradient words in headlines and fade-up on every section.
