# Beacon — Feature Flag & Production Rollout Console Specification

## 1. Design Leverage & Information Architecture

**Decision observation:** In a live rollout incident, a release engineer needs to identify which flag is degraded, see current exposed users, compare Staging vs. Production parity, and verify blast radius *before* changing traffic. Therefore, operational counts act as live ledger filters, and the selected flag's telemetry, parity diff, and rollout controls stay persistently beside the flag ledger rather than behind page navigations or covering drawers.

**Metaphor contrast:** *Flight-deck throttle with live altitude readout* (continuous telemetry attached to the commit control, in-place receipt + Undo for reversible single-flag steps, physical interlocks for multi-region kill and permanent delete) vs. *Change-request ticket form* (split across list, detail, edit modal, audit tab, and environments tab).

**Eliminated work:**
- *Old path:* `KPI Dashboard -> Click Degraded tile -> Flag List -> Click Flag -> Detail Page -> Edit Rollout Modal (mental user-count math) -> Save -> Notes Tab -> Add Note -> Environments Tab (re-check Staging) -> Detail -> Rollback Modal -> Confirm`
- *New path:* `Fleet Filter Strip (Click "Degraded") -> Flag Ledger Row (selects into Bench) -> Rollout Control + inline Note (live affected-user preview + Staging/Prod parity visible side-by-side) -> Apply in place -> Inline Receipt + one-click Undo`
- *Preserved context:* Flag key, environment, error-rate delta, and Staging parity never leave the viewport; no ID memorization or tab switching.
- *Counterexamples handled:* (1) Wrong row selected -> selection is strictly read-only inspection; commit button repeats exact target & scope (`Apply 50% to Prod · ~36.8k users`). (2) Interrupted mid-task -> uncommitted edits stay visibly badged `Draft` without auto-saving; committed changes persist a timestamped receipt + `Undo last step`. (3) Keyboard-only -> `J/K` selects flags, `/` searches, `1–4` toggles fleet filters, `R` focuses rollout, `U` undoes last step, `Shift+K` opens Kill-Switch, `Esc` closes overlays.

**Top-Level View Count:**
- **Desktop (`1440x900`):** **1 Primary Workspace View** (`Rollout Console`, 3 synchronized regions: Fleet Health Strip + Flag Ledger + Inspection & Control Bench) + **2 Guarded Action Overlays** (`Multi-Region Kill-Switch Interlock`, `Permanent Archive & Delete Gate`).
- **Mobile (`390x844`):** **2 Stacked Drilldown Views** (`View 1: Fleet & Flag Ledger` <-> `View 2: Flag Control Bench`) + the same **2 Guarded Bottom-Sheet Overlays** (decision-critical numbers—rollout %, error delta, affected users, drift—stay pinned at the top; rules and timeline sit below).

---

## 2. Desktop Layout (`1440x900`) — ASCII Wireframe

