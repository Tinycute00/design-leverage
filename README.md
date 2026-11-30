# design-leverage

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

**An open-source interaction-leverage skill and blinded UX benchmark suite for AI coding agents.** Most agent UI workflows split between `frontend` (visual styling and implementation) and `visual-qa` (rendered surface verification), leaving a structural gap in the middle: *which interactive object can carry information the user already provided into the next step, eliminating repeated identification, navigation, or input?* `design-leverage` targets that pure UX interaction-leverage layer—and tests its effect with reproducible, blinded full-app A/B experiments.

Read the Traditional Chinese Experiment 01 summary: [繁體中文實驗總結 (`SUMMARY-ZH.md`)](evals/results/exp-01-clearline/SUMMARY-ZH.md).

---

## Experiment 01 Preview (`Clearline` — Blinded 10-Feature A/B Benchmark)

In a strictly blinded third-party HCI review (randomized `Prototype X` = Control / `Arm A`, `Prototype Y` = Treatment / `Arm B`, identical underlying model **Gemini 4 Neon** across all 5 runs with zero model overrides):

- **Treatment (`Arm B`, `frontend` + `design-leverage`) beat Control (`Arm A`, `frontend` only) by +10 points (`41/50` vs. `31/50`)** and earned the blinded **Ship** recommendation—cutting modals from 3 to 1, turning the room/clinician floor into a bidirectional direct-manipulation surface, enforcing atomic rooming commits, and keeping the SMS/shift log visible in place.
- **Control (`Arm A`) beat Treatment (`Arm B`) on Cognitive Load & Scannability (`8/10` vs. `7/10`)** by default-sorting the triage queue by urgency and avoiding right-rail text truncation and tall mobile filter chrome. Those observed gaps directly produced the three `v2` refinements in [`docs/v2-refinements.md`](docs/v2-refinements.md).
- **Domain 2 Generalization (`Beacon` feature-flag console):** The same structural separation repeated on an unrelated 10-feature DevOps spec—Treatment placed Staging vs. Production parity inline beside rollout controls (zero inspector tabs), whereas Control hid parity behind a tab switch.

![Desktop 1440x900 side-by-side comparison of Arm A (Control) and Arm B (Treatment) on Clearline](evals/results/exp-01-clearline/assets/compare-desktop-1440.png)

![Mobile 390x844 side-by-side comparison of Arm A (Control) and Arm B (Treatment) on Clearline](evals/results/exp-01-clearline/assets/compare-mobile-390.png)

Full metrics, walkthrough traces, and limitations: [`evals/results/exp-01-clearline/REPORT.md`](evals/results/exp-01-clearline/REPORT.md).

---

## Install

`skill/design-leverage/` is a self-contained, cross-harness skill package (`SKILL.md` + 3 concise reference files) pinned to the exact tested v1 baseline. Copy the folder into your agent's skill root:

```bash
# OmO / cross-agent user skills
cp -r skill/design-leverage ~/.agents/skills/design-leverage

# Claude Code
cp -r skill/design-leverage ~/.claude/skills/design-leverage

# Codex
cp -r skill/design-leverage ~/.codex/skills/design-leverage

# Cursor (project-local rules/skills)
cp -r skill/design-leverage .cursor/skills/design-leverage
```

### Preview the Runnable Clearline Specimens Locally

Both `Arm A` (Control) and `Arm B` (Treatment) are self-contained static web apps (HTML/CSS/JS, zero CDN dependencies, zero build step):

```bash
python3 -m http.server 8123 --directory specimens/clearline
```

Then open:
- Control (`Arm A`): `http://127.0.0.1:8123/arm-a/index.html`
- Treatment (`Arm B`): `http://127.0.0.1:8123/arm-b/index.html`

---

## Documentation

- **Skill Package (Tested v1 Baseline):** [`skill/design-leverage/SKILL.md`](skill/design-leverage/SKILL.md) ([`patterns.md`](skill/design-leverage/references/patterns.md), [`fingerprint.md`](skill/design-leverage/references/fingerprint.md), [`specimens.md`](skill/design-leverage/references/specimens.md))
- **First-Principles Theory & Three-Layer Architecture:** [`docs/theory.md`](docs/theory.md)
- **v2 Refinements & Experiment 02 Outline:** [`docs/v2-refinements.md`](docs/v2-refinements.md)
- **Experiment 01 Full Report (EN):** [`evals/results/exp-01-clearline/REPORT.md`](evals/results/exp-01-clearline/REPORT.md)
- **Experiment 01 Summary (繁體中文):** [`evals/results/exp-01-clearline/SUMMARY-ZH.md`](evals/results/exp-01-clearline/SUMMARY-ZH.md)
- **Blinded Third-Party Review & Randomization Key:** [`evals/results/exp-01-clearline/BLIND-REVIEW.md`](evals/results/exp-01-clearline/BLIND-REVIEW.md) · [`blinding-key.json`](evals/results/exp-01-clearline/blinding-key.json)
- **Benchmark Prompts:** [`01-clearline-triage/PROMPT.md`](evals/prompts/01-clearline-triage/PROMPT.md) · [`02-beacon-rollout/PROMPT.md`](evals/prompts/02-beacon-rollout/PROMPT.md)
- **Repository Hygiene & Eval Guidelines:** [`AGENTS.md`](AGENTS.md)

---

## Roadmap

- [x] **Experiment 01 (`Clearline` + `Beacon`):** Blinded 10-feature full-app A/B benchmark and Domain 2 architecture generalization check on v1 baseline.
- [ ] **Skill v2 Refinements:** Integrate Default Decision-Order Sorting, Over-Compression & Fold-Budget Guardrail, and Mobile Chrome Budget & Context-Carrying Tabs ([`docs/v2-refinements.md`](docs/v2-refinements.md)).
- [ ] **Experiment 02 (Visual/Icon Signifier Leverage):** Blinded benchmark measuring zero-prose state legibility, icon-to-state precision, and above-the-fold density without sacrificing accessibility.
- [ ] **Experiment 03+ (Multi-Model & Human Replication):** Cross-model replication matrix (Claude, GPT, Gemini families) and timed human usability trials on runnable specimens.
