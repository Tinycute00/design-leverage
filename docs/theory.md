# First-Principles UX Leverage Research & Standalone Architecture

## 1. First Principles: What Is UX Leverage?

Most AI-generated and enterprise web interfaces fail not because their typography or color palette is ugly, nor because they lack features, but because they treat every user requirement as an isolated CRUD form behind a sidebar tab. A user who already located a record, inspected a discrepancy, or established a working context is forced to **re-identify the object, navigate to a separate surface, re-type known values, or hold numbers in working memory** just to complete the next step.

**UX Leverage** is the ratio of user intent accomplished to cognitive and motor work expended, measured across the *complete* multi-step task rather than a single static frame. Its single core design problem is:

> **Which interactive object can carry information the user already provided into the next step—eliminating repeated identification, navigation, cross-checking, or input—without collapsing safe commit boundaries?**

### Who It Serves
1. **Product engineers and AI coding agents** building operational, analytical, or multi-step tools where default LLM generation produces interchangeable card-grid + sidebar + modal-form scaffolding.
2. **Domain operators** performing high-frequency repetitive decisions (triage, scheduling, reconciliation, dispatch, review) punctuated by occasional high-consequence commits (publishing, billing, deletion, batch state transitions).

### The Crisp Three-Layer Boundary

A standalone `design-leverage` skill must refuse to drift into a style guide or a QA checklist. Its value comes from occupying the exact structural layer between **visual craft** and **surface verification**:

| Layer | Owning Skill | Core Question | Primary Artifacts | Explicit Non-Goals |
|---|---|---|---|---|
| **1. Interaction Structure & Leverage** | `design-leverage` | *What objects exist, what context do they carry across steps, where are commit boundaries placed, and what work is eliminated?* | Task-path deltas (`Place -> Object -> Action -> Visible result`), split/merge criteria, behavioral fingerprint, counterexample walkthroughs | Palette, font pairing, border radius, CSS animation, pixel layout verification |
| **2. Visual Styling & Implementation** | `frontend` | *How should this interaction structure be rendered with coherent typography, spacing, color, responsiveness, and clean code?* | Design tokens, layout grid, component styling, accessible DOM/CSS/JS implementation | Inventing task decomposition or deciding whether two workflows should share a commit boundary |
| **3. Rendered Surface Verification** | `visual-qa` | *Does the live rendered UI at desktop and mobile widths actually display legibly, cleanly, and without layout/focus/contrast defects?* | Paired light/dark screenshots, viewport checks (`1440px` / `390px`), per-item PASS/FAIL audit | Redesigning core domain workflows from scratch |

**The Grayscale Test:** If stripping color, brand copy, and elevation from two applications leaves identical card-rows opening identical sidebars and modals, the difference was purely Layer 2 (`frontend`), not Layer 1 (`design-leverage`). Conversely, if a prototype has high structural leverage (in-place reversible receipts, bidirectional object indexing, explicit scope at batch commits) even in bare wireframes, Layer 1 is doing real work.

---

## 2. Grounding in Established HCI & Interaction Literature

`design-leverage` is not a set of ad-hoc heuristics; each of its core rules maps directly to established HCI theory:

1. **Direct Manipulation** — Ben Shneiderman (*IEEE Computer*, 1983):
   - *Theory:* Continuous representation of objects of interest; physical/direct actions on objects instead of indirect command syntax; rapid, incremental, **reversible** operations whose impact on the object is immediately visible.
   - *Leverage Mapping:* "Verbs on the object" and "Record once, leave a receipt." When target equals scope and the action is reversible in place, acting directly on the object removes modal indirection while the immediate receipt + Undo preserves safety.

2. **Instrumental Interaction** — Michel Beaudouin-Lafon (*Proc. ACM CHI 2000*, pp. 446–453):
   - *Theory:* Interfaces should be evaluated by **degree of indirection** (spatial/temporal distance between control and affected object), **degree of integration** (ratio of input degrees of freedom to task degrees of freedom), and **degree of compatibility** (similarity between user action and system effect), enabled by *reification*, *polymorphism*, and *reuse*.
   - *Leverage Mapping:* Eliminating repeated object selection and cross-checking directly minimizes spatial and temporal indirection. Polymorphic object selection (one selected object serving inspect, edit, and follow-up verbs) embodies Beaudouin-Lafon's reuse principle.

3. **Object-Oriented UX (OOUX)** — Sophia Prater (ORCA methodology):
   - *Theory:* Users think in domain **Objects**, their **Relationships**, **Calls-to-Action (CTAs)**, and **Attributes**—not in navigation menus or verb-siloed screens ("Create", "Manage", "Reports").
   - *Leverage Mapping:* When an interface is organized around persistent domain objects instead of isolated feature tabs, context naturally carries across features. A 10-feature product does not require 10 screens; it requires coherent domain objects with context-aware verbs.