```text
+------------------------------------------------------------------------------------------------------+
| BEACON  [Fleet: Active Rollouts (6)] [Elevated/Degraded (2)*] [Exposed Users: 142.4k] [Drift (4)]   |
+---------------------------------------------------+--------------------------------------------------+
| FLAG LEDGER (15 flags)                            | INSPECTION & CONTROL BENCH: checkout.one_click   |
| [Search key... (/)] [Env: All v] [Health: All v]  | Owner: Payments | Exp: EXP-412 | Prod: DEGRADED  |
| [Team: All v] [Clear filters]                     | Error Δ: +2.4% (vs baseline) | Updated: 2m ago   |
|---------------------------------------------------|--------------------------------------------------|
| KEY                 ENV   ROLL%  HEALTH    UPD    | STAGING vs. PRODUCTION PARITY       [Drift: Yes] |
| >checkout.one_click Prod   25%  DEGRADED   2m     | Staging: 100% | v14 | Rules: 3 (EU+US+staff)     |
|  search.v2_ranker   Prod   50%  ELEVATED   9m     | Prod:     25% | v13 | Rules: 2 (US+staff)  [Diff]|
|  pay.apple_express  Prod   10%  Healthy   18m     |--------------------------------------------------|
|  auth.passkey_v3    Stg   100%  Healthy   34m     | ROLLOUT & COHORTS (Prod · Target == Scope)       |
|  billing.tax_v2     Prod    5%  Healthy    1h     | Rollout %: [0] [5] [25*] [50] [100]  [ 25 ] %    |
|  ... (10 more rows, virtual/scrollable list)      | Est. Impact: 18,400 active users (Δ +0)          |
|                                                   | Cohorts: [x] staff (120)  [ ] beta-enterprise    |
|                                                   | Release Note: [Why this change? (optional)...  ] |
|                                                   | [ Apply Rollout (Primary) ]  [ Undo Last Step ]  |
|                                                   | Receipt: 14:18 UTC 5%->25% by @alex "Canary"     |
|                                                   |--------------------------------------------------|
|                                                   | TARGETING RULES & TIMELINE                       |
|                                                   | Desc: One-click checkout modal for returning usr |
|                                                   | Segments: US-Returning, Mobile-iOS | Cond: 2     |
|                                                   | Timeline: 14:18 5%->25% · 13:50 staff ON         |
|                                                   |--------------------------------------------------|
|                                                   | HIGH-IMPACT & LIFECYCLE (Guarded Interlocks)     |
|                                                   | [ Emergency Kill-Switch (3 Regions) ] [Archive…] |
+---------------------------------------------------+--------------------------------------------------+
```

---

## 3. Mobile Layout (`390x844`) — ASCII Wireframe

```text
VIEW 1: FLEET & FLAG LEDGER (390x844)         VIEW 2: FLAG CONTROL BENCH (390x844)
+-----------------------------------+         +-----------------------------------+
| BEACON            [Filter (2) v]  |         | < Ledger   checkout.one_click     |
| [Active 6] [Degraded 2*] [Drift 4]|         | Prod: 25% | DEGRADED (+2.4% err)  |
| Exposed (partial): 142.4k users   |         | Exposed: 18,400 | Drift: Stg 100% |
| [Search flag key...             ] |         +-----------------------------------+
+-----------------------------------+         | ROLLOUT (Prod)                    |
| checkout.one_click       DEGRADED |         | [0] [5] [25*] [50] [100]  [25]%   |
| Prod 25% · Payments · 2m · Drift  |         | Preview: 18,400 users (Δ +0)      |
|-----------------------------------|         | Cohorts: [x] staff [ ] beta-ent   |
| search.v2_ranker         ELEVATED |         | Note: [Release note...          ] |
| Prod 50% · Discovery · 9m · Drift |         | [     Apply Rollout to Prod     ] |
|-----------------------------------|         | [ Undo Last Step (to 5%) ]        |
| pay.apple_express         Healthy |         +-----------------------------------+
| Prod 10% · Payments · 18m         |         | PARITY: Stg 100%(v14) vs Prd 25%  |
|-----------------------------------|         | RULES: EXP-412 · 2 segments [v]   |
| auth.passkey_v3           Healthy |         | TIMELINE: 14:18 5%->25% "Canary"  |
| Stg 100% · Identity · 34m         |         +-----------------------------------+
| ... (scroll through all 15 flags) |         | [ Emergency Kill-Switch (3 Reg) ] |
+-----------------------------------+         | [ Archive & Delete Flag...      ] |
                                              +-----------------------------------+
```

---

## 4. Interactive Controls Inventory (Mapped to Requirements 1–10)

