# Blinded Head-to-Head HCI & Product Design Review: Clearline Triage Desk

**Scope & Artifacts Reviewed:** Clearline product specification (10 functional requirements, 12-patient / 5-room / 4-clinician seed dataset), recorded headless browser walkthrough traces and DOM metrics (`1440x900` desktop and `390x844` mobile), and all 8 rendered screenshots (`Prototype X` and `Prototype Y` across desktop initial state, key rooming/note/turnover flow, batch delay SMS modal, and mobile viewport).

---

## 1. Scoring Table

| Dimension | Prototype X | Prototype Y | 1-Sentence Justification |
| :--- | :---: | :---: | :--- |
| **Interaction Leverage** | **6 / 10** | **9 / 10** | **X:** Saves one click by auto-advancing status on room selection, but its right-hand room/clinician rail is read-only and status filtering sits behind a dropdown. **Y:** Turns the 3-pane workspace into a directly manipulable control surface via 1-click `Use Room`, clickable clinician cards, occupied-room `View PT-xxxx` jumps, and 1-click status filter tabs. |
| **Structural Economy** | **6 / 10** | **8 / 10** | **X:** Keeps queue filter chrome compact at two rows, but uses three separate modals (SMS, Cancel Visit, Activity Log) and duplicates Undo across a header button and an occluding floating toast. **Y:** Confines modal interruption to the single multi-scope SMS broadcast while keeping Cancel Visit inline and the shift/SMS log in the right rail, though its 3-row filter stack and mobile chrome consume more vertical height. |
| **Cognitive Load & Scannability** | **8 / 10** | **7 / 10** | **X:** Priority-sorts the queue so all three Urgent waiting patients sit immediately at the top on desktop and mobile, though its loud solid-blue `Delay SMS` CTA and clipped mobile KPI bar hurt hierarchy. **Y:** Pairs a crisp single-row desktop header with cross-pane room/clinician highlighting and inline allergy/insurance cues, but leaves the default `All` queue in raw ID order—burying Urgent patient `PT-1050` at position 10 below In Room and Checkout patients. |
| **Error Safety & Commit Boundaries** | **6 / 10** | **9 / 10** | **X:** Guards SMS and cancellation with explicit scope warnings and supports Undo, but auto-mutates visit status to `In Room` on a raw dropdown change (before clinician pairing) and places `Cancel Visit` right next to `Move to In Room`. **Y:** Enforces atomic room + clinician commit, previews room-release consequences before checkout, isolates `Cancel Visit` in an inline guarded disclosure that keeps vitals visible, and uses a non-occluding undo receipt banner. |
| **Aesthetic & UX Craft** | **5 / 10** | **8 / 10** | **X:** Renders cleanly on desktop, but ships a broken `390x844` mobile header where wrapped action buttons collide with and cover the `Clearline` wordmark, a horizontally clipped mobile KPI strip, and a floating toast that covers clinician data. **Y:** Delivers cohesive clinical legibility, zero-overlap mobile layout with all five KPIs visible, and crisp keyboard focus styling, marred mainly by truncated text in right-rail room cards and awkward badge wrapping on mobile. |
| **Total** | **31 / 50** | **41 / 50** | **Prototype Y leads by 10 points** on interaction leverage, commit safety, structural economy, and mobile craft, while **Prototype X wins on default queue triage sorting**. |

---

## 2. Evidence-Based Strengths & Weaknesses

### Prototype X

#### Strengths (Including Where Prototype X Beats Prototype Y)
- **Superior default triage sorting (beats Prototype Y):** In `Prototype X desktop (1440x900)` and `Prototype X mobile (390x844)`, the queue is sorted by clinical urgency and waiting status (`Elena Rostova`, `Mei-Ling Zhou`, and `Samuel Osei` occupy rows 1–3, followed by Standard Waiting, Follow-up Waiting, and then `In Room` patients). Under real triage pressure, a nurse sees every unroomed Urgent patient instantly without touching a filter.
- **Cleaner queue row density and compact filter bar:** Queue rows stay scannable at two lines with aligned wait-time/status/acuity chips on the right, and the filter area uses only two rows (search + status/acuity/delayed controls), leaving generous vertical room for 9.5 visible rows on `1440x900`.
- **Selected-patient context on mobile tabs (beats Prototype Y):** In `Prototype X mobile (390x844)`, the middle tab reads `Patient PT-1041`, giving immediate confirmation of which chart is loaded before switching tabs (Prototype Y only reads `Patient`).
- **Clear, readable vitals and SMS recipient table:** The three equal-width vitals tiles (`Blood Pressure`, `Temperature`, `SpO2`) and the bordered recipient table in `Prototype X SMS modal` are crisp and easy to verify at a glance.

