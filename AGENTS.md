# Repository Guidelines (`design-leverage`)

This is a public, MIT-licensed open-source research and agent-skill repository. Every file committed here is public by default.

## 1. Public-Safety & Privacy Hygiene
- Never commit local filesystem paths, personal emails, tokens, secrets, chat IDs, private repository names, or client/company references.
- Never commit internal agent-harness identifiers, provider/subscription strings, environment-variable names, or internal task IDs. Record model parity in human-readable form only (e.g., `"Gemini 4 Neon (identical underlying model across all runs, native routing with zero model overrides)"`).
- Run a link check and privacy regex sweep before every commit.

## 2. Skill Package Discipline (`skill/design-leverage/`)
- Keep `skill/design-leverage/` lean, domain-agnostic, and focused strictly on **interaction leverage** (object reuse, state preservation, commit boundaries, and structural economy). Do not turn it into a visual style guide (`frontend`) or a visual QA checklist (`visual-qa`).
- Preserve benchmark reproducibility: `skill/design-leverage/` currently holds the exact v1 baseline tested in Experiment 01. Do not silently mutate the v1 skill without versioning the change against a new controlled experiment; document proposed improvements in `docs/v2-refinements.md` first.

## 3. Experiment Integrity (`evals/`)
- Every new benchmark under `evals/` must follow blinded A/B protocol:
  1. Neutral, domain-general prompt with zero hints toward `design-leverage` or structural compression.
  2. Strict arm isolation (Control = base frontend skill only; Treatment = base frontend skill + `design-leverage`) with identical underlying model parity across all build and evaluation runs.
  3. Cryptographically randomized blinding key generated before third-party review; evaluator receives only the neutral prompt, anonymized screenshots, and anonymized interaction traces.
  4. Real headless-browser verification at both desktop (`1440x900`) and mobile (`390x844`) viewports with zero console/page errors.
  5. Honest reporting: publish losses, regressions, trade-offs, and token/tool-call costs alongside wins.

## 4. Runnable Specimens (`specimens/`)
- Keep every specimen self-contained static HTML/CSS/JS with zero external CDN dependencies and zero build step so anyone can verify it locally with `python3 -m http.server`.
