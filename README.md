# New Jerusalem School, Inc. — Website Proposal

A static proposal page for New Jerusalem School, Inc. in Bulan, Sorsogon. It follows the warm paper, deep green and terracotta theme of the Sorsogon Delivery PH proposal.

## Run locally

```bash
npm install
npm run prepare:assets
npm run serve
```

Open `http://localhost:4173`.

`npm run prepare:assets` copies the fonts, line icons and Motion browser build from `node_modules` into `assets/` so the page runs as plain HTML, CSS and JavaScript.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Page content and inline campus illustration |
| `css/tokens.css` | Color, type and radius tokens |
| `css/base.css` | Reset, typography and shared utilities |
| `css/components.css` | Buttons, cards and the K–6 path detail |
| `css/sections.css` | Header, hero and section layouts |
| `css/responsive.css` | Tablet, mobile and reduced-motion rules |
| `css/print.css` | A4 print layout for PDF export |
| `js/inquiry.js` | Admission inquiry preview, validation and reset |
| `js/motion.js` | Entrance, reveal, path and chart motion |
| `js/print.js` | Save as PDF button |
| `scripts/prepare-assets.mjs` | Copies local fonts, icons and Motion into `assets/` |
| `assets/vendor/motion.js` | Motion 15 browser build (the vanilla JavaScript build of Framer Motion) |
| `assets/fonts/` | Local Instrument Sans files |
| `assets/icons/` | Lucide line icons and the school mark |
| `.claude/skills/` | Installed design, motion and workflow skills |

## Installed skills

Installed with `npx skills add` and recorded in `skills-lock.json`:

- `heydamir/unslop@unslop`
- `pproenca/dot-skills@framer-motion`
- `anthropics/skills@frontend-design`
- `lottiefiles/motion-design-skill@motion-design`
- `obra/superpowers@using-superpowers`
- `obra/superpowers@brainstorming`
- `obra/superpowers@verification-before-completion`
- `obra/superpowers@writing-plans`

## Notes

- The inquiry form is a demonstration. It does not send or save data.
- Enrollment figures are for SY 2024–2025 from a public DepEd-based school profile.
- School ID, address, administration, tuition, social media and email details are marked for confirmation with the school before publication.
- Unslop credit: Damir Sokolovsky, [heydamir/unslop](https://github.com/heydamir/unslop), CC BY 4.0.
