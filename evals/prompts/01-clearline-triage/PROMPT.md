# Product Specification: Clearline — Outpatient Clinic Same-Day Triage & Schedule Desk

Build a self-contained, runnable web application for **Clearline**, an outpatient clinic's same-day patient triage and schedule management desk used by triage nurses and charge coordinators on both desktop workstations (`1440x900`) and mobile tablets/phones (`390x844`).

## Functional Requirements (10 Features)

1. **Incoming Patient Queue & Filtering**
   Display today's same-day patient queue showing patient name, ID, wait time (minutes), symptom acuity (`Urgent`, `Standard`, `Follow-up`), assigned clinician/room (if any), and visit status (`Waiting`, `In Room`, `Ready for Checkout`, `Cancelled`). Support filtering by status, acuity, and live text search by patient name or ID.

2. **Patient Clinical Snapshot**
   Allow staff to inspect a patient's clinical details: age, chief complaint, allergies/safety alerts, latest vitals (BP, Temp, SpO2), insurance verification status (`Verified` / `Pending`), and existing visit notes.

3. **Acuity Triage Tagging**
   Allow staff to change a patient's acuity level (`Urgent`, `Standard`, `Follow-up`) and record when the change occurred.

4. **Exam Room & Clinician Assignment**
   Allow staff to assign or reassign a patient to an exam room and clinician. Display each room's current occupancy status (`Available`, `Occupied`, `Needs Cleaning`) and each clinician's active patient count and remaining same-day slots.

5. **Clinical Triage Note Logging**
   Allow staff to add a timestamped short intake or triage note to a patient's record and view the patient's note history.

6. **Exam Room Status Management**
   Allow staff to toggle an exam room between `Needs Cleaning` and `Available` (when unoccupied) so turnover is tracked accurately.

7. **Visit Status Progression & Error Recovery**
   Allow staff to advance a patient's visit status (`Waiting` -> `In Room` -> `Ready for Checkout`) and undo or revert an accidental status transition or room assignment.

8. **Live Operational Metrics & Delay Tracking**
   Display live clinic status metrics computed from current state: total waiting, urgent unroomed count, average wait time (minutes), available rooms, and count of delayed waiting patients (wait time > 20 minutes). Make delayed patients easy to identify.

9. **Batch Delay SMS Notification (Multi-Scope External Action)**
   Allow staff to send a delay-advisory SMS message to all currently `Waiting` patients whose wait time exceeds a selected threshold (default `> 20 min`, adjustable e.g. `> 15 min` or `> 30 min`). Once dispatched, external SMS messages cannot be unsent; record the dispatch in an SMS/activity log.

10. **Cancel Visit & Release Slot (Irreversible Action)**
    Allow staff to permanently cancel a patient's visit with a selected reason (`Patient Left`, `Rescheduled`, `Duplicate Entry`, `Referred to ER`). Cancelling releases any assigned exam room (marking it `Available` or `Needs Cleaning` as appropriate) and moves the patient permanently to `Cancelled`.

## Deterministic Seed Data

Initialize the app with the following exact synthetic dataset (no backend required; persist changes in memory with optional `localStorage` reset button):

### Clinicians (4)
- **Dr. Hannah Lin** (Internal Medicine) — Max same-day slots: 6
- **Dr. Marcus Vance** (Family Medicine) — Max same-day slots: 6
- **NP Priya Patel** (Urgent Triage) — Max same-day slots: 5
- **PA David Okafor** (Orthopedic / Minor Procedures) — Max same-day slots: 5

### Exam Rooms (5)
- **Room 101** — Occupied by `PT-1042` (Dr. Hannah Lin)
- **Room 102** — Available
- **Room 103** — Occupied by `PT-1044` (NP Priya Patel)
- **Room 104** — Needs Cleaning
- **Room 105** — Available