4. **Locus of Attention & Mode Errors** — Jef Raskin (*The Humane Interface*, 2000):
   - *Theory:* Humans have a single locus of attention. Mode errors occur when the system's internal state ("what will this action affect?") diverges from what sits at the user's locus of attention ("what I am currently looking at").
   - *Leverage Mapping:* Directly grounds the `design-leverage` safety rule: *"What I am looking at is not the same as what this action will change."* Whenever scope diverges from the focused object (e.g., batch posting, irreversible publishing, multi-item cancellation), the interface **must split** inspection from commitment and place explicit scope and consequence at the commit control.

5. **Signifiers, Not Affordances** — Don Norman (*Interactions* XV.6, 2008, pp. 13–17, `doi:10.1145/1409040.1409044`):
   - *Theory:* Affordances define what actions are possible; **signifiers** communicate *where* and *how* to act and *what state currently holds*.
   - *Leverage Mapping:* "State scope before the tap; leave evidence after." A silent toast or green checkmark that hides whether data is saved locally vs. published globally is a broken signifier. Persistent in-place receipts and explicit scope counts make state perceivable without forcing the user to open a separate history log.

6. **Learnable & Direct Interfaces** — Bret Victor (*Learnable Programming*, 2012; *Up and Down the Ladder of Abstraction*, 2011):
   - *Theory:* Users should never have to mentally simulate hidden state or memorize values from one view to interpret another. Side-by-side live evidence beats minimal-looking empty screens that hide state behind clicks.
   - *Leverage Mapping:* Directly grounds the "Check the reverse" principle: compressing three fields into a mysterious "smart" button that forces a log lookup afterward is *not* leverage; showing planned vs. actual or before vs. after side-by-side is denser yet eliminates memory load and round-trips.

---

## 3. Inspection of 3 Mature, Actively Maintained Open-Source References

To anchor both the **interaction architecture** and the **empirical evaluation harness** of a standalone `design-leverage` repository, we inspected three mature, actively maintained open-source projects.

### Reference 1: `tldraw/tldraw` — Spatial Direct Manipulation & Statechart Tool Architecture
- **Repository:** `https://github.com/tldraw/tldraw` (Docs: `https://tldraw.dev/sdk-features/tools`, `https://tldraw.dev/reference/editor/StateNode`)
- **Why It Matters:** `tldraw` is one of the clearest modern implementations of Instrumental Interaction in production TypeScript. Its `Editor` class routes all pointer and keyboard input through a hierarchical finite state machine of `StateNode` tools (`select`, `draw`, `hand`, etc.), paired with a reactive transactional store where selection carries context, contextual controls appear at the object, and every mutation is an atomic, reversible history entry.
- **What We Adopt:**
  - Treating user workflows as explicit **state transitions on domain objects** (selection state vs. manipulation state vs. commit state) rather than ad-hoc booleans and modal flags.
  - Atomic, reversible transaction semantics for high-frequency edits so users can act fast without fear of irreversible misclicks.
- **What Remains Uniquely Ours:**
  - `tldraw` targets freeform 2D canvas authoring. `design-leverage` generalizes direct manipulation and context reuse to **non-canvas business, operational, and analytical web apps** (tables, timelines, queues, ledgers, mobile narrow viewports) where irreversible multi-scope commits must be explicitly gated rather than collapsed into single-gesture canvas actions.

### Reference 2: `adobe/react-spectrum` (React Stately + React Aria) — Structural Separation of Behavior from Styling
- **Repository:** `https://github.com/adobe/react-spectrum` (Architecture: `https://react-aria.adobe.com/blog/introducing-react-spectrum`, `https://react-aria.adobe.com/hooks`)
- **Why It Matters:** Adobe's React Spectrum proves at massive production scale that **interaction architecture is cleanly separable from visual design**. It splits every UI primitive into three independent layers: `@react-stately` (platform-agnostic state & selection logic), `@react-aria` (interaction behavior, keyboard navigation, focus management, ARIA semantics across mouse/touch/keyboard), and `@react-spectrum` (visual styling).
- **What We Adopt:**
  - The architectural proof that **behavioral/interaction contracts belong in a separate layer from visual styling**.
  - Strict preservation of familiar keyboard, focus, and error conventions across pointer and non-pointer devices (explicitly guarding against "novelty UX" that breaks accessibility or focus order).
- **What Remains Uniquely Ours:**
  - React Aria operates at the **widget/component level** (how a single listbox, popover, or table behaves). `design-leverage` operates one level higher—at the **workflow and cross-object task level** (whether two features should live on the same object, how context flows from step 1 to step 3, and when to split vs. merge commit boundaries).

### Reference 3: `promptfoo/promptfoo` — Declarative A/B Skill & Agent Evaluation Harness
- **Repository:** `https://github.com/promptfoo/promptfoo` (Docs: `https://www.promptfoo.dev/docs/configuration/expected-outputs/`, `https://www.promptfoo.dev/docs/configuration/expected-outputs/model-graded/llm-rubric/`)
- **Why It Matters:** Promptfoo is the leading mature open-source harness for comparing prompts, skills, and models side-by-side via declarative YAML matrices. It combines **deterministic programmatic assertions** (runtime checks, schema/count checks, custom scripts) with **model-graded rubrics** (`llm-rubric`) and stores reproducible evaluation outputs for side-by-side inspection.
- **What We Adopt:**
  - Combining **hard objective metrics** (click counts, context re-entries, view counts, console errors, scope-visibility checks, undo receipts) with **rubric-based blind evaluation** rather than relying solely on subjective LLM aesthetics.
  - Declarative benchmark suites where the exact same domain prompt is run across Control vs. Treatment and across multiple models to separate skill signal from model variance.