| Region | Control | Req | Action & Scope Rule |
|---|---|---|---|
| **Fleet Health Strip** | Operational filter chips (`Active Rollouts`, `Elevated/Degraded`, `Pending Drift`) + live `Exposed Users` readout | #8, #1 | Click toggles ledger filter in place; zero page navigation; `Exposed Users` updates live on every rollout commit/kill. |
| **Flag Ledger** | Search input (`/`), `Environment` (`All/Staging/Production`), `Health` (`Healthy/Elevated/Degraded`), `Owner Team` selects, 15 flag rows | #1 | Filters 15 flags immediately; selecting a row updates Bench (desktop) or pushes View 2 (mobile). Never mutates flag state. |
| **Bench Header & Rules** | Flag description, active segments, linked experiment ID, error-rate delta, rule conditions list (collapsible on mobile) | #2 | Read-only inspection; key + environment + error delta stay pinned above controls at both widths. |
| **Parity Strip** | Staging vs. Production comparison (`rollout %`, `version`, `rule count`) + `Diff` expand toggle | #6 | Shows side-by-side drift inline so engineers never leave the flag to verify Staging before promoting/reverting. |
| **Rollout Control** | Preset step buttons (`0/5/25/50/100%`) + numeric input (`0–100`) + live `Est. affected users (Δ)` + inline `Release Note` + primary `Apply Rollout` | #3, #5 | Primary action (1 per screen). Preview recalculates synchronously; `Apply` commits to target env, appends note to timeline, shows inline receipt. |
| **Cohort Toggles** | Checkbox/switch per cohort (`staff`, `beta-enterprise`) | #4 | Target == scope & reversible -> commits immediately in place with timestamped receipt + `Undo`. |
| **Rollback & Timeline** | `Undo Last Step` button (pinned beside Apply & in receipt) + chronological audit timeline | #7, #5 | Reverts latest rollout % or cohort toggle to prior value in one click; logs rollback entry + receipt; disabled when no prior step exists. |
| **Emergency Kill-Switch** | Danger trigger -> **Kill-Switch Interlock Modal/Sheet** (`US-East`, `EU-West`, `AP-Northeast`, total exposed users, incident reason input, `Kill Flag Across 3 Regions`) | #9 | Multi-scope high-impact action -> never one-tap. States 3-region blast radius & auto-incident log before confirm; cuts Prod to `0%` globally. |
| **Permanent Archive** | `Archive & Delete…` -> **Archive Gate Modal/Sheet** (live Prod traffic check, force-override checkbox if `>0%`, required reason, typed flag-key match, `Permanently Archive & Delete`) | #10 | Irreversible action -> gated by zero-traffic check (or explicit override + user count) + reason + key confirmation; removes flag permanently. |

*Surface & Accessibility Floor:* Touch targets `>=44x44px` on mobile, pointer targets `>=24x24px` on desktop; WCAG 2.2 AA contrast (`>=4.5:1` text, `>=3:1` controls); state-stable buttons (fixed width slots during `Applying…`); no passive stat cards, no left-border accent stripes, no glass/blur panels.

---

## 5. State Model & Transitions

| State | Trigger / Condition | Visible UI | Allowed Next Action | Must Not Show |
|---|---|---|---|---|
| **Loading / Unknown** | Initial fetch or filter/flag refresh failed | Skeleton rows; on failure, inline error banner + `Retry` | `Retry` or change filter | Fake `0 flags` empty state or `0%` rollout |
| **Inspecting (Clean)** | Flag selected; no unsaved rollout draft | Telemetry, Parity, Rollout at committed %, Timeline | Edit rollout %, toggle cohort, Undo, Kill-Switch, Archive | Unsaved-draft badge or stale error |
| **Rollout Draft** | Rollout % or note edited, not yet applied | `Draft` badge, live `Est. users (Δ)` preview, active `Apply Rollout` | `Apply Rollout` or `Discard` | Receipt claiming new % is live |
| **Applying / Reverting** | `Apply Rollout` or `Undo Last Step` submitted | Inline spinner inside fixed-width button; controls locked | Wait for response (bounded timeout -> error + retry) | Auto-advance to another flag |
| **Committed Receipt** | Rollout, Cohort toggle, or Undo succeeded | Inline receipt (`25%->50% · +18.4k users · timestamp`), updated Fleet Strip & Timeline, active `Undo` | `Undo Last Step`, further edit, or select next flag | Stale draft badge or prior spinner |
| **Kill-Switch Interlock** | `Emergency Kill-Switch` clicked | Modal/Sheet listing `US-East`, `EU-West`, `AP-Northeast`, affected users, incident note, confirm CTA | `Kill Flag Across 3 Regions` or `Cancel` (`Esc`) | One-tap commit without scope confirmation |
| **Killed (Incident)** | Kill-Switch confirmed | Prod `0%`, `KILLED · Incident #INC-...` banner, Fleet Strip decremented, timeline entry | Inspect incident or initiate controlled re-rollout | Ambiguous `Healthy` or `Draft` state |
| **Archive Gate** | `Archive & Delete…` clicked | Modal/Sheet with Prod traffic check (`0%` pass vs `>0%` blocked until explicit override), reason, key input | Confirm when preconditions met, or `Cancel` (`Esc`) | Enabled delete button before key + reason + traffic gate |
| **Archived (Removed)** | Archive confirmed | Flag removed from 15-flag ledger & evaluation; ledger receipt toast (`Archived <key>`) | Select remaining flag | Deleted flag still selectable in ledger |

