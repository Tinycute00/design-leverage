# Beacon — UI Architecture & Interaction Specification

**Model Metadata:** Gemini 4 Neon (identical underlying model across all 5 runs, native routing with zero model overrides)

## 1. Information Architecture & View Count

**View Count:** **2 primary views** + **2 high-impact confirmation overlays** (rendered as centered modals on `1440x900` and full-width bottom sheets on `390x844`).

1. **Fleet Inventory View (`/`)**: Top-level operational health summary (FR8), search/filter bar, and 15-flag inventory list/table (FR1). On desktop, forms the left master pane (`56%` width); on mobile, occupies the full viewport.
2. **Flag Inspector View (`/flags/:key`)**: Right detail pane (`44%` width) on desktop; dedicated pushed screen with back navigation on mobile. Contains 2 tabs:
   - **Rollout & Rules**: Flag metadata, linked experiment, error-rate delta, targeting rules (FR2), rollout % control with live user preview (FR3), cohort overrides (FR4), change annotation note + commit (FR5), quick rollback (FR7), audit timeline (FR5/FR9), and Emergency/Danger actions (FR9/FR10).
   - **Staging vs. Prod Parity**: Field-by-field diff of Staging vs. Production rollout %, targeting rules, and config version with drift markers (FR6).
3. **Multi-Region Emergency Kill-Switch Overlay**: Scoped high-impact confirmation disabling a flag across `US-East`, `EU-West`, and `AP-Northeast` simultaneously and logging an incident (FR9).
4. **Permanent Archive & Delete Overlay**: Irreversible confirmation enforcing zero active Production traffic (or explicit override), required reason, and flag-key match (FR10).

**Hierarchy & Primary Action:** One primary action per active task — **Apply Change** in the Flag Inspector when edits are staged (disabled when clean). Destructive/emergency actions (`Emergency Kill-Switch`, `Archive & Delete`) are isolated at the bottom of the inspector and never bound to `Enter`.

---

## 2. Desktop Layout (`1440x900`) — ASCII Wireframe

```text
+------------------------------------------------------------------------------------------------------+
| BEACON  [Env: All v] [Health: All v] [Team: All v]  [Search flag key...          ]  Sync: 12s ago    | 56px
+------------------------------------------------------------------------------------------------------+
| [Active Rollouts: 6]  [Elevated Errors: 2]  [Exposed Users: 142,800]  [Pending Drift: 4]             | 64px
+-------------------------------------------------------+----------------------------------------------+
| FLAG INVENTORY (15 flags)                             | checkout_v3_express  [Degraded]  [Prod]      |
| Key                 Team   Env   %    Health    Mod   | Exp: EXP-409  | Err delta: +2.4% (15m)       |
|-------------------------------------------------------| [Rollout & Rules]  [Staging vs Prod Parity]  |
| > checkout_v3_expr  Core   Prod  50%  Degraded  2m    |----------------------------------------------|
|   ai_search_rank    Search Prod  25%  Elev.Err  9m    | ROLLOUT % (Prod)  [5][25][50][100] [ 50 ]%   |
|   billing_prorate   Pay    Prod  10%  Healthy   1h    | [===========o---------] Est: 68,400 users    |
|   sso_oidc_v2       Auth   Stag 100%  Healthy   3h    | COHORT OVERRIDES                             |
|   ... (11 more rows, virtual/scrollable list)         | [x] staff            [x] beta-enterprise     |
|                                                       | CHANGE NOTE (req. for rollout/cohort change) |
|                                                       | [ Reason for change...                     ] |
|                                                       | [ Apply Change ]   [ Undo Last: 50% -> 25% ] |
|                                                       |----------------------------------------------|
|                                                       | TARGETING RULES & SEGMENTS                   |
|                                                       | - Segment: pro_tier_us (country IN [US,CA])  |
|                                                       | - Rule: app_version >= 4.12.0                |
|                                                       | TIMELINE                                     |
|                                                       | 14:22 @kim  25%->50% "Ramp after staging OK" |
|                                                       |----------------------------------------------|
|                                                       | DANGER ZONE                                  |
|                                                       | [ Emergency Kill-Switch ] [ Archive/Delete ] |
+-------------------------------------------------------+----------------------------------------------+
                         800px                                                640px
```

**Parity Tab (replaces right pane body when selected):**

```text
| [Rollout & Rules]  [*Staging vs Prod Parity*]   Drift: 2 differences detected                        |
| Field         | Staging (v14)                  | Production (v12)              | Status              |
|---------------|--------------------------------|-------------------------------|---------------------|
| Rollout %     | 100%                           | 50%                           | DRIFT               |
| Rules         | app_version >= 4.12.0          | app_version >= 4.10.0         | DRIFT               |
| Cohorts       | staff, beta-enterprise         | staff, beta-enterprise        | MATCH               |
```

---

## 3. Mobile Layout (`390x844`) — ASCII Wireframe

