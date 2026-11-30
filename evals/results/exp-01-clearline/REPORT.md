# Experiment 01: Blinded 10-Feature Full-App A/B Benchmark (`design-leverage`)

- **Repository:** `Tinycute00/design-leverage` (MIT License · Public Experiment Log)
- **Experiment ID:** `EXP-01-CLEARLINE-10F` (+ Domain 2 Generalization Check `EXP-01G-BEACON-10F`)
- **Date:** 2026-11-30
- **Model Parity:** All 4 build/spec arms and the blinded third-party evaluator executed on **Gemini 4 Neon (identical underlying model across all 5 runs, native routing with zero model overrides)**.
- **Headline Verdict:** **Treatment (`Arm B`) outperformed Control (`Arm A`) by +10 points (`41/50` vs. `31/50`) in a strictly blinded third-party HCI review** and produced measurable structural UX leverage differences (1 modal vs. 3 modals; bidirectional direct-manipulation room/clinician floor; atomic rooming commits; inline guarded cancellation; persistent shift/SMS log), **while Control (`Arm A`) beat Treatment (`8/10` vs. `7/10`) on Cognitive Load & Scannability** by priority-sorting the default triage queue and avoiding right-rail/mobile chrome crowding. The Domain 2 generalization check (`Beacon`) replicated the same structural shift (inline Staging vs. Production parity beside rollout controls vs. hidden behind a tab switch).

---

## 1. Experimental Design & Blinding Protocol

To test whether `design-leverage` measurably changes structural interaction design—rather than merely adding surface polish or repeating model variance—we designed a blinded controlled experiment following strict evaluation-integrity rules:

1. **Neutral, Domain-General 10-Feature Specification ([`PROMPT.md`](../../prompts/01-clearline-triage/PROMPT.md)):**
   - Scenario: **Clearline**, an outpatient clinic same-day triage and schedule desk (`1440x900` desktop and `390x844` mobile) with deterministic synthetic seed data (4 clinicians, 5 exam rooms, 12 patients).
   - Contains **zero hints** about merging, compressing, unifying, leverage, or `design-leverage`.
   - Deliberately mixes **high-frequency reversible workflows** (acuity tagging, room/clinician assignment, triage note logging, room turnover, status progression + undo) with **two high-consequence boundaries**: a multi-scope external action (**FR9: Batch Delay SMS**) and a permanent destructive action (**FR10: Cancel Visit & Release Slot**).
2. **Controlled Arm Isolation:**
   - **Arm A (Control, [`specimens/clearline/arm-a/`](../../../specimens/clearline/arm-a/index.html)):** Fresh isolated session receiving only [`PROMPT.md`](../../prompts/01-clearline-triage/PROMPT.md) + native `frontend` skill. Zero exposure to `design-leverage`.
   - **Arm B (Treatment, [`specimens/clearline/arm-b/`](../../../specimens/clearline/arm-b/index.html)):** Fresh isolated session receiving the identical [`PROMPT.md`](../../prompts/01-clearline-triage/PROMPT.md) + native `frontend` skill + `design-leverage` ([`SKILL.md`](../../../skill/design-leverage/SKILL.md) and its 3 reference files).
   - Identical technical constraints: self-contained static `index.html`, `styles.css`, `app.js`, zero CDN dependencies, zero build step, zero console/runtime errors.
3. **Randomization & Blinding ([`blinding-key.json`](blinding-key.json)):**
   - Generated via `crypto.randomBytes(1)` (`rng_byte: 164`) before evaluation:
     - `Prototype X` = `arm-a` (Control)
     - `Prototype Y` = `arm-b` (Treatment)
   - A fresh third-party evaluator ([`BLIND-REVIEW.md`](BLIND-REVIEW.md)) received **only** `PROMPT.md`, 8 neutral screenshots (`Prototype X` / `Prototype Y`), and an anonymized interaction-trace JSON—with zero access to `blinding-key.json`, arm directories, comparison boards, or any mention of `design-leverage`.
4. **Model Parity Audit:**
   - Every build, generalization spec, and blind review task executed on **Gemini 4 Neon (identical underlying model across all 5 runs, native routing with zero model overrides)**:
     - **Arm A (Control):** Gemini 4 Neon (5m 52s, 15 tool calls)
     - **Arm B (Treatment):** Gemini 4 Neon (7m 31s, 34 tool calls)
     - **Domain 2 Control (Beacon):** Gemini 4 Neon (1m 55s, 10 tool calls)
     - **Domain 2 Treatment (Beacon):** Gemini 4 Neon (2m 20s, 10 tool calls)
     - **Blinded Evaluator:** Gemini 4 Neon (3m 21s, 17 tool calls)

---

## 2. Real-Browser Walkthrough Metrics (Headless Chrome)

Both runnable apps were served over a local HTTP server (`127.0.0.1`) and exercised in headless Google Chrome at `1440x900` and `390x844` across 4 identical scripted journeys.

