# Product Specification (Domain 2): Beacon — SaaS Feature Flag & Production Rollout Console

Design the complete UI architecture, screen/region layout, ASCII wireframe, state model, and user-flow specification for **Beacon**, a feature flag and production rollout console used by release engineers on desktop (`1440x900`) and mobile (`390x844`).

## Functional Requirements (10 Features)

1. **Flag Inventory & Filtering**: List 15 feature flags with key, owner team, environment (`Staging`, `Production`), current rollout %, health status (`Healthy`, `Elevated Errors`, `Degraded`), and last modified timestamp. Filter by environment, health status, owner team, or search by key.
2. **Flag Detail & Targeting Rules**: Inspect a flag's description, active user segments, linked experiment ID, recent error-rate delta, and rule conditions.
3. **Rollout Percentage Adjustment**: Adjust a flag's traffic percentage (e.g., 5% -> 25% -> 50% -> 100%) with immediate preview of estimated affected active users.
4. **Cohort / Beta Override Toggle**: Enable or disable specific internal/beta cohorts (e.g., `staff`, `beta-enterprise`) for a flag.
5. **Change Annotation / Audit Note**: Attach a short release note explaining why a rollout step was changed, visible in the flag's timeline.
6. **Staging vs. Production Parity View**: Compare a flag's current Staging configuration against Production (rollout %, rules, version) to spot drift.
7. **Quick Rollback / Undo Last Step**: Revert the most recent rollout percentage or cohort toggle back to its previous state if error rates spike.
8. **Live Fleet Health & Impact Summary**: Show top-level operational counts: flags in active rollout, flags with elevated errors, total active users currently exposed to partial rollouts, and pending drift count.
9. **Multi-Region Emergency Kill-Switch (Multi-Scope High-Impact Action)**: Disable a flag immediately across all production regions (US-East, EU-West, AP-Northeast), impacting all currently exposed users at once and triggering an incident log entry.
10. **Permanent Archive & Delete Flag (Irreversible Action)**: Permanently archive and delete a deprecated flag (requiring a reason and verifying zero active production traffic or explicit override), removing it from active evaluation permanently.

## Deliverable Format
Produce a concise, concrete Markdown specification (~120–200 lines) containing:
- Information architecture & top-level screen/view count
- Desktop (`1440x900`) and Mobile (`390x844`) layout structure (ASCII wireframe + component inventory)
- Exact interaction flows (click/input sequence) for: (a) inspecting a degraded flag, adjusting rollout %, adding a note, and reverting; (b) triggering the Multi-Region Emergency Kill-Switch; (c) permanently archiving a flag
- Model parity metadata (human-readable model name and reasoning level used for the run).