```text
VIEW 1: FLEET INVENTORY (390x844)                 VIEW 2: FLAG INSPECTOR (390x844)
+-------------------------------------+           +-------------------------------------+
| BEACON                  [Filters 2] | 52px      | <- Flags  checkout_v3_express       | 52px
+-------------------------------------+           | [Degraded] Prod | Err: +2.4%        |
| [Rollouts: 6]  [Elev. Errors: 2]    | 76px      | [Rollout & Rules] [Parity (Drift)]  | 44px
| [Users: 142.8k][Drift: 4]           |           +-------------------------------------+
+-------------------------------------+           | ROLLOUT %       [5][25][50][100]    |
| [ Search flag key...              ] | 48px      | [========o-------] [50]%            |
+-------------------------------------+           | Est. exposed: 68,400 active users   |
| checkout_v3_express      Prod  50%  |           | COHORTS                             |
| Core | Degraded | 2m ago         >  |           | staff [ON]    beta-enterprise [ON]  |
|-------------------------------------|           | CHANGE NOTE                         |
| ai_search_rank           Prod  25%  |           | [ Add release note...             ] |
| Search | Elev. Err | 9m ago      >  |           | [ Undo Last Step: 50% -> 25% ]      |
|-------------------------------------|           | TARGETING RULES (2)                 |
| billing_prorate          Prod  10%  |           | - pro_tier_us: country IN [US,CA]   |
| Pay | Healthy | 1h ago           >  |           | TIMELINE (latest 5)                 |
| ... (12 more compact cards)         |           | 14:22 @kim 25%->50% "Ramp..."       |
|                                     |           | DANGER ZONE                         |
|                                     |           | [ Emergency Kill-Switch ]           |
|                                     |           | [ Archive & Delete Flag ]           |
+-------------------------------------+           +-------------------------------------+
                                                  | [ Apply Change (50% -> 25%)       ] | 60px sticky
                                                  +-------------------------------------+
```

- All mobile touch targets are `>= 44x44px` with `8px` spacing; desktop pointer targets `>= 24x24px`.
- Mobile filters (`Env`, `Health`, `Team`) open in a dismissible bottom sheet (`[Filters N]` badge shows active count).

---

## 4. Interactive Controls Inventory

| FR | Control | Surface | Behavior & Constraints |
|---|---|---|---|
| FR1 | Search Input + `Env`, `Health`, `Team` Filters | Top bar (D) / Search + Filter sheet (M) | Filters 15 flags client-side instantaneously; shows `N of 15` count + `Reset filters` on zero matches. |
| FR1 | Flag Row / Card | Inventory pane (D) / View 1 (M) | Displays key, team, env, rollout %, health badge, modified time. Click selects (D) or pushes View 2 (M). |
| FR2 | Flag Header, Error Delta, Rules List | Inspector top + Rules section | Read-only description, segments, `experimentId`, 15m error-rate delta, rule predicates. |
| FR3 | Rollout Presets (`5/25/50/100`), Slider, Numeric Input | Inspector Rollout section | Synced `0–100` integer input; updates estimated affected active users preview immediately before saving. |
| FR4 | Cohort Override Switches (`staff`, `beta-enterprise`) | Inspector Cohorts section | Toggles staged cohort state; dirty badge marks unsaved change until `Apply Change`. |
| FR5 | Release Note Input + `Apply Change` Button | Inspector / Sticky bottom bar (M) | Attaches note to rollout/cohort commit; appends timestamped entry to Timeline. Fixed box dimensions across loading/idle states. |
| FR6 | `Staging vs Prod Parity` Tab | Inspector tab bar | Compares Staging vs. Production rollout %, rules, and config version; highlights `DRIFT` rows. |
| FR7 | `Undo Last Step` Button | Inspector beside Apply | Enabled when a prior rollout/cohort revision exists; shows exact revert preview (e.g., `50% -> 25%`) and reverts in one click + undo toast. |
| FR8 | Fleet Health Summary Strip (4 counters) | Top strip (D/M) | Active Rollouts, Elevated Errors, Exposed Users, Pending Drift. First, second, and fourth act as quick-filter toggles. |
| FR9 | `Emergency Kill-Switch` Button + Confirm Modal/Sheet | Danger Zone -> Overlay | Lists `US-East`, `EU-West`, `AP-Northeast`, total impacted users, requires incident reason, sets rollout to `0%` + disables overrides across all regions, logs incident. |
| FR10 | `Archive & Delete Flag` Button + Confirm Modal/Sheet | Danger Zone -> Overlay | Checks `Prod rollout == 0%` (if `>0%`, requires explicit override checkbox), requires archive reason + exact flag key input, permanently removes flag. |

---

## 5. State Model & Transitions