| Metric / Observation | Arm A (Control · `Prototype X`) | Arm B (Treatment · `Prototype Y`) | Delta / Interpretation |
| :--- | :---: | :---: | :--- |
| **Console / Runtime Errors** | `0` | `0` | Parity — both clean |
| **Desktop (`1440x900`) Panes** | `3` | `3` | Same macro shell, different internal leverage |
| **Modal Dialogs in App** | **`3`** (SMS, Cancel Visit, Activity Log) | **`1`** (Batch Delay SMS only) | **-2 modals** in Treatment; Cancel Visit is inline disclosure & Log is persistent |
| **Total Interactive Controls (DOM)** | `59` (`38` visible initially) | `61` (`48` visible initially) | Treatment surfaces more direct controls (`Use Room`, clinician rows, status pills) |
| **Bidirectional Room/Clinician Floor** | No (read-only rail; dropdowns only) | **Yes** (`Use Room`, clickable clinicians, `View PT-xxxx` jumps) | Treatment turns passive status rail into direct-manipulation surface |
| **Journey 1: Room `PT-1041` + Note + Clean `Room 104`** | **4 actions** + 1 text input (auto-commits on room `<select>`) | **5 actions** + 1 text input (atomic `Room Patient -> In Room` commit) | **Nuance:** Control saves 1 click via premature auto-commit; Treatment keeps room+clinician pairing atomic |
| **Journey 2: Acuity Edit + Undo (`PT-1043`)** | 3 clicks; header `Undo` + floating toast (occludes bottom-right clinician card) | 3 clicks; in-place non-occluding timestamped receipt banner with `Undo` | Both restore state cleanly; Treatment avoids occluding live floor data |
| **Journey 3a: Batch Delay SMS Scope & Log** | Named recipients + irreversibility warning; **1 extra click** to open Activity Log modal | Named recipients + acuity + exact count warning; **0 clicks** (inline `SMS & Shift Log`) | Treatment eliminates modal round-trip (caveat: log sits near 900px fold) |
| **Journey 3b: Cancel Visit (`PT-1042` in `Room 101`)** | Separate centered modal; explicit room release & permanent warning; `Cancel` button sits adjacent to primary advance CTA | Inline guarded disclosure on patient card keeping vitals visible; explicit room release & permanent warning | Treatment preserves clinical context during irreversible confirmation |
| **Journey 4: Mobile (`390x844`) & Keyboard** | `0` DOM overflow, `Escape` works; **visual header button collision + clipped KPI strip** | `0` DOM overflow, `Escape` works; **clean zero-overlap header & all 5 KPIs visible** (higher vertical chrome) | Treatment wins mobile layout integrity; Control wins mobile tab context (`Patient PT-1041`) |

### Visual Comparison Boards
- Desktop initial state (`1440x900`): [`assets/compare-desktop-1440.png`](assets/compare-desktop-1440.png)
- Mobile initial state (`390x844`): [`assets/compare-mobile-390.png`](assets/compare-mobile-390.png)
- Journey 1 mid-workflow (`PT-1041` roomed + note + `Room 104` cleaned): [`assets/compare-key-flow.png`](assets/compare-key-flow.png)

---

## 3. Unblinded Third-Party Review Summary ([`BLIND-REVIEW.md`](BLIND-REVIEW.md))

| Dimension (1–10) | Arm A (Control · `Prototype X`) | Arm B (Treatment · `Prototype Y`) | Winner |
| :--- | :---: | :---: | :--- |
| **Interaction Leverage** | 6 / 10 | **9 / 10** | **Arm B (+3)** |
| **Structural Economy** | 6 / 10 | **8 / 10** | **Arm B (+2)** |
| **Cognitive Load & Scannability** | **8 / 10** | 7 / 10 | **Arm A (+1)** |
| **Error Safety & Commit Boundaries** | 6 / 10 | **9 / 10** | **Arm B (+3)** |
| **Aesthetic & UX Craft** | 5 / 10 | **8 / 10** | **Arm B (+3)** |
| **Total** | **31 / 50** | **41 / 50** | **Arm B (+10 · Ship Decision)** |

### Honest Breakdown: Where Arm A Beat Arm B
A trustworthy benchmark must report where Control outperformed Treatment:
1. **Default Queue Triage Sorting:** Arm A sorted the default `All` queue by clinical priority (`Waiting` -> `Urgent` -> longest wait), placing all 3 unroomed Urgent patients (`PT-1041`, `PT-1043`, `PT-1050`) in rows 1–3. Arm B rendered the queue in raw seed-ID order, burying Urgent patient `PT-1050` (deep thumb laceration) at row 10—off-screen on mobile.
2. **Mobile Tab Object Context:** Arm A labeled its middle mobile tab `Patient PT-1041`, whereas Arm B used the generic label `Patient`.
3. **Right-Rail & Mobile Vertical Economy:** By keeping `SMS & Shift Log` inline in the right rail alongside Rooms and Clinicians, Arm B caused text truncation on room/clinician sublines (`Unoccupied · Read...`, `Dr. Hannah...`) and pushed the log to the bottom edge of `1440x900`. On `390x844`, Arm B's multi-row filter chrome consumed ~55–60% of the viewport before the first patient card.