- **What Remains Uniquely Ours:**
  - Promptfoo evaluates text/JSON outputs by default. Evaluating a **UX skill** requires a **browser-execution harness** (serving runnable apps, scripting identical multi-step user journeys at desktop `1440x900` and mobile `390x844`, capturing DOM/interaction traces + screenshots, and enforcing strict blinding against `eval-integrity` failure modes like hypothesis priming and circular judging).

---

## 4. Proposed Standalone Repository Architecture

`design-leverage` is structured as a **public open-source repository from Day 1** (`Tinycute00/design-leverage`, **MIT License**, with a versioned public experiment log). It is organized into four cleanly separated pillars so practitioners can install *only* the skill while researchers and contributors can inspect and reproduce every empirical claim:

```text
Tinycute00/design-leverage/
├── README.md                        # Problem statement, 3-layer boundary, quickstart, benchmark summary
├── LICENSE                          # MIT
├── docs/
│   ├── theory.md                    # First-principles UX leverage & HCI literature grounding
│   ├── boundaries.md                # Crisp separation: design-leverage vs. frontend vs. visual-qa
│   └── eval-methodology.md          # Blinded A/B protocol, eval-integrity checklist, metrics spec
├── skill/
│   └── design-leverage/             # Cross-harness installable skill package (OmO / Claude / Codex / Cursor)
│       ├── SKILL.md                 # Concise, domain-agnostic operating rules
│       └── references/
│           ├── patterns.md          # Context-reuse patterns & explicit split criteria
│           ├── fingerprint.md       # Behavioral axis matrix & swap test
│           └── specimens.md         # Annotated real-world interaction specimens
├── evals/
│   ├── prompts/                     # Neutral, blinded 10-feature domain prompts (no leverage hints)
│   │   ├── 01-triage-scheduler/
│   │   ├── 02-release-readiness/
│   │   └── ...
│   ├── harness/                     # Local static server + headless browser journey runner + metrics collector
│   ├── rubrics/                     # Blinded third-party evaluator prompt & scoring rubric
│   └── results/                     # Public experiment log: versioned A/B runs, blinding keys, screenshots, multi-model matrices
└── specimens/
    └── gallery/                     # Runnable Control vs. Treatment web specimens for live inspection
```

### Design Principles for the Standalone Repo
1. **Skill stays lean and domain-agnostic:** `skill/design-leverage/` carries zero vertical-specific jargon and stays small enough to load cleanly into any coding-agent context window without crowding out `frontend`.
2. **Public experiment log next to the skill:** Every v2/v3 edit to `SKILL.md` is regression-tested against `evals/prompts/` using the browser journey harness and logged publicly under `evals/results/`, turning UX skill authoring from "vibe-based prompt tweaking" into reproducible open engineering.
3. **Cross-harness portability:** The skill folder follows the standard `SKILL.md` + `references/` layout so it works identically in OmO, Claude Code, Codex, and Cursor without harness-specific lock-in.

### Public Benchmark Roadmap
- **Experiment 01 (Round 1 — Baseline Full-App Benchmark):** Blinded 10-feature full-app A/B test (`Clearline` clinical triage & scheduling workspace) with headless browser journey metrics, blinded third-party review, and a Domain 2 architecture generalization check (`Beacon` feature-flag & production rollout console).
- **Experiment 02 (Next Planned Public Benchmark):** **Visual/Icon Signifier Leverage** — measuring how effectively an interface conveys state, urgency, and affordances via icons and visual signifiers without redundant prose.
- **Experiment 03+ (Multi-Model & Human Validation):** Cross-model replication matrix and timed human-participant usability trials on the live `specimens/gallery/` builds.

---

## Sources & References
- Ben Shneiderman (1983), *Direct Manipulation: A Step Beyond Programming Languages*, IEEE Computer 16(8).
- Michel Beaudouin-Lafon (2000), *Instrumental Interaction: An Interaction Model for Designing Post-WIMP User Interfaces*, Proc. ACM CHI 2000, pp. 446–453.
- Jef Raskin (2000), *The Humane Interface: New Directions for Designing Interactive Systems*, Addison-Wesley.
- Don Norman (2008), *Signifiers, Not Affordances*, ACM Interactions XV.6, pp. 13–17 (`doi:10.1145/1409040.1409044`).
- `tldraw/tldraw`: https://github.com/tldraw/tldraw · https://tldraw.dev/sdk-features/tools · https://tldraw.dev/reference/editor/StateNode
- `adobe/react-spectrum`: https://github.com/adobe/react-spectrum · https://react-aria.adobe.com/blog/introducing-react-spectrum · https://react-aria.adobe.com/hooks
- `promptfoo/promptfoo`: https://github.com/promptfoo/promptfoo · https://www.promptfoo.dev/docs/configuration/expected-outputs/model-graded/llm-rubric/