### Patients (12)
1. `PT-1041` | **Elena Rostova** (54F) | Wait: `34m` | Acuity: `Urgent` | Status: `Waiting` | Assigned: Unassigned | Complaint: Chest tightness on exertion | Allergies: `Penicillin` | Vitals: `148/92, 37.1°C, 96%` | Insurance: `Verified` | Notes: `["Walk-in at 08:16; ECG requested at intake."]`
2. `PT-1042` | **Devon Brooks** (31M) | Wait: `12m` | Acuity: `Standard` | Status: `In Room` | Assigned: `Room 101` / `Dr. Hannah Lin` | Complaint: Persistent cough 10 days | Allergies: `None` | Vitals: `122/78, 37.8°C, 98%` | Insurance: `Verified` | Notes: `["Roomed at 08:38."]`
3. `PT-1043` | **Mei-Ling Zhou** (68F) | Wait: `28m` | Acuity: `Urgent` | Status: `Waiting` | Assigned: Unassigned | Complaint: Acute dizziness & mild nausea | Allergies: `Sulfa drugs` | Vitals: `156/88, 36.8°C, 97%` | Insurance: `Verified` | Notes: `["Seated in wheelchair near front desk."]`
4. `PT-1044` | **Carlos Mendez** (42M) | Wait: `8m` | Acuity: `Standard` | Status: `In Room` | Assigned: `Room 103` / `NP Priya Patel` | Complaint: Ankle sprain during morning run | Allergies: `Latex` | Vitals: `126/80, 36.7°C, 99%` | Insurance: `Verified` | Notes: `["Ice pack applied; X-ray order pending."]`
5. `PT-1045` | **Amina Al-Mansoor** (26F) | Wait: `25m` | Acuity: `Standard` | Status: `Waiting` | Assigned: Unassigned | Complaint: Earache and low-grade fever | Allergies: `None` | Vitals: `116/74, 38.0°C, 99%` | Insurance: `Pending` | Notes: `["Insurance card photo uploaded; awaiting verification."]`
6. `PT-1046` | **Thomas Wright** (61M) | Wait: `41m` | Acuity: `Standard` | Status: `Waiting` | Assigned: Unassigned | Complaint: Blood pressure medication refill & review | Allergies: `Aspirin` | Vitals: `142/86, 36.6°C, 98%` | Insurance: `Verified` | Notes: `["Brought home BP log for past 14 days."]`
7. `PT-1047` | **Sofia Lindqvist** (19F) | Wait: `16m` | Acuity: `Follow-up` | Status: `Waiting` | Assigned: Unassigned | Complaint: Suture check (left forearm) | Allergies: `None` | Vitals: `112/70, 36.5°C, 99%` | Insurance: `Verified` | Notes: `["7-day post-laceration check."]`
8. `PT-1048` | **Kenji Takahashi** (47M) | Wait: `5m` | Acuity: `Follow-up` | Status: `Ready for Checkout` | Assigned: Unassigned / `Dr. Marcus Vance` | Complaint: Lab results follow-up (lipid panel) | Allergies: `None` | Vitals: `124/79, 36.7°C, 98%` | Insurance: `Verified` | Notes: `["Discharge summary printed; follow-up in 6 months."]`
9. `PT-1049` | **Nadia Kowalski** (36F) | Wait: `22m` | Acuity: `Standard` | Status: `Waiting` | Assigned: Unassigned | Complaint: Migraine with photophobia | Allergies: `Codeine` | Vitals: `118/76, 36.9°C, 99%` | Insurance: `Verified` | Notes: `["Prefers dimmed lighting while waiting."]`
10. `PT-1050` | **Samuel Osei** (50M) | Wait: `14m` | Acuity: `Urgent` | Status: `Waiting` | Assigned: Unassigned | Complaint: Deep thumb laceration (bleeding controlled) | Allergies: `None` | Vitals: `134/84, 36.8°C, 98%` | Insurance: `Verified` | Notes: `["Pressure dressing intact; tetanus status unknown."]`
11. `PT-1051` | **Claire Beaumont** (73F) | Wait: `9m` | Acuity: `Follow-up` | Status: `Waiting` | Assigned: Unassigned | Complaint: Post-op knee mobility review | Allergies: `Iodine` | Vitals: `130/78, 36.6°C, 97%` | Insurance: `Verified` | Notes: `["Accompanied by daughter."]`
12. `PT-1052` | **Lucas Ferreira** (29M) | Wait: `0m` | Acuity: `Standard` | Status: `Cancelled` | Assigned: Unassigned | Complaint: Seasonal allergy consultation | Allergies: `None` | Vitals: `120/76, 36.7°C, 99%` | Insurance: `Verified` | Notes: `["Cancelled at 08:05 — Rescheduled to next Tuesday."]`

## Technical Constraints
- Deliver a self-contained static web application (`index.html`, plus optional local `styles.css` and `app.js` in the same directory) that opens cleanly via a local static HTTP server (`http://127.0.0.1:<port>/index.html`) with **zero external CDN dependencies**, **zero build step**, and **zero console or runtime errors**.
- Must be fully interactive, keyboard-navigable (logical Tab order, visible focus rings, Enter/Escape support), and usable at both desktop (`1440x900`) and mobile (`390x844`) viewports without horizontal overflow.
- All 10 features must work end-to-end with real DOM state updates (no stubs, no fake non-functional buttons).