#### Weaknesses & Defects
- **Severe mobile header collision (`390x844`):** In `Prototype X mobile (390x844)`, the `Delay SMS (5)`, `Undo`, `Activity Log (1)`, and `Reset` buttons wrap into two rows and physically overlap the `Clearline` logo text, making the top bar look broken on phone viewports.
- **Hidden mobile KPIs behind horizontal scroll:** On `Prototype X mobile (390x844)`, the KPI strip truncates `Delayed (>20m)` and hides `Rooms Available` off-screen behind an internal horizontal scrollbar—obscuring critical capacity metrics on mobile.
- **Premature auto-commit hazard on rooming:** Per the walkthrough trace, choosing `Room 102` in the dropdown immediately advances `PT-1041` to `In Room` before a clinician is selected. Saving one click is not worth splitting an atomic clinical handoff (`room + clinician`) and risking an unintended status transition from an accidental dropdown selection.
- **Unsafe button adjacency:** In `Prototype X desktop (1440x900)`, `Cancel Visit` sits immediately beside the primary blue `Move to In Room` button. Even with a confirmation modal, placing an irreversible destructive action adjacent to the highest-frequency routine CTA invites misclicks.
- **Occluding floating toast & unnecessary modal sprawl:** In `Prototype X key flow` and `Prototype X SMS modal`, the dark floating bottom-right toast (`Room 104 marked Available [Undo]` / `Reverted: Acuity change for PT-1043`) physically covers the `PA David Okafor` clinician card. Meanwhile, verifying an SMS dispatch requires opening a separate `Activity Log` modal (3 modals total), and the `Delay SMS` header button uses loud primary-blue styling that competes with clinical actions.
- **Read-only floor rail:** Staff cannot click an available room or clinician in the right rail to assign them, nor click an occupied room to jump to that patient's chart.

---

### Prototype Y

#### Strengths
- **High-leverage bidirectional floor rail:** In `Prototype Y desktop (1440x900)` and `Prototype Y key flow`, Exam Rooms and Clinicians act as live controls—`Use Room` pre-fills an available room, `View PT-1042` / `View PT-1044` jumps directly to an occupied patient's chart, and clicking a clinician pre-fills the pairing. When a roomed patient is selected (`Prototype Y key flow`), both their assigned room (`Room 102`) and clinician (`NP Priya Patel`) highlight in matching teal across panes, reinforcing spatial awareness.
- **Disciplined commit boundaries and error safety:** Rooming requires an explicit `Room Patient -> In Room` commit once both room and clinician are paired; moving to checkout displays explicit room-release preview copy (`Releases Room 102 as Needs Cleaning and moves Elena Rostova to Ready for Checkout.`); routine actions produce an in-place timestamped receipt banner (`Room 104 marked Available at 08:05. [Undo] [Dismiss]`) that never covers content; and `Cancel Visit & Release Slot...` is isolated at the bottom of the workbench and opens an inline guarded disclosure that keeps patient vitals visible during confirmation.
- **Strict modal discipline (1 modal total):** Only the multi-scope external `Batch Delay Advisory SMS` action uses a modal (`Prototype Y SMS modal`), where each named recipient also displays their acuity (`Urgent`/`Standard`) alongside wait time and the warning repeats the exact recipient count (`4 waiting patients`). The `SMS & Shift Log` stays inline in the right rail (0 extra clicks).
- **Automatic rooming audit note & clinical queue cues:** Rooming automatically appends a timestamped note (`08:05 Roomed in Room 102 with NP Priya Patel.`), and queue rows surface critical safety/admin flags (`Allergy: Penicillin`, `Ins. Pending`) directly in the list.
- **Clean, zero-overlap mobile layout (`390x844`):** In `Prototype Y mobile (390x844)`, the header, action bar, and all five KPI pills stack cleanly with zero collisions and zero horizontal clipping.