---

## 4. Generalization Check: Domain 2 (`Beacon` Feature-Flag Console)

To verify that the structural leverage delta is not a one-off artifact of the clinical domain, we ran a paired architecture/wireframe-spec A/B check on an unrelated 10-feature DevOps domain ([`PROMPT.md`](../../prompts/02-beacon-rollout/PROMPT.md) — **Beacon**, a feature-flag and production rollout console) with identical blinding and model parity (Gemini 4 Neon).

| Structural Dimension | Control ([`gen2-control-spec.md`](gen2-control-spec.md)) | Treatment ([`gen2-treatment-spec.md`](gen2-treatment-spec.md)) |
| :--- | :--- | :--- |
| **Desktop View / Tab Count** | 2 primary views + **2 inspector tabs** (`Rollout & Rules` vs. `Staging vs Prod Parity`) + 2 modals | **1 unified workspace view** (`Rollout Console`, zero inspector tabs) + 2 guarded overlays |
| **Staging vs. Prod Parity Visibility** | Hidden behind a tab switch away from rollout controls | **Inline strip directly above Rollout & Cohorts** (visible while adjusting %) |
| **Primary Commit Labeling** | Generic `Apply Change` | Target + scope repeated on CTA (`Apply 50% to Prod (~36.8k users)`) |
| **Cohort Override Friction** | Staged behind `Apply Change` + mandatory Change Note | Direct-commit toggles with in-place receipt + one-click `Undo Last Step` |
| **High-Impact Boundaries (FR9 & FR10)** | Guarded modals for Multi-Region Kill-Switch & Permanent Archive | Guarded interlocks with explicit 3-region blast radius & live `0%` traffic precondition |
| **Keyboard-Only Flow** | Not specified beyond `Esc` | Full operational bindings (`J/K`, `/`, `1–4`, `R`, `U`, `Shift+K`, `Esc`) |

**Generalization Verdict:** The exact same behavioral signature repeated in Domain 2—Treatment eliminated a context-breaking tab switch (`Staging vs. Prod Parity`), attached target/scope directly to the commit control, and preserved strict interlocks on multi-region/permanent actions.

---

## 5. Concrete `design-leverage` v2 Refinements (Derived from Observed Gaps)

Every gap surfaced by the blinded review maps directly to a concrete, domain-agnostic rule improvement for `design-leverage` v2 (see [`docs/v2-refinements.md`](../../../docs/v2-refinements.md) for the full rule drafts and Experiment 02 outline; `skill/design-leverage/` remains pinned to the tested v1 baseline so Experiment 01 stays verbatim reproducible):

1. **Add a Default Decision-Order Rule:** *"Never leave a primary work queue in raw ID or insertion order. Default-sort by the user's primary operational urgency (status -> severity/acuity -> wait/age) so critical items are visible above the fold without touching a filter."*
2. **Add an Over-Compression & Fold-Budget Guardrail:** *"Eliminating modals must not crowd a fixed side rail into text truncation or push live logs below the desktop fold. If a rail holds 3+ sections at `1440x900`, make secondary sections compact/collapsible or tighten redundant subcopy so every live status line fits without ellipsis."*
3. **Add a Mobile Chrome Budget & Context-Carrying Tab Rule:** *"On narrow viewports (`390x844`), keep header + filter chrome under ~35% of viewport height (collapse secondary filters behind a toggle) so primary queue items dominate above the fold, and carry the active object ID on Master/Detail tabs (e.g., `Patient PT-1041` rather than generic `Patient`)."*

---

## 6. Limitations, Threats to Validity & Public Benchmark Roadmap

### Honest Limitations
- **Sample Size (`N = 1` full-app pair + `1` spec pair, single model):** Results establish clear structural separation on Gemini 4 Neon, not yet statistical generalization across Claude, GPT, and Gemini model families.
- **Single Blinded LLM Evaluator:** Although strictly blinded and grounded in 8 real screenshots + DOM traces, human timed usability trials with real triage nurses remain future work.
- **Token & Tool-Call Cost:** Treatment (`Arm B`) consumed more build tokens/tool calls than Control (`34` vs. `15` tool calls, `7m 31s` vs. `5m 52s`), reflecting the extra design-analysis and self-verification pass.

### Public Benchmark Roadmap (`Tinycute00/design-leverage`)
- **Experiment 01 (Completed):** 10-feature blinded full-app A/B test (`Clearline`) + Domain 2 architecture generalization check (`Beacon`).
- **Experiment 02 (Next Planned Public Benchmark):** **Visual/Icon Signifier Leverage** — measuring how effectively an interface conveys state, urgency, and affordances via icons and visual signifiers without redundant prose.
- **Experiment 03+ (Future):** Multi-model replication matrix (across model families) and human-in-the-loop timed usability benchmarks on live `specimens/` builds.
