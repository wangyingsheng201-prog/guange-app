# GuanGe website design QA

## Comparison target

- Source visual truth path: the browser annotation set attached to the current Product Design request, grounded by the pre-deploy page at `https://wangyingsheng201-prog.github.io/guange-app/`.
- Approved redesign brief: four compact homepage regions; interactive moving hero; aspect ratio single-select; composition guides stackable; diagonal and safe-frame independent; no changelog or donation QR images.
- Implementation screenshot paths:
  - `qa-top.png` — desktop hero and compact feature transition.
  - `qa-775.png` — 775 × 912 responsive hero.
  - `qa-interaction.png` — 4:3 frame with thirds, golden ratio, diagonals, and safe frame stacked.
- Viewports: 1440 × 900, 775 × 912, and browser-measured 390 × 844.
- State: Simplified Chinese default; 16:9 with rule-of-thirds default; multi-overlay interaction state also captured.

## Full-view comparison evidence

The implementation keeps the established GuanGe visual language: flat near-white ground, dark navy typography, cyan guide lines, a strong blue product band, square controls, and the supplied original architectural image and product screenshot. Compared with the annotated source, the homepage now removes the separate ratio gallery, changelog, donation QR cards, and persistent page-grid decoration. Their useful information is consolidated into the hero demo, product feature strip, three-step workflow, and creator support row.

The desktop first view now contains the brand, two-line headline, download CTA, and 16:9 interactive composition demo side by side. At 775 px the title remains exactly two lines and the demo moves below the CTA. At 390 px browser measurements confirm a 390 px document width with no horizontal overflow after the responsive English-title fix.

## Focused region comparison evidence

- Hero typography: each Chinese headline phrase occupies one line; the English title uses a smaller mobile optical size so both phrases remain readable without overflow.
- Interactive demo: the 16:9 stage uses the supplied image with a slow looped camera drift. Aspect ratios are mutually exclusive. Rule of thirds, golden ratio, center lines, diagonals, and safe frame are independent `aria-pressed` controls and visibly stack.
- Feature density: five benefits remain present in a compact blue strip, while the product screenshot and three operational benefits share one region.
- Creator support: the descriptive copy and email remain; both QR images are absent.

## Required fidelity surfaces

- Fonts and typography: passed. Segoe UI / Microsoft YaHei UI fallbacks preserve the existing Windows-oriented tone. Heading scale, line height, weight, and wrapping were checked at desktop, 775 px, and 390 px.
- Spacing and layout rhythm: passed. Four primary regions replace the previous long sequence. Desktop hero content fits within the first viewport and section spacing is materially tighter.
- Colors and visual tokens: passed. Page `#f7f7f7`, feature band `#1861b4`, footer `#dedede`, navy type, and cyan guide accents match the approved annotations.
- Image quality and asset fidelity: passed. Existing original GuanGe imagery and the real interface screenshot are used without placeholders or newly fabricated assets.
- Copy and content: passed. The requested mouse-operation wording is present; changelog and donation QR content are removed; support copy and contact email remain; Simplified Chinese and English are complete.
- Accessibility and states: passed. Buttons expose pressed state, keyboard focus remains visible, reduced-motion preferences disable animation, controls are labelled by fieldsets, and browser console errors were empty.

## Comparison history

### Iteration 1

- Earlier finding: [P2] the English hero title produced a one-pixel horizontal overflow at 390 × 844 because its nowrap min-content width expanded the hero grid.
- Fix made: added `min-width: 0` to the hero copy and a smaller mobile optical size for the English heading.
- Post-fix evidence: browser measurements report viewport width 390, document width 390, and two 34.32 px single-line English title spans.

### Iteration 2

- Earlier finding: [P1] the first live reload returned the new HTML with a cached copy of the previous stylesheet, which could temporarily mix new components with old styling.
- Fix made: versioned the stylesheet and module URLs in `index.html` so GitHub Pages requests the matching new assets immediately.
- Post-fix evidence: the live page reports the new `#f7f7f7` body background, six ratio controls, five overlay controls, and no changelog or QR container.

No remaining P0, P1, or P2 findings.

## Primary interactions tested

- Switched aspect ratio from 16:9 to 4:3.
- Simultaneously enabled rule of thirds, golden ratio, diagonals, and safe frame; all four visible layers remained active.
- Switched between Simplified Chinese and English.
- Opened responsive navigation structure in DOM and verified all primary anchors.
- Checked browser console warnings and errors: none.

## Follow-up polish

- P3: a future real WebM loop could replace the CSS camera drift if an authored film clip becomes available; the current approach is intentionally lighter and was approved by the user.

final result: passed
