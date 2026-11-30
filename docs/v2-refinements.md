# `design-leverage` v2 Refinements & Experiment 02 Outline

> **Why `skill/design-leverage/` stays on v1:** The skill package in [`skill/design-leverage/`](../skill/design-leverage/SKILL.md) is intentionally pinned to the exact tested v1 baseline so [Experiment 01](../evals/results/exp-01-clearline/REPORT.md) remains verbatim reproducible. The three refinements below were derived directly from the [blinded third-party review](../evals/results/exp-01-clearline/BLIND-REVIEW.md) of Experiment 01 and will be tested as `v2` in the next controlled benchmark wave.

---

## 1. Three Concrete v2 Rules (Derived from Experiment 01 Gaps)

In Experiment 01 (`Clearline`), Treatment (`Arm B`) won overall (`41/50` vs. `31/50`, +10 points) and led on Interaction Leverage (`9/10` vs. `6/10`), Structural Economy (`8/10` vs. `6/10`), Error Safety (`9/10` vs. `6/10`), and Aesthetic/UX Craft (`8/10` vs. `5/10`). However, **Control (`Arm A`) beat Treatment (`8/10` vs. `7/10`) on Cognitive Load & Scannability**, and the blinded evaluator surfaced three concrete defects in Treatment. Each maps to a domain-agnostic rule for `v2`:

### Rule 1: Default Decision-Order Sorting
- **Observed Gap (Exp 01):** Treatment left the default patient queue in raw ID order (`PT-1041` through `PT-1052`), burying Urgent patient `PT-1050` at row 10 below the desktop fold. Control default-sorted by urgency and wait time, surfacing all three Urgent patients at the top without a filter tap.
- **v2 Rule Draft:** *Never leave a primary work queue in raw ID or insertion order. Default-sort by the user's primary operational urgency (`status -> severity/acuity -> wait/age`) so critical items are visible above the fold without touching a filter.*
- **Verification Check:** On initial load at `1440x900` and `390x844`, confirm every highest-priority item appears above the fold with zero filter interaction.

### Rule 2: Over-Compression & Fold-Budget Guardrail
- **Observed Gap (Exp 01):** Replacing modals with persistent side-rail controls crowded Treatment's right rail at `1440x900`, truncating live labels (`Unoccupied · Read...`, `Dr. Hannah...`) and pushing `SMS & Shift Log` to the bottom edge of the viewport.
- **v2 Rule Draft:** *Eliminating modals must not crowd a fixed side rail into text truncation or push live logs below the desktop fold. When a side rail holds 3+ sections at `1440x900`, make secondary sections compact or collapsible and trim redundant subcopy so every live status line fits without ellipsis.*
- **Verification Check:** Inspect the `1440x900` desktop capture for truncated status/person labels and confirm the primary live log header + latest entry remain visible above the fold.

### Rule 3: Mobile Chrome Budget & Context-Carrying Tabs
- **Observed Gap (Exp 01):** At `390x844`, Treatment's header, action row, 2-row KPI grid, tab bar, queue header, search/filter row, 5 status pills, and acuity select consumed ~55–60% of viewport height before the first patient card appeared. In addition, the Master/Detail tab read generic `Patient` instead of naming the selected object.
- **v2 Rule Draft:** *On narrow viewports (`390x844`), keep header + filter chrome under ~35% of viewport height (collapse secondary filters behind a single toggle with active-count badge) so primary queue items dominate above the fold. Carry the active object ID on Master/Detail tabs (e.g., `Patient PT-1041` rather than generic `Patient`).*
- **Verification Check:** Measure the vertical offset of the first queue item at `390x844` (target `<= 35%` of `844px`, i.e., `<= 295px`) and verify the detail tab label reflects the active object ID.

---

## 2. Experiment 02 Outline: Visual / Icon Signifier Leverage

### Research Question
When an interface relies on **visual signifiers, iconography, and spatial state cues** instead of prose labels, how much faster and more accurately can users distinguish state, urgency, and commit boundaries—without sacrificing accessibility or causing ambiguous "mystery-meat" icons?

### Scope & Protocol
- **Core Construct:** Measure **Visual/Icon Signifier Leverage** as the next orthogonal dimension after Experiment 01's structural workflow leverage (see [`docs/theory.md`](theory.md) for the three-layer architecture).
- **A/B Design:**
  - Same strict blinding protocol (`crypto.randomBytes(1)` mapping, identical underlying model parity, zero skill hints in the prompt, real headless-browser captures at `1440x900` and `390x844`).
  - Paired test of `v2` skill rules (including the 3 Experiment 01 refinements) + visual-signifier principles against the baseline `frontend` skill on a new 10-feature domain where dense status/urgency scanning and compact mobile surfaces are critical.
- **Evaluation Dimensions:**
  1. **Zero-Prose State Legibility:** Can a first-time operator identify critical vs. normal items and reversible vs. destructive boundaries at a glance without reading explanatory sentences?
  2. **Icon-to-State Precision:** Do icons/signifiers carry distinct, consistent visual meaning (shape + color + accessible `aria-label`), avoiding decorative clutter or ambiguous icons?
  3. **Above-the-Fold Information Density:** Does visual compression satisfy the `<= 35%` mobile chrome budget and zero-truncation desktop rail budget established in v2?
  4. **Accessibility Parity:** Every icon-led state remains fully announced via `aria-label` / `aria-live` and preserves keyboard navigation and WCAG contrast.