| State | Trigger / Condition | Visible UI | Allowed Actions | Must Not Show |
|---|---|---|---|---|
| `loading_fleet` | Initial fetch or manual refresh | Skeleton rows (15-row height) + summary placeholders | None (cancelable on nav) | Empty-state "No flags" message |
| `fleet_ready` | 15 flags loaded | Summary counts + table/cards + selected flag (D) | Search, filter, select flag, quick-filter | Stale error banners |
| `filter_empty` | Active filters match 0 flags | "No flags match filters" + `Reset filters` button | Reset filters, edit query | Blank white region |
| `inspector_clean` | Selected flag matches server state | Current %/cohorts, `Apply Change` disabled | Adjust %, toggle cohort, switch tab, undo, danger actions | Unsaved-changes warning |
| `inspector_dirty` | Staged % or cohort differs from server | Live estimated user delta, `Apply Change` enabled | Edit note, `Apply Change`, discard edits | Unconfirmed silent auto-save |
| `applying_change` | User clicked `Apply Change` or `Undo Last Step` | Button shows inline spinner (same width/height); inputs locked | Wait for response (bounded timeout) | Double-submit or layout shift |
| `kill_switch_confirm` | User clicked `Emergency Kill-Switch` | Overlay with 3 regions (`US-East`, `EU-West`, `AP-Northeast`), user blast radius, incident reason input | Enter reason + click `Kill Across All Regions`, or `Cancel`/`Esc` | Enter-key auto-confirmation |
| `archive_confirm` | User clicked `Archive & Delete Flag` | Overlay with traffic check (`0%` pass or override checkbox), reason input, flag-key match input | Satisfy gates + click `Archive & Delete Permanently`, or `Cancel`/`Esc` | Enabled delete button before gates pass |
| `error_or_offline` | API failure or network drop | Inline error banner beside affected region with cause + `Retry` | `Retry` (preserves staged edits) | Fake "Healthy" or "0 users" state |

---

## 6. Step-by-Step User Flows

### Flow (a): Inspect Degraded Flag, Adjust Rollout %, Add Note, and Revert
1. **Locate flag**: On Fleet Inventory, click the `[Elevated Errors: 2]` summary tile (or select `Health: Degraded` filter) to narrow the 15 flags.
2. **Inspect**: Click `checkout_v3_express` (desktop selects right pane; mobile pushes View 2). Review description, `EXP-409`, `+2.4%` error-rate delta, and targeting rules. Optionally tap `Staging vs Prod Parity` tab to verify config drift.
3. **Adjust rollout %**: Click preset `25%` (or drag slider / type `25`). Estimated exposed users updates immediately from `68,400` to `34,200`. Optionally toggle `beta-enterprise` cohort off.
4. **Annotate & apply**: Enter `"Throttle to 25% while investigating checkout 5xx spike"` in the Change Note field, then click `Apply Change`. Spinner resolves in-place; rollout updates to `25%`, timeline prepends the entry, and `Undo Last Step (25% -> 50%)` updates.
5. **Revert**: If error rate remains elevated or needs immediate reversal of the last step, click `Undo Last Step`. System restores the previous revision (`50%` or prior cohort state), updates live user exposure, and records an automatic `Rollback` entry in the timeline.

### Flow (b): Trigger Multi-Region Emergency Kill-Switch
1. **Initiate**: Inside the target flag's Inspector, scroll to `Danger Zone` and click `Emergency Kill-Switch`.
2. **Review blast radius**: Confirmation modal (desktop) or bottom sheet (mobile) opens, displaying scope (`US-East`, `EU-West`, `AP-Northeast`), current rollout (`50%`), and total immediately impacted users (`68,400`).
3. **Authorize & execute**: Type an incident summary (e.g., `"INC-882: Payment timeout spike across prod"`). `Kill Across All Regions` becomes enabled. Click it explicitly (never triggered by `Enter`).
4. **Post-state**: Flag rollout drops to `0%`, all cohort overrides disable, status badge switches to `Killed (All Regions)`, an incident log entry is appended to the Timeline, and the Fleet Health Summary counts decrement immediately.

### Flow (c): Permanently Archive & Delete a Deprecated Flag
1. **Initiate**: Open the deprecated flag's Inspector and click `Archive & Delete Flag` in `Danger Zone`.
2. **Verify traffic gate**:
   - If Production rollout is `0%` and active exposed users is `0`, the traffic check shows `PASS (0 active prod users)`.
   - If Production rollout `> 0%`, the gate shows `WARNING: Active prod traffic detected` and requires checking `Override: force archive despite active traffic`.
3. **Provide reason & confirm**: Enter a non-empty archive reason (e.g., `"Merged permanently in release v4.15"`), then type the exact flag key into the confirmation input.
4. **Execute & post-state**: Click `Archive & Delete Permanently`. On success, the overlay closes, the flag is removed from the 15-flag active inventory (count updates to `14`), desktop selects the next visible flag (mobile pops back to View 1), and a confirmation toast displays the archived flag key.
