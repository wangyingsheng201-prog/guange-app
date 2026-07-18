# GuanGe website design QA

## Comparison target

- Source visual truth: browser comments 1–5 and their saved marker screenshots in the current Product Design request.
- Primary viewport: 775 × 912 CSS pixels, matching the annotation viewport.
- State: Simplified Chinese, 16:9, rule-of-thirds guide selected.

## Focused comparison

- Usage method: the three steps use a fixed three-column grid in the annotated viewport. All items share one row and retain equal column widths.
- Demo badge: the copy after the active ratio is “模拟演示”; the English state reads “Simulation”.
- Control labels: “画幅比例” and “主构图线” remain available to assistive technology as visually hidden fieldset legends, but do not occupy visible layout space.
- Control alignment: both button groups share one horizontal row. Aspect-ratio buttons align to the left edge; primary-guide buttons align to the right edge.
- Responsive behavior: the one-row control arrangement is preserved on narrow screens with scrolling constrained to the control component, so the page itself does not gain horizontal overflow.

## Required fidelity surfaces

- Fonts and typography: passed. Existing Segoe UI / Microsoft YaHei UI stack and established button typography are unchanged.
- Spacing and layout rhythm: passed. The control panel is one compact row, and the usage instructions are three concise columns.
- Colors and visual tokens: passed. Existing near-white, navy, blue, and cyan tokens are unchanged.
- Copy and content: passed. Only the requested demo-state wording changed; Chinese and English strings remain complete.
- Accessibility and states: passed. Fieldsets retain accessible legends, and both ratio and primary-guide controls retain mutually exclusive `aria-pressed` states.
- Runtime quality: passed. JavaScript syntax, asset references, and the focused browser interaction checks completed without errors or warnings.

## Primary interactions tested

- Changed aspect ratio and confirmed the selected state and badge ratio update together.
- Changed the primary guide and confirmed exactly one guide remains active.
- Switched between Simplified Chinese and English and confirmed the demo badge updates.
- Verified the two groups remain on one row at 775 px and the usage items remain in three columns.

## Comparison history

### Iteration 1

- Finding: the usage steps were displayed as three horizontal rows.
- Fix: restored a three-column grid and moved each step’s number, title, and description into a compact vertical stack within its column.

### Iteration 2

- Finding: visible group labels forced the ratio and primary-guide buttons onto separate rows.
- Fix: visually hid the accessible legends and used a single flex row with the ratio group pinned left and the guide group pinned right.

No remaining P0, P1, or P2 findings.

final result: passed