#### Weaknesses & Defects
- **Critical triage sorting flaw in default `All` view:** In `Prototype Y desktop (1440x900)` and `Prototype Y mobile (390x844)`, the queue renders in raw seed-ID order (`PT-1041` through `PT-1052`), interleaving `In Room` and `Ready for Checkout` patients with waiting patients. As a result, Urgent unroomed patient `Samuel Osei (PT-1050, Deep thumb laceration)` is buried at row 10—barely visible at the bottom of the 900px desktop viewport and completely off-screen on mobile.
- **Right-rail text truncation and below-the-fold log:** In `Prototype Y desktop (1440x900)` and `Prototype Y key flow`, available room subtext truncates awkwardly (`Unoccupied · Ready...` / `Unoccupied · Read...`) and occupied room clinician names clip (`Dr. Hannah...`, `NP Priya P...`). Additionally, `SMS & Shift Log` sits at the very bottom edge of the 900px desktop pane (and disappears below the fold once the undo receipt banner appears), reducing its "always visible" benefit without scrolling.
- **Vertical chrome bloat on mobile (`390x844`):** Between the header, action row, 2-row KPI grid, tab bar, queue title, search/delayed row, 5 status tabs, and acuity dropdown, roughly 55–60% of the mobile viewport is consumed by chrome before the first patient card appears, leaving only ~4.5 rows visible. Long names also force awkward pill wrapping (`Amina Al-Mansoor`'s `Delayed` badge drops onto its own line).
- **Receipt banner pushes center-pane footer below the fold:** In `Prototype Y key flow`, the top undo receipt banner shifts the center column down enough to partially clip `Cancel Visit & Release Slot...` at the bottom edge of `1440x900`.

---

## 3. Ship Decision

**Decision: Ship `Prototype Y` to a real outpatient triage desk.**

### Rationale
An outpatient triage desk is a high-interruption, safety-critical operational surface where nurses constantly alternate between scanning floor capacity, rooming patients, correcting slips, and broadcasting delay updates. `Prototype Y` gets the hard architectural and safety decisions right: atomic room-and-clinician commits, bidirectional floor manipulation with cross-pane highlighting, an inline guarded cancellation flow that preserves clinical context, non-occluding undo receipts, a single well-scoped modal for external SMS broadcasts, and a structurally sound mobile layout.

`Prototype X` is a competent desktop prototype with one genuinely better operational choice (priority-first queue sorting), but its mobile header collision, hidden mobile KPIs, premature auto-commit on room selection, adjacent `Cancel Visit` button, occluding undo toast, and read-only floor rail make it materially riskier and slower to operate in production. Fixing `Prototype Y`'s queue sort order is a small, localized change; fixing `Prototype X`'s interaction architecture and mobile layout is a much larger rework.

### Top 3 Concrete Improvements Before Launch (for Prototype Y)
1. **Priority-sort the default queue by clinical urgency and wait time:** Sort `All` (and `Waiting`) queues by status (`Waiting` → `In Room` → `Ready for Checkout` → `Cancelled`), then by acuity (`Urgent` → `Standard` → `Follow-up`), then by longest wait time descending, so unroomed Urgent patients like `PT-1050` are always immediately visible above the fold on both desktop and mobile.
2. **Fix right-rail truncation and surface the SMS & Shift Log cleanly:** Remove the redundant `Unoccupied · Ready...` subline on available rooms (the `Available` pill already communicates this), format occupied room metadata on two clean lines so clinician names never truncate, and tighten right-rail vertical spacing (or make Clinicians/Log compact collapsible sections) so recent SMS dispatches are genuinely visible above the fold at `1440x900`.
3. **Compress mobile chrome and add patient-ID context to the mobile tab:** On `390x844`, collapse the secondary filter controls behind a compact `Filters` toggle (keeping Search + `Waiting`/`Delayed` 1-tap accessible) so at least 6–7 patients fit above the fold, prevent `Delayed` pill orphan-wrapping on long names, and display the selected patient ID on the `Patient` tab (`Patient PT-1041`).