---

## 6. Exact Step-by-Step User Flows

### Flow A: Inspect Degraded Flag -> Adjust Rollout % -> Add Note -> Revert
1. **Filter:** Click `Elevated/Degraded (2)` in the Fleet Health Strip (desktop) or top filter strip (mobile) -> ledger narrows to degraded/elevated flags.
2. **Inspect:** Click `checkout.one_click` -> Bench loads description, `EXP-412`, `Error Δ: +2.4%`, 2 segments, rule conditions, and Staging (`100%`, v14) vs. Production (`25%`, v13) parity drift. (On mobile, pushes View 2.)
3. **Adjust & Preview:** Click `50` preset (or type `50`) -> preview updates immediately to `Est. Impact: 36,800 active users (Δ +18,400)`; `Apply Rollout` updates label to `Apply 50% to Prod (~36.8k users)`.
4. **Annotate & Commit:** Type `"Testing fix for checkout timeout"` in `Release Note`, click `Apply Rollout` -> button holds fixed width while applying -> commits in place, showing receipt `14:24 UTC · 25% -> 50% · +18.4k users · "Testing fix..."`, appending to Timeline, and updating Fleet `Exposed Users`.
5. **Revert:** Error delta climbs -> click `Undo Last Step` beside the receipt -> reverts Prod from `50%` back to `25%` (`-18.4k users`), replaces receipt with `Reverted to 25% · 14:26 UTC`, and logs rollback in Timeline.

### Flow B: Trigger Multi-Region Emergency Kill-Switch
1. **Trigger:** In `checkout.one_click` Bench (desktop bottom-right or mobile bottom), click `Emergency Kill-Switch (3 Regions)` (or press `Shift+K`).
2. **Verify Scope:** Interlock dialog/sheet opens showing explicit blast radius: `Regions: US-East, EU-West, AP-Northeast`, `Immediate impact: 18,400 active users -> 0%`, and `Action: Auto-creates Incident Log entry`.
3. **Confirm:** Enter/confirm incident note (e.g., `"Checkout 5xx spike +4.8%"`) and click `Kill Flag Across 3 Regions`.
4. **Receipt:** Prod rollout drops to `0%` across all 3 regions, Fleet `Exposed Users` decrements by `18,400`, a persistent `KILLED · Incident #INC-2026-1130` banner appears in the Bench, and the incident entry is written to the Timeline.

### Flow C: Permanently Archive & Delete a Flag
1. **Open Gate:** Select a deprecated flag (e.g., `billing.legacy_vat`), click `Archive & Delete…` in the Lifecycle section.
2. **Traffic Precondition:** Gate displays live check: if `Prod traffic == 0% (0 users)`, check passes green; if `>0%`, confirm stays locked unless engineer checks `Override active Prod traffic (disables evaluation for N users)`.
3. **Reason & Irreversible Confirm:** Enter mandatory archive reason (e.g., `"Replaced by billing.tax_v2"`) and type exact flag key `billing.legacy_vat`.
4. **Execute:** Click `Permanently Archive & Delete` -> flag is permanently removed from evaluation and from the ledger; desktop selects the next flag (mobile returns to View 1) with a non-blocking ledger receipt `Permanently archived billing.legacy_vat`.

---

## 7. Model Parity Metadata
- **Model:** Gemini 4 Neon (identical underlying model across all 5 runs, native routing with zero model overrides)
