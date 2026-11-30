(() => {
  "use strict";

  const STORAGE_KEY = "clearline_triage_state_v1";
  const CANCEL_REASONS = [
    "Patient Left",
    "Rescheduled",
    "Duplicate Entry",
    "Referred to ER",
  ];
  const ACUITY_LEVELS = ["Urgent", "Standard", "Follow-up"];

  function createSeedState() {
    return {
      clinicians: [
        { id: "CL-1", name: "Dr. Hannah Lin", specialty: "Internal Medicine", maxSlots: 6 },
        { id: "CL-2", name: "Dr. Marcus Vance", specialty: "Family Medicine", maxSlots: 6 },
        { id: "CL-3", name: "NP Priya Patel", specialty: "Urgent Triage", maxSlots: 5 },
        { id: "CL-4", name: "PA David Okafor", specialty: "Orthopedic / Minor Procedures", maxSlots: 5 },
      ],
      rooms: [
        { id: "RM-101", name: "Room 101", status: "Occupied", patientId: "PT-1042" },
        { id: "RM-102", name: "Room 102", status: "Available", patientId: null },
        { id: "RM-103", name: "Room 103", status: "Occupied", patientId: "PT-1044" },
        { id: "RM-104", name: "Room 104", status: "Needs Cleaning", patientId: null },
        { id: "RM-105", name: "Room 105", status: "Available", patientId: null },
      ],
      patients: [
        {
          id: "PT-1041",
          name: "Elena Rostova",
          ageSex: "54F",
          waitMin: 34,
          acuity: "Urgent",
          acuityChangedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Chest tightness on exertion",
          allergies: "Penicillin",
          vitals: { bp: "148/92", temp: "37.1°C", spo2: "96%" },
          insurance: "Verified",
          notes: [{ time: "08:16", text: "Walk-in at 08:16; ECG requested at intake." }],
          cancelInfo: null,
        },
        {
          id: "PT-1042",
          name: "Devon Brooks",
          ageSex: "31M",
          waitMin: 12,
          acuity: "Standard",
          acuityChangedAt: null,
          status: "In Room",
          roomId: "RM-101",
          clinicianId: "CL-1",
          complaint: "Persistent cough 10 days",
          allergies: "None",
          vitals: { bp: "122/78", temp: "37.8°C", spo2: "98%" },
          insurance: "Verified",
          notes: [{ time: "08:38", text: "Roomed at 08:38." }],
          cancelInfo: null,
        },
        {
          id: "PT-1043",
          name: "Mei-Ling Zhou",
          ageSex: "68F",
          waitMin: 28,
          acuity: "Urgent",
          acuityChangedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Acute dizziness & mild nausea",
          allergies: "Sulfa drugs",
          vitals: { bp: "156/88", temp: "36.8°C", spo2: "97%" },
          insurance: "Verified",
          notes: [{ time: "08:22", text: "Seated in wheelchair near front desk." }],
          cancelInfo: null,
        },
        {
          id: "PT-1044",
          name: "Carlos Mendez",
          ageSex: "42M",
          waitMin: 8,
          acuity: "Standard",
          acuityChangedAt: null,
          status: "In Room",
          roomId: "RM-103",
          clinicianId: "CL-3",
          complaint: "Ankle sprain during morning run",
          allergies: "Latex",
          vitals: { bp: "126/80", temp: "36.7°C", spo2: "99%" },
          insurance: "Verified",
          notes: [{ time: "08:42", text: "Ice pack applied; X-ray order pending." }],
          cancelInfo: null,
        },
        {
          id: "PT-1045",
          name: "Amina Al-Mansoor",
          ageSex: "26F",
          waitMin: 25,
          acuity: "Standard",
          acuityChangedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Earache and low-grade fever",
          allergies: "None",
          vitals: { bp: "116/74", temp: "38.0°C", spo2: "99%" },
          insurance: "Pending",
          notes: [{ time: "08:25", text: "Insurance card photo uploaded; awaiting verification." }],
          cancelInfo: null,
        },
        {
          id: "PT-1046",
          name: "Thomas Wright",
          ageSex: "61M",
          waitMin: 41,
          acuity: "Standard",
          acuityChangedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Blood pressure medication refill & review",
          allergies: "Aspirin",
          vitals: { bp: "142/86", temp: "36.6°C", spo2: "98%" },
          insurance: "Verified",
          notes: [{ time: "08:09", text: "Brought home BP log for past 14 days." }],
          cancelInfo: null,
        },
        {
          id: "PT-1047",
          name: "Sofia Lindqvist",
          ageSex: "19F",
          waitMin: 16,
          acuity: "Follow-up",
          acuityChangedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Suture check (left forearm)",
          allergies: "None",
          vitals: { bp: "112/70", temp: "36.5°C", spo2: "99%" },
          insurance: "Verified",
          notes: [{ time: "08:34", text: "7-day post-laceration check." }],
          cancelInfo: null,
        },
        {
          id: "PT-1048",
          name: "Kenji Takahashi",
          ageSex: "47M",
          waitMin: 5,
          acuity: "Follow-up",
          acuityChangedAt: null,
          status: "Ready for Checkout",
          roomId: null,
          clinicianId: "CL-2",
          complaint: "Lab results follow-up (lipid panel)",
          allergies: "None",
          vitals: { bp: "124/79", temp: "36.7°C", spo2: "98%" },
          insurance: "Verified",
          notes: [{ time: "08:45", text: "Discharge summary printed; follow-up in 6 months." }],
          cancelInfo: null,
        },
        {
          id: "PT-1049",
          name: "Nadia Kowalski",
          ageSex: "36F",
          waitMin: 22,
          acuity: "Standard",
          acuityChangedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Migraine with photophobia",
          allergies: "Codeine",
          vitals: { bp: "118/76", temp: "36.9°C", spo2: "99%" },
          insurance: "Verified",
          notes: [{ time: "08:28", text: "Prefers dimmed lighting while waiting." }],
          cancelInfo: null,
        },
        {
          id: "PT-1050",
          name: "Samuel Osei",
          ageSex: "50M",
          waitMin: 14,
          acuity: "Urgent",
          acuityChangedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Deep thumb laceration (bleeding controlled)",
          allergies: "None",
          vitals: { bp: "134/84", temp: "36.8°C", spo2: "98%" },
          insurance: "Verified",
          notes: [{ time: "08:36", text: "Pressure dressing intact; tetanus status unknown." }],
          cancelInfo: null,
        },
        {
          id: "PT-1051",
          name: "Claire Beaumont",
          ageSex: "73F",
          waitMin: 9,
          acuity: "Follow-up",
          acuityChangedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Post-op knee mobility review",
          allergies: "Iodine",
          vitals: { bp: "130/78", temp: "36.6°C", spo2: "97%" },
          insurance: "Verified",
          notes: [{ time: "08:41", text: "Accompanied by daughter." }],
          cancelInfo: null,
        },
        {
          id: "PT-1052",
          name: "Lucas Ferreira",
          ageSex: "29M",
          waitMin: 0,
          acuity: "Standard",
          acuityChangedAt: null,
          status: "Cancelled",
          roomId: null,
          clinicianId: null,
          complaint: "Seasonal allergy consultation",
          allergies: "None",
          vitals: { bp: "120/76", temp: "36.7°C", spo2: "99%" },
          insurance: "Verified",
          notes: [{ time: "08:05", text: "Cancelled at 08:05 — Rescheduled to next Tuesday." }],
          cancelInfo: { reason: "Rescheduled", time: "08:05", releasedRoom: null },
        },
      ],
      activityLog: [],
    };
  }

  let state = loadState();
  const ui = {
    selectedPatientId: "PT-1041",
    statusFilter: "All",
    acuityFilter: "All",
    delayedOnly: false,
    searchQuery: "",
    mobilePane: "queue",
    draftRoomId: "",
    draftClinicianId: "",
    draftNote: "",
    cancelOpen: false,
    cancelReason: CANCEL_REASONS[0],
    cancelRoomDisposition: "Needs Cleaning",
    smsModalOpen: false,
    smsThreshold: 20,
    smsMessage:
      "Clearline Clinic update: We apologize for the wait. Our triage team is aware of your visit and will room you as soon as the next exam room opens.",
    smsReturnFocusEl: null,
    receipt: null,
    lastUndoSnapshot: null,
    patientReceipt: null,
  };

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.patients) && Array.isArray(parsed.rooms) && Array.isArray(parsed.clinicians)) {
        return parsed;
      }
    } catch (_) {
    }
    return createSeedState();
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
    }
  }

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function nowStamp() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getPatient(id) {
    return state.patients.find((p) => p.id === id) || null;
  }

  function getRoom(id) {
    return state.rooms.find((r) => r.id === id) || null;
  }

  function getClinician(id) {
    return state.clinicians.find((c) => c.id === id) || null;
  }

  function getClinicianStats(clinicianId) {
    const clinician = getClinician(clinicianId);
    if (!clinician) return { active: 0, remaining: 0, maxSlots: 0 };
    const active = state.patients.filter(
      (p) => p.clinicianId === clinicianId && p.status !== "Cancelled"
    ).length;
    const remaining = Math.max(0, clinician.maxSlots - active);
    return { active, remaining, maxSlots: clinician.maxSlots };
  }

  function computeMetrics() {
    const waiting = state.patients.filter((p) => p.status === "Waiting");
    const urgentUnroomed = waiting.filter((p) => p.acuity === "Urgent");
    const delayed = waiting.filter((p) => p.waitMin > 20);
    const avgWait =
      waiting.length > 0
        ? Math.round(waiting.reduce((sum, p) => sum + p.waitMin, 0) / waiting.length)
        : 0;
    const availableRooms = state.rooms.filter((r) => r.status === "Available").length;
    return {
      totalWaiting: waiting.length,
      urgentUnroomed: urgentUnroomed.length,
      avgWait,
      availableRooms,
      totalRooms: state.rooms.length,
      delayedCount: delayed.length,
    };
  }

  function getDelayedPatients(threshold) {
    return state.patients
      .filter((p) => p.status === "Waiting" && p.waitMin > threshold)
      .sort((a, b) => b.waitMin - a.waitMin);
  }

  function getFilteredPatients() {
    const q = ui.searchQuery.trim().toLowerCase();
    return state.patients.filter((p) => {
      if (ui.statusFilter !== "All" && p.status !== ui.statusFilter) return false;
      if (ui.acuityFilter !== "All" && p.acuity !== ui.acuityFilter) return false;
      if (ui.delayedOnly && !(p.status === "Waiting" && p.waitMin > 20)) return false;
      if (q) {
        const matchName = p.name.toLowerCase().includes(q);
        const matchId = p.id.toLowerCase().includes(q);
        if (!matchName && !matchId) return false;
      }
      return true;
    });
  }

  function syncDraftsToSelectedPatient() {
    const p = getPatient(ui.selectedPatientId);
    if (!p) {
      ui.draftRoomId = "";
      ui.draftClinicianId = "";
      return;
    }
    ui.draftRoomId = p.roomId || "";
    ui.draftClinicianId = p.clinicianId || "";
    ui.cancelOpen = false;
    ui.cancelReason = CANCEL_REASONS[0];
    ui.cancelRoomDisposition = "Needs Cleaning";
  }

  function setReceipt(text, undoSnapshot, patientId) {
    ui.receipt = { text, canUndo: Boolean(undoSnapshot) };
    ui.lastUndoSnapshot = undoSnapshot || null;
    ui.patientReceipt = patientId ? { patientId, text, canUndo: Boolean(undoSnapshot) } : null;
  }

  function performUndo() {
    if (!ui.lastUndoSnapshot) return;
    const snap = ui.lastUndoSnapshot;
    state = deepClone(snap.state);
    ui.selectedPatientId = snap.selectedPatientId || ui.selectedPatientId;
    ui.lastUndoSnapshot = null;
    ui.receipt = { text: `Reverted: ${snap.label} at ${nowStamp()}`, canUndo: false };
    ui.patientReceipt = null;
    syncDraftsToSelectedPatient();
    saveState();
    renderAll();
  }

  function selectPatient(patientId, switchMobileToWorkbench) {
    ui.selectedPatientId = patientId;
    syncDraftsToSelectedPatient();
    if (switchMobileToWorkbench && window.matchMedia("(max-width: 960px)").matches) {
      ui.mobilePane = "workbench";
    }
    renderAll();
  }

  function renderMetrics() {
    const m = computeMetrics();
    const strip = document.getElementById("metrics-strip");
    const smsBtnLabel = document.getElementById("btn-sms-label");
    smsBtnLabel.textContent = `Delay SMS (${m.delayedCount})`;

    const waitingActive = ui.statusFilter === "Waiting" && ui.acuityFilter === "All" && !ui.delayedOnly;
    const urgentActive = ui.statusFilter === "Waiting" && ui.acuityFilter === "Urgent" && !ui.delayedOnly;
    const delayedActive = ui.delayedOnly;

    strip.innerHTML = `
      <button type="button" class="metric-btn ${waitingActive ? "is-active" : ""}" data-metric-action="waiting">
        <span class="metric-label">Waiting</span>
        <span class="metric-value">${m.totalWaiting}</span>
      </button>
      <button type="button" class="metric-btn ${m.urgentUnroomed > 0 ? "is-urgent" : ""} ${urgentActive ? "is-active" : ""}" data-metric-action="urgent">
        <span class="metric-label">Urgent Unroomed</span>
        <span class="metric-value">${m.urgentUnroomed}</span>
      </button>
      <button type="button" class="metric-btn ${m.delayedCount > 0 ? "is-warn" : ""} ${delayedActive ? "is-active" : ""}" data-metric-action="delayed">
        <span class="metric-label">Delayed &gt;20m</span>
        <span class="metric-value">${m.delayedCount}</span>
      </button>
      <div class="metric-btn" role="status" aria-label="Average wait time ${m.avgWait} minutes">
        <span class="metric-label">Avg Wait</span>
        <span class="metric-value">${m.avgWait}m</span>
      </div>
      <button type="button" class="metric-btn" data-metric-action="rooms">
        <span class="metric-label">Rooms Free</span>
        <span class="metric-value">${m.availableRooms}/${m.totalRooms}</span>
      </button>
    `;
  }

  function renderReceiptBanner() {
    const bar = document.getElementById("global-receipt-bar");
    const textEl = document.getElementById("global-receipt-text");
    const undoBtn = document.getElementById("btn-global-undo");
    if (!ui.receipt) {
      bar.hidden = true;
      return;
    }
    bar.hidden = false;
    textEl.textContent = ui.receipt.text;
    undoBtn.hidden = !ui.receipt.canUndo;
  }

  function acuityBadgeClass(acuity) {
    if (acuity === "Urgent") return "badge-urgent";
    if (acuity === "Follow-up") return "badge-followup";
    return "badge-standard";
  }

  function renderQueue() {
    const filtered = getFilteredPatients();
    const listEl = document.getElementById("queue-list");
    const counterEl = document.getElementById("queue-counter");
    const mobileCountEl = document.getElementById("mobile-queue-count");

    counterEl.textContent = `${filtered.length} of ${state.patients.length}`;
    mobileCountEl.textContent = String(filtered.length);

    document.querySelectorAll("[data-status-filter]").forEach((btn) => {
      const active = btn.getAttribute("data-status-filter") === ui.statusFilter;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const acuitySel = document.getElementById("acuity-filter");
    if (acuitySel.value !== ui.acuityFilter) acuitySel.value = ui.acuityFilter;

    const delayedBtn = document.getElementById("btn-filter-delayed");
    delayedBtn.setAttribute("aria-pressed", String(ui.delayedOnly));

    if (filtered.length === 0) {
      listEl.innerHTML = `
        <div class="queue-empty">
          <p>No patients match the current filters.</p>
          <button type="button" class="btn btn-secondary btn-sm" id="btn-clear-filters">Clear all filters</button>
        </div>
      `;
      return;
    }

    listEl.innerHTML = filtered
      .map((p) => {
        const isSelected = p.id === ui.selectedPatientId;
        const isDelayed = p.status === "Waiting" && p.waitMin > 20;
        const room = p.roomId ? getRoom(p.roomId) : null;
        const clinician = p.clinicianId ? getClinician(p.clinicianId) : null;
        const assignedLabel =
          room && clinician
            ? `${room.name} · ${clinician.name}`
            : room
            ? room.name
            : clinician
            ? clinician.name
            : "Unassigned";

        return `
          <button
            type="button"
            class="queue-row ${isSelected ? "is-selected" : ""} ${p.status === "Cancelled" ? "is-cancelled" : ""}"
            role="option"
            aria-selected="${isSelected}"
            data-patient-id="${escapeHtml(p.id)}"
          >
            <div class="queue-row-main">
              <div class="queue-row-top">
                <span class="patient-name">${escapeHtml(p.name)}</span>
                <span class="patient-id">${escapeHtml(p.id)}</span>
                <span class="badge ${acuityBadgeClass(p.acuity)}">${escapeHtml(p.acuity)}</span>
                ${isDelayed ? `<span class="badge badge-delayed">Delayed</span>` : ""}
              </div>
              <div class="queue-row-meta">
                <span>${escapeHtml(p.status)}</span>
                <span aria-hidden="true">·</span>
                <span>${escapeHtml(assignedLabel)}</span>
                ${p.allergies !== "None" ? `<span aria-hidden="true">·</span><span>Allergy: ${escapeHtml(p.allergies)}</span>` : ""}
                ${p.insurance === "Pending" ? `<span aria-hidden="true">·</span><span>Ins. Pending</span>` : ""}
              </div>
            </div>
            <div class="queue-row-aside">
              <span class="wait-time ${isDelayed ? "is-delayed" : ""}">${p.waitMin}m</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderWorkbench() {
    const container = document.getElementById("workbench-content");
    const p = getPatient(ui.selectedPatientId);
    if (!p) {
      container.innerHTML = `<div class="queue-empty"><p>Select a patient from the queue to inspect clinical details and assign care.</p></div>`;
      return;
    }

    const isCancelled = p.status === "Cancelled";
    const isDelayed = p.status === "Waiting" && p.waitMin > 20;
    const currentRoom = p.roomId ? getRoom(p.roomId) : null;
    const currentClinician = p.clinicianId ? getClinician(p.clinicianId) : null;

    const roomOptions = state.rooms.map((r) => {
      const selectable = r.status === "Available" || r.id === p.roomId;
      const suffix =
        r.id === p.roomId
          ? " (Current)"
          : r.status === "Available"
          ? " — Available"
          : r.status === "Needs Cleaning"
          ? " — Needs Cleaning"
          : ` — Occupied (${r.patientId})`;
      return `<option value="${escapeHtml(r.id)}" ${ui.draftRoomId === r.id ? "selected" : ""} ${selectable ? "" : "disabled"}>${escapeHtml(r.name + suffix)}</option>`;
    });

    const clinicianOptions = state.clinicians.map((c) => {
      const stats = getClinicianStats(c.id);
      const isCurrent = c.id === p.clinicianId;
      const selectable = stats.remaining > 0 || isCurrent;
      return `<option value="${escapeHtml(c.id)}" ${ui.draftClinicianId === c.id ? "selected" : ""} ${selectable ? "" : "disabled"}>${escapeHtml(c.name)} (${stats.active}/${stats.maxSlots} active · ${stats.remaining} left)</option>`;
    });

    const draftRoom = ui.draftRoomId ? getRoom(ui.draftRoomId) : null;
    const draftClinician = ui.draftClinicianId ? getClinician(ui.draftClinicianId) : null;
    const roomReady = draftRoom && (draftRoom.status === "Available" || draftRoom.id === p.roomId);
    const clinicianReady = Boolean(draftClinician);

    let primarySectionHtml = "";
    if (isCancelled) {
      const reasonText = p.cancelInfo ? `${p.cancelInfo.reason} at ${p.cancelInfo.time}` : "Cancelled";
      primarySectionHtml = `
        <div class="cancelled-lock" role="status">
          Visit permanently cancelled (${escapeHtml(reasonText)}). Room and clinician assignments are locked.
        </div>
      `;
    } else if (p.status === "Waiting") {
      const canRoom = Boolean(roomReady && clinicianReady);
      const scopeLine = canRoom
        ? `Assigns ${p.name} to ${draftRoom.name} with ${draftClinician.name} and moves status to In Room.`
        : "Select an available exam room and clinician (or click them in the floor panel) to room this patient.";
      primarySectionHtml = `
        <div class="dispatch-grid">
          <div class="field-group">
            <label class="field-label" for="wb-room-select">Exam Room</label>
            <select id="wb-room-select" class="select">
              <option value="">Select available room...</option>
              ${roomOptions.join("")}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label" for="wb-clinician-select">Clinician</label>
            <select id="wb-clinician-select" class="select">
              <option value="">Select clinician...</option>
              ${clinicianOptions.join("")}
            </select>
          </div>
        </div>
        <p class="scope-hint">${escapeHtml(scopeLine)}</p>
        <div class="action-row">
          <button type="button" id="btn-room-patient" class="btn btn-primary" ${canRoom ? "" : "disabled"}>
            Room Patient &rarr; In Room
          </button>
        </div>
      `;
    } else if (p.status === "In Room") {
      const changedAssignment =
        (ui.draftRoomId && ui.draftRoomId !== p.roomId) ||
        (ui.draftClinicianId && ui.draftClinicianId !== p.clinicianId);
      const canReassign = Boolean(roomReady && clinicianReady && changedAssignment);
      const checkoutScope = currentRoom
        ? `Releases ${currentRoom.name} as Needs Cleaning and moves ${p.name} to Ready for Checkout.`
        : `Moves ${p.name} to Ready for Checkout.`;

      primarySectionHtml = `
        <div class="dispatch-grid">
          <div class="field-group">
            <label class="field-label" for="wb-room-select">Assigned Room</label>
            <select id="wb-room-select" class="select">
              ${roomOptions.join("")}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label" for="wb-clinician-select">Assigned Clinician</label>
            <select id="wb-clinician-select" class="select">
              ${clinicianOptions.join("")}
            </select>
          </div>
        </div>
        <p class="scope-hint">${escapeHtml(checkoutScope)}</p>
        <div class="action-row">
          <button type="button" id="btn-advance-checkout" class="btn btn-primary">
            Ready for Checkout
          </button>
          <button type="button" id="btn-reassign-patient" class="btn btn-secondary" ${canReassign ? "" : "disabled"}>
            Save Reassignment
          </button>
          <button type="button" id="btn-revert-waiting" class="btn btn-ghost">
            Return to Waiting
          </button>
        </div>
      `;
    } else if (p.status === "Ready for Checkout") {
      const canReRoom = Boolean(roomReady && clinicianReady);
      primarySectionHtml = `
        <p class="scope-hint">
          Currently Ready for Checkout${currentClinician ? ` with ${escapeHtml(currentClinician.name)}` : ""}. Select an available room below if the patient needs to return to an exam room.
        </p>
        <div class="dispatch-grid">
          <div class="field-group">
            <label class="field-label" for="wb-room-select">Exam Room (for revert)</label>
            <select id="wb-room-select" class="select">
              <option value="">Select available room...</option>
              ${roomOptions.join("")}
            </select>
          </div>
          <div class="field-group">
            <label class="field-label" for="wb-clinician-select">Clinician</label>
            <select id="wb-clinician-select" class="select">
              ${clinicianOptions.join("")}
            </select>
          </div>
        </div>
        <div class="action-row">
          <button type="button" id="btn-revert-inroom" class="btn btn-secondary" ${canReRoom ? "" : "disabled"}>
            Revert to In Room
          </button>
          <button type="button" id="btn-revert-waiting" class="btn btn-ghost">
            Revert to Waiting
          </button>
        </div>
      `;
    }

    const patientReceiptHtml =
      ui.patientReceipt && ui.patientReceipt.patientId === p.id
        ? `
          <div class="inline-receipt" role="status">
            <span class="inline-receipt-text">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              ${escapeHtml(ui.patientReceipt.text)}
            </span>
            ${ui.patientReceipt.canUndo ? `<button type="button" class="btn btn-secondary btn-sm" id="btn-inline-undo">Undo</button>` : ""}
          </div>
        `
        : "";

    let cancelSectionHtml = "";
    if (!isCancelled) {
      if (!ui.cancelOpen) {
        cancelSectionHtml = `
          <section class="wb-section" aria-label="Cancel visit">
            <div class="action-row">
              <button type="button" id="btn-open-cancel" class="btn btn-danger btn-sm">
                Cancel Visit &amp; Release Slot...
              </button>
            </div>
          </section>
        `;
      } else {
        const roomReleaseBlock = currentRoom
          ? `
            <div class="field-group">
              <label class="field-label" for="cancel-room-disposition">Release ${escapeHtml(currentRoom.name)} as</label>
              <select id="cancel-room-disposition" class="select">
                <option value="Needs Cleaning" ${ui.cancelRoomDisposition === "Needs Cleaning" ? "selected" : ""}>Needs Cleaning</option>
                <option value="Available" ${ui.cancelRoomDisposition === "Available" ? "selected" : ""}>Available</option>
              </select>
            </div>
          `
          : "";
        const consequenceLine = currentRoom
          ? `Permanent action: ${p.id} ${p.name} moves to Cancelled and ${currentRoom.name} is released as ${ui.cancelRoomDisposition}. This cannot be undone.`
          : `Permanent action: ${p.id} ${p.name} moves to Cancelled and cannot be restored.`;

        cancelSectionHtml = `
          <section class="wb-section" aria-label="Confirm permanent visit cancellation">
            <div class="cancel-panel">
              <div class="wb-section-head">
                <h2 class="wb-section-title">Cancel Visit Permanently</h2>
              </div>
              <div class="dispatch-grid">
                <div class="field-group">
                  <label class="field-label" for="cancel-reason-select">Cancellation reason</label>
                  <select id="cancel-reason-select" class="select">
                    ${CANCEL_REASONS.map(
                      (r) => `<option value="${escapeHtml(r)}" ${ui.cancelReason === r ? "selected" : ""}>${escapeHtml(r)}</option>`
                    ).join("")}
                  </select>
                </div>
                ${roomReleaseBlock}
              </div>
              <p class="scope-hint">${escapeHtml(consequenceLine)}</p>
              <div class="action-row">
                <button type="button" id="btn-confirm-cancel" class="btn btn-danger-solid">
                  Confirm Permanent Cancellation
                </button>
                <button type="button" id="btn-abort-cancel" class="btn btn-secondary">
                  Keep Visit Active
                </button>
              </div>
            </div>
          </section>
        `;
      }
    }

    container.innerHTML = `
      <button type="button" id="btn-mobile-back" class="btn btn-ghost btn-sm mobile-back-btn">
        &larr; Back to Queue
      </button>

      ${patientReceiptHtml}

      <header class="wb-header">
        <div class="wb-title-row">
          <div>
            <h2 class="wb-patient-name">${escapeHtml(p.name)}</h2>
            <div class="wb-identity">
              <span class="mono">${escapeHtml(p.id)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(p.ageSex)}</span>
              <span aria-hidden="true">·</span>
              <span class="tabular ${isDelayed ? "wait-time is-delayed" : ""}">Wait ${p.waitMin}m</span>
              <span aria-hidden="true">·</span>
              <span class="badge ${p.insurance === "Verified" ? "badge-ok" : "badge-delayed"}">
                Insurance: ${escapeHtml(p.insurance)}
              </span>
            </div>
          </div>
          <div class="wb-status-cluster">
            <span class="badge ${acuityBadgeClass(p.acuity)}">${escapeHtml(p.acuity)}</span>
            <span class="badge badge-status">${escapeHtml(p.status)}</span>
            ${isDelayed ? `<span class="badge badge-delayed">Delayed &gt;20m</span>` : ""}
          </div>
        </div>

        ${
          p.allergies !== "None"
            ? `
              <div class="allergy-alert" role="alert">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/>
                  <line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
                <span>Allergy alert: ${escapeHtml(p.allergies)}</span>
              </div>
            `
            : `<div class="allergy-clear">Allergies: None reported</div>`
        }

        <div class="clinical-grid">
          <div class="clinical-block">
            <span class="field-label">Chief Complaint</span>
            <p class="complaint-text">${escapeHtml(p.complaint)}</p>
          </div>
          <div class="clinical-block">
            <span class="field-label">Latest Vitals</span>
            <div class="vitals-row">
              <div class="vital-cell">
                <span class="vital-name">BP</span>
                <span class="vital-val">${escapeHtml(p.vitals.bp)}</span>
              </div>
              <div class="vital-cell">
                <span class="vital-name">Temp</span>
                <span class="vital-val">${escapeHtml(p.vitals.temp)}</span>
              </div>
              <div class="vital-cell">
                <span class="vital-name">SpO2</span>
                <span class="vital-val">${escapeHtml(p.vitals.spo2)}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section class="wb-section" aria-label="Acuity triage tagging">
        <div class="wb-section-head">
          <h2 class="wb-section-title">Acuity Triage</h2>
          <span class="wb-section-meta">
            ${p.acuityChangedAt ? `Updated at ${escapeHtml(p.acuityChangedAt)}` : "Initial intake acuity"}
          </span>
        </div>
        <div class="segmented-control" role="group" aria-label="Set symptom acuity">
          ${ACUITY_LEVELS.map(
            (lvl) => `
              <button
                type="button"
                class="seg-btn ${p.acuity === lvl ? "is-active" : ""}"
                data-acuity="${escapeHtml(lvl)}"
                aria-pressed="${p.acuity === lvl}"
                ${isCancelled ? "disabled" : ""}
              >
                ${escapeHtml(lvl)}
              </button>
            `
          ).join("")}
        </div>
      </section>

      <section class="wb-section" aria-label="Room assignment and visit progression">
        <div class="wb-section-head">
          <h2 class="wb-section-title">Room &amp; Visit Progression</h2>
          <span class="wb-section-meta">
            ${
              currentRoom && currentClinician
                ? `${escapeHtml(currentRoom.name)} · ${escapeHtml(currentClinician.name)}`
                : currentClinician
                ? escapeHtml(currentClinician.name)
                : "Unassigned"
            }
          </span>
        </div>
        ${primarySectionHtml}
      </section>

      <section class="wb-section" aria-label="Clinical triage notes">
        <div class="wb-section-head">
          <h2 class="wb-section-title">Triage Notes</h2>
          <span class="wb-section-meta tabular">${p.notes.length} ${p.notes.length === 1 ? "entry" : "entries"}</span>
        </div>
        <form id="note-form" class="note-form">
          <label class="sr-only" for="note-input">Add short clinical triage note</label>
          <input
            type="text"
            id="note-input"
            class="input"
            placeholder="Add timestamped triage or intake note..."
            value="${escapeHtml(ui.draftNote)}"
            autocomplete="off"
          >
          <button type="submit" class="btn btn-secondary">Log Note</button>
        </form>
        <ul class="notes-list">
          ${p.notes
            .map(
              (n) => `
                <li class="note-item">
                  <span class="note-time">${escapeHtml(n.time)}</span>
                  <span>${escapeHtml(n.text)}</span>
                </li>
              `
            )
            .join("")}
        </ul>
      </section>

      ${cancelSectionHtml}
    `;
  }

  function renderFloor() {
    const selectedPatient = getPatient(ui.selectedPatientId);
    const roomsList = document.getElementById("rooms-list");
    const roomsMeta = document.getElementById("rooms-meta");
    const availableCount = state.rooms.filter((r) => r.status === "Available").length;
    roomsMeta.textContent = `${availableCount} of ${state.rooms.length} available`;

    roomsList.innerHTML = state.rooms
      .map((r) => {
        const occ = r.patientId ? getPatient(r.patientId) : null;
        const occClinician = occ && occ.clinicianId ? getClinician(occ.clinicianId) : null;
        const isLinked =
          (selectedPatient && selectedPatient.roomId === r.id) || ui.draftRoomId === r.id;

        let badgeClass = "badge-ok";
        if (r.status === "Occupied") badgeClass = "badge-standard";
        if (r.status === "Needs Cleaning") badgeClass = "badge-delayed";

        let actionButtons = "";
        if (r.status === "Occupied" && occ) {
          actionButtons = `
            <button type="button" class="btn btn-ghost btn-sm" data-room-inspect="${escapeHtml(occ.id)}">
              View ${escapeHtml(occ.id)}
            </button>
          `;
        } else if (r.status === "Needs Cleaning") {
          actionButtons = `
            <button type="button" class="btn btn-secondary btn-sm" data-room-toggle="${escapeHtml(r.id)}">
              Mark Available
            </button>
          `;
        } else {
          const canBind = selectedPatient && selectedPatient.status !== "Cancelled";
          actionButtons = `
            ${
              canBind
                ? `<button type="button" class="btn btn-secondary btn-sm" data-room-pick="${escapeHtml(r.id)}">Use Room</button>`
                : ""
            }
            <button type="button" class="btn btn-ghost btn-sm" data-room-toggle="${escapeHtml(r.id)}">
              Needs Cleaning
            </button>
          `;
        }

        return `
          <div class="room-row ${isLinked ? "is-linked" : ""}">
            <div class="room-info">
              <div class="room-name-line">
                <span class="room-name">${escapeHtml(r.name)}</span>
                <span class="badge ${badgeClass}">${escapeHtml(r.status)}</span>
              </div>
              <span class="room-occupant">
                ${
                  occ
                    ? `${escapeHtml(occ.name)} (${escapeHtml(occ.id)})${occClinician ? ` · ${escapeHtml(occClinician.name)}` : ""}`
                    : r.status === "Needs Cleaning"
                    ? "Unoccupied · Turnover required"
                    : "Unoccupied · Ready for patient"
                }
              </span>
            </div>
            <div class="room-actions">${actionButtons}</div>
          </div>
        `;
      })
      .join("");

    const cliniciansList = document.getElementById("clinicians-list");
    cliniciansList.innerHTML = state.clinicians
      .map((c) => {
        const stats = getClinicianStats(c.id);
        const pct = Math.min(100, Math.round((stats.active / stats.maxSlots) * 100));
        const isLinked =
          (selectedPatient && selectedPatient.clinicianId === c.id) || ui.draftClinicianId === c.id;
        return `
          <button
            type="button"
            class="clinician-row ${isLinked ? "is-linked" : ""}"
            data-clinician-pick="${escapeHtml(c.id)}"
            title="Pre-select ${escapeHtml(c.name)} for the active patient"
          >
            <div class="clinician-top">
              <span class="clinician-name">${escapeHtml(c.name)}</span>
              <span class="clinician-slots">${stats.active} active · ${stats.remaining}/${stats.maxSlots} left</span>
            </div>
            <span class="clinician-specialty">${escapeHtml(c.specialty)}</span>
            <div class="capacity-track" aria-hidden="true">
              <div class="capacity-fill ${stats.remaining === 0 ? "is-full" : ""}" style="width: ${pct}%"></div>
            </div>
          </button>
        `;
      })
      .join("");

    const logEl = document.getElementById("activity-log");
    const logMeta = document.getElementById("log-meta");
    const smsDispatches = state.activityLog.filter((item) => item.type === "sms").length;
    logMeta.textContent = `${smsDispatches} SMS ${smsDispatches === 1 ? "dispatch" : "dispatches"}`;

    if (state.activityLog.length === 0) {
      logEl.innerHTML = `<p class="log-empty">No SMS dispatches or shift events recorded yet.</p>`;
    } else {
      logEl.innerHTML = state.activityLog
        .slice(0, 15)
        .map(
          (entry) => `
            <div class="log-item">
              <div class="log-item-head">
                <span>${escapeHtml(entry.title)}</span>
                <span class="mono">${escapeHtml(entry.time)}</span>
              </div>
              <div class="log-item-body">${escapeHtml(entry.detail)}</div>
            </div>
          `
        )
        .join("");
    }
  }

  function renderMobileTabs() {
    const workspace = document.getElementById("main-workspace");
    workspace.setAttribute("data-active-pane", ui.mobilePane);
    document.querySelectorAll("[data-mobile-pane]").forEach((btn) => {
      const active = btn.getAttribute("data-mobile-pane") === ui.mobilePane;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function renderSmsModal() {
    const backdrop = document.getElementById("sms-modal-backdrop");
    backdrop.hidden = !ui.smsModalOpen;
    if (!ui.smsModalOpen) return;

    document.querySelectorAll("[data-sms-threshold]").forEach((btn) => {
      const val = Number(btn.getAttribute("data-sms-threshold"));
      const active = val === ui.smsThreshold;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const targets = getDelayedPatients(ui.smsThreshold);
    const scopeBox = document.getElementById("sms-scope-box");
    const confirmBtn = document.getElementById("btn-confirm-sms");
    const consequenceText = document.getElementById("sms-consequence-text");
    const msgInput = document.getElementById("sms-message-input");

    if (msgInput.value !== ui.smsMessage) {
      msgInput.value = ui.smsMessage;
    }

    if (targets.length === 0) {
      scopeBox.innerHTML = `<span class="scope-summary">0 Waiting patients exceed ${ui.smsThreshold} minutes.</span>`;
      confirmBtn.disabled = true;
      confirmBtn.textContent = "Send Delay SMS (0)";
      consequenceText.textContent = "No eligible waiting patients match this threshold.";
    } else {
      scopeBox.innerHTML = `
        <span class="scope-summary">${targets.length} Waiting ${targets.length === 1 ? "patient" : "patients"} over ${ui.smsThreshold} min:</span>
        <ul class="recipient-list">
          ${targets
            .map(
              (p) =>
                `<li><strong>${escapeHtml(p.name)}</strong> (<span class="mono">${escapeHtml(p.id)}</span>) — ${p.waitMin}m · ${escapeHtml(p.acuity)}</li>`
            )
            .join("")}
        </ul>
      `;
      confirmBtn.disabled = false;
      confirmBtn.textContent = `Send Delay SMS to ${targets.length} ${targets.length === 1 ? "Patient" : "Patients"}`;
      consequenceText.textContent = `External SMS cannot be unsent once dispatched. This will immediately send to ${targets.length} waiting ${targets.length === 1 ? "patient" : "patients"}.`;
    }
  }

  function renderAll() {
    renderMetrics();
    renderReceiptBanner();
    renderQueue();
    renderWorkbench();
    renderFloor();
    renderMobileTabs();
    renderSmsModal();
  }

  function handleAcuityChange(newAcuity) {
    const p = getPatient(ui.selectedPatientId);
    if (!p || p.status === "Cancelled" || p.acuity === newAcuity) return;

    const snapshot = {
      state: deepClone(state),
      selectedPatientId: p.id,
      label: `Acuity change for ${p.name}`,
    };
    const prev = p.acuity;
    const stamp = nowStamp();
    p.acuity = newAcuity;
    p.acuityChangedAt = stamp;
    p.notes.unshift({ time: stamp, text: `Acuity changed from ${prev} to ${newAcuity}.` });
    state.activityLog.unshift({
      type: "acuity",
      time: stamp,
      title: `Acuity updated · ${p.id}`,
      detail: `${p.name}: ${prev} -> ${newAcuity}`,
    });

    setReceipt(`${p.name} acuity set to ${newAcuity} at ${stamp}.`, snapshot, p.id);
    saveState();
    renderAll();
  }

  function handleRoomPatient() {
    const p = getPatient(ui.selectedPatientId);
    const room = getRoom(ui.draftRoomId);
    const clinician = getClinician(ui.draftClinicianId);
    if (!p || !room || !clinician || p.status === "Cancelled") return;
    if (room.status !== "Available" && room.id !== p.roomId) return;

    const snapshot = {
      state: deepClone(state),
      selectedPatientId: p.id,
      label: `Rooming ${p.name} into ${room.name}`,
    };
    const stamp = nowStamp();

    room.status = "Occupied";
    room.patientId = p.id;
    p.roomId = room.id;
    p.clinicianId = clinician.id;
    p.status = "In Room";
    p.notes.unshift({
      time: stamp,
      text: `Roomed in ${room.name} with ${clinician.name}.`,
    });
    state.activityLog.unshift({
      type: "room",
      time: stamp,
      title: `Roomed · ${p.id}`,
      detail: `${p.name} assigned to ${room.name} (${clinician.name}).`,
    });

    setReceipt(`${p.name} roomed in ${room.name} with ${clinician.name} at ${stamp}.`, snapshot, p.id);
    saveState();
    renderAll();
  }

  function handleReassignPatient() {
    const p = getPatient(ui.selectedPatientId);
    const nextRoom = getRoom(ui.draftRoomId);
    const nextClinician = getClinician(ui.draftClinicianId);
    if (!p || !nextRoom || !nextClinician || p.status !== "In Room") return;
    if (nextRoom.status !== "Available" && nextRoom.id !== p.roomId) return;

    const snapshot = {
      state: deepClone(state),
      selectedPatientId: p.id,
      label: `Reassignment for ${p.name}`,
    };
    const stamp = nowStamp();
    const prevRoom = p.roomId ? getRoom(p.roomId) : null;

    if (prevRoom && prevRoom.id !== nextRoom.id) {
      prevRoom.status = "Needs Cleaning";
      prevRoom.patientId = null;
      nextRoom.status = "Occupied";
      nextRoom.patientId = p.id;
    }

    p.roomId = nextRoom.id;
    p.clinicianId = nextClinician.id;
    p.notes.unshift({
      time: stamp,
      text: `Reassigned to ${nextRoom.name} with ${nextClinician.name}.`,
    });
    state.activityLog.unshift({
      type: "room",
      time: stamp,
      title: `Reassigned · ${p.id}`,
      detail: `${p.name} -> ${nextRoom.name} (${nextClinician.name}).`,
    });

    const prevNote = prevRoom && prevRoom.id !== nextRoom.id ? ` ${prevRoom.name} marked Needs Cleaning.` : "";
    setReceipt(
      `${p.name} reassigned to ${nextRoom.name} (${nextClinician.name}) at ${stamp}.${prevNote}`,
      snapshot,
      p.id
    );
    saveState();
    renderAll();
  }

  function handleAdvanceCheckout() {
    const p = getPatient(ui.selectedPatientId);
    if (!p || p.status !== "In Room") return;

    const snapshot = {
      state: deepClone(state),
      selectedPatientId: p.id,
      label: `Checkout transition for ${p.name}`,
    };
    const stamp = nowStamp();
    const prevRoom = p.roomId ? getRoom(p.roomId) : null;

    if (prevRoom) {
      prevRoom.status = "Needs Cleaning";
      prevRoom.patientId = null;
    }
    p.roomId = null;
    p.status = "Ready for Checkout";
    p.notes.unshift({
      time: stamp,
      text: `Moved to Ready for Checkout${prevRoom ? ` (${prevRoom.name} marked Needs Cleaning)` : ""}.`,
    });
    state.activityLog.unshift({
      type: "status",
      time: stamp,
      title: `Ready for Checkout · ${p.id}`,
      detail: `${p.name}${prevRoom ? ` released ${prevRoom.name} -> Needs Cleaning.` : "."}`,
    });

    ui.draftRoomId = "";
    setReceipt(
      `${p.name} moved to Ready for Checkout at ${stamp}${prevRoom ? `; ${prevRoom.name} set to Needs Cleaning` : ""}.`,
      snapshot,
      p.id
    );
    saveState();
    renderAll();
  }

  function handleRevertToWaiting() {
    const p = getPatient(ui.selectedPatientId);
    if (!p || (p.status !== "In Room" && p.status !== "Ready for Checkout")) return;

    const snapshot = {
      state: deepClone(state),
      selectedPatientId: p.id,
      label: `Return ${p.name} to Waiting`,
    };
    const stamp = nowStamp();
    const prevRoom = p.roomId ? getRoom(p.roomId) : null;

    if (prevRoom) {
      prevRoom.status = "Available";
      prevRoom.patientId = null;
    }
    p.roomId = null;
    p.clinicianId = null;
    p.status = "Waiting";
    p.notes.unshift({
      time: stamp,
      text: `Returned to Waiting queue${prevRoom ? ` (${prevRoom.name} released to Available)` : ""}.`,
    });
    state.activityLog.unshift({
      type: "status",
      time: stamp,
      title: `Returned to Waiting · ${p.id}`,
      detail: `${p.name} moved back to Waiting.`,
    });

    syncDraftsToSelectedPatient();
    setReceipt(`${p.name} returned to Waiting at ${stamp}.`, snapshot, p.id);
    saveState();
    renderAll();
  }

  function handleAddNote(noteText) {
    const p = getPatient(ui.selectedPatientId);
    const cleaned = noteText.trim();
    if (!p || !cleaned) return;

    const stamp = nowStamp();
    p.notes.unshift({ time: stamp, text: cleaned });
    ui.draftNote = "";
    setReceipt(`Triage note logged for ${p.name} at ${stamp}.`, null, p.id);
    saveState();
    renderAll();
    const noteInput = document.getElementById("note-input");
    if (noteInput) noteInput.focus();
  }

  function handleToggleRoomStatus(roomId) {
    const room = getRoom(roomId);
    if (!room || room.status === "Occupied") return;

    const snapshot = {
      state: deepClone(state),
      selectedPatientId: ui.selectedPatientId,
      label: `${room.name} turnover toggle`,
    };
    const stamp = nowStamp();
    const nextStatus = room.status === "Needs Cleaning" ? "Available" : "Needs Cleaning";
    room.status = nextStatus;

    if (nextStatus === "Needs Cleaning" && ui.draftRoomId === room.id) {
      ui.draftRoomId = "";
    }

    state.activityLog.unshift({
      type: "room",
      time: stamp,
      title: `${room.name} · ${nextStatus}`,
      detail: `Room status updated to ${nextStatus}.`,
    });

    setReceipt(`${room.name} marked ${nextStatus} at ${stamp}.`, snapshot, null);
    saveState();
    renderAll();
  }

  function handleConfirmCancelVisit() {
    const p = getPatient(ui.selectedPatientId);
    if (!p || p.status === "Cancelled") return;

    const stamp = nowStamp();
    const prevRoom = p.roomId ? getRoom(p.roomId) : null;
    const reason = ui.cancelReason || CANCEL_REASONS[0];
    let releasedSummary = null;

    if (prevRoom) {
      prevRoom.status = ui.cancelRoomDisposition;
      prevRoom.patientId = null;
      releasedSummary = `${prevRoom.name} -> ${ui.cancelRoomDisposition}`;
    }

    p.roomId = null;
    p.clinicianId = null;
    p.status = "Cancelled";
    p.cancelInfo = { reason, time: stamp, releasedRoom: releasedSummary };
    p.notes.unshift({
      time: stamp,
      text: `Cancelled at ${stamp} — ${reason}.${releasedSummary ? ` Released ${releasedSummary}.` : ""}`,
    });
    state.activityLog.unshift({
      type: "cancel",
      time: stamp,
      title: `Visit Cancelled · ${p.id}`,
      detail: `${p.name} (${reason})${releasedSummary ? ` · ${releasedSummary}` : ""}.`,
    });

    ui.cancelOpen = false;
    syncDraftsToSelectedPatient();
    setReceipt(
      `Permanently cancelled ${p.id} ${p.name} (${reason}) at ${stamp}.${releasedSummary ? ` ${releasedSummary}.` : ""}`,
      null,
      p.id
    );
    saveState();
    renderAll();
  }

  function openSmsModal(triggerEl) {
    ui.smsModalOpen = true;
    ui.smsReturnFocusEl = triggerEl || document.activeElement;
    renderSmsModal();
    const closeBtn = document.getElementById("btn-close-sms-modal");
    if (closeBtn) closeBtn.focus();
  }

  function closeSmsModal() {
    ui.smsModalOpen = false;
    renderSmsModal();
    if (ui.smsReturnFocusEl && typeof ui.smsReturnFocusEl.focus === "function") {
      ui.smsReturnFocusEl.focus();
    }
  }

  function handleSendBatchSms() {
    const targets = getDelayedPatients(ui.smsThreshold);
    if (targets.length === 0) return;

    const msg = ui.smsMessage.trim();
    if (!msg) return;

    const stamp = nowStamp();
    const names = targets.map((p) => `${p.name} (${p.waitMin}m)`).join(", ");
    state.activityLog.unshift({
      type: "sms",
      time: stamp,
      title: `Delay SMS Sent (${targets.length} patients, >${ui.smsThreshold}m)`,
      detail: `Recipients: ${names}. Message: "${msg}"`,
    });

    ui.smsModalOpen = false;
    setReceipt(
      `Dispatched non-reversible Delay SMS to ${targets.length} waiting patients (>${ui.smsThreshold}m) at ${stamp}.`,
      null,
      null
    );
    saveState();
    renderAll();
    if (ui.smsReturnFocusEl && typeof ui.smsReturnFocusEl.focus === "function") {
      ui.smsReturnFocusEl.focus();
    }
  }

  function toggleTheme() {
    const html = document.documentElement;
    const isDark = html.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    html.setAttribute("data-theme", next);
    const btn = document.getElementById("btn-theme-toggle");
    btn.setAttribute("aria-label", next === "dark" ? "Switch to light theme" : "Switch to dark theme");
    document.getElementById("icon-theme-dark").hidden = next === "dark";
    document.getElementById("icon-theme-light").hidden = next !== "dark";
  }

  function resetSeedData() {
    state = createSeedState();
    ui.selectedPatientId = "PT-1041";
    ui.statusFilter = "All";
    ui.acuityFilter = "All";
    ui.delayedOnly = false;
    ui.searchQuery = "";
    ui.draftNote = "";
    ui.lastUndoSnapshot = null;
    ui.patientReceipt = null;
    syncDraftsToSelectedPatient();
    document.getElementById("queue-search").value = "";
    setReceipt(`Shift data reset to initial deterministic dataset at ${nowStamp()}.`, null, null);
    saveState();
    renderAll();
  }

  function bindEvents() {
    document.getElementById("metrics-strip").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-metric-action]");
      if (!btn) return;
      const action = btn.getAttribute("data-metric-action");
      if (action === "waiting") {
        ui.statusFilter = ui.statusFilter === "Waiting" && !ui.delayedOnly && ui.acuityFilter === "All" ? "All" : "Waiting";
        ui.acuityFilter = "All";
        ui.delayedOnly = false;
        ui.mobilePane = "queue";
      } else if (action === "urgent") {
        const already = ui.statusFilter === "Waiting" && ui.acuityFilter === "Urgent" && !ui.delayedOnly;
        ui.statusFilter = already ? "All" : "Waiting";
        ui.acuityFilter = already ? "All" : "Urgent";
        ui.delayedOnly = false;
        ui.mobilePane = "queue";
      } else if (action === "delayed") {
        ui.delayedOnly = !ui.delayedOnly;
        if (ui.delayedOnly) ui.statusFilter = "Waiting";
        ui.mobilePane = "queue";
      } else if (action === "rooms") {
        ui.mobilePane = "floor";
      }
      renderAll();
    });

    document.getElementById("btn-open-sms").addEventListener("click", (e) => {
      openSmsModal(e.currentTarget);
    });

    document.getElementById("btn-theme-toggle").addEventListener("click", toggleTheme);
    document.getElementById("btn-reset-seed").addEventListener("click", resetSeedData);

    document.getElementById("btn-global-undo").addEventListener("click", performUndo);
    document.getElementById("btn-dismiss-receipt").addEventListener("click", () => {
      ui.receipt = null;
      renderReceiptBanner();
    });

    document.getElementById("mobile-tabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mobile-pane]");
      if (!btn) return;
      ui.mobilePane = btn.getAttribute("data-mobile-pane");
      renderMobileTabs();
    });

    document.getElementById("queue-search").addEventListener("input", (e) => {
      ui.searchQuery = e.target.value;
      renderQueue();
    });

    document.getElementById("btn-filter-delayed").addEventListener("click", () => {
      ui.delayedOnly = !ui.delayedOnly;
      renderAll();
    });

    document.querySelector(".filter-group").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-status-filter]");
      if (!btn) return;
      ui.statusFilter = btn.getAttribute("data-status-filter");
      if (ui.statusFilter !== "Waiting" && ui.statusFilter !== "All") {
        ui.delayedOnly = false;
      }
      renderAll();
    });

    document.getElementById("acuity-filter").addEventListener("change", (e) => {
      ui.acuityFilter = e.target.value;
      renderAll();
    });

    const queueList = document.getElementById("queue-list");
    queueList.addEventListener("click", (e) => {
      if (e.target.id === "btn-clear-filters") {
        ui.statusFilter = "All";
        ui.acuityFilter = "All";
        ui.delayedOnly = false;
        ui.searchQuery = "";
        document.getElementById("queue-search").value = "";
        renderAll();
        return;
      }
      const row = e.target.closest("[data-patient-id]");
      if (!row) return;
      selectPatient(row.getAttribute("data-patient-id"), true);
    });

    queueList.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const filtered = getFilteredPatients();
      if (filtered.length === 0) return;
      e.preventDefault();
      const idx = filtered.findIndex((p) => p.id === ui.selectedPatientId);
      const nextIdx =
        e.key === "ArrowDown"
          ? idx < filtered.length - 1
            ? idx + 1
            : 0
          : idx > 0
          ? idx - 1
          : filtered.length - 1;
      selectPatient(filtered[nextIdx].id, false);
      const nextBtn = queueList.querySelector(`[data-patient-id="${filtered[nextIdx].id}"]`);
      if (nextBtn) nextBtn.focus();
    });

    const workbench = document.getElementById("workbench-content");
    workbench.addEventListener("click", (e) => {
      const acuityBtn = e.target.closest("[data-acuity]");
      if (acuityBtn) {
        handleAcuityChange(acuityBtn.getAttribute("data-acuity"));
        return;
      }
      const id = e.target.closest("button")?.id;
      if (id === "btn-mobile-back") {
        ui.mobilePane = "queue";
        renderMobileTabs();
      } else if (id === "btn-room-patient" || id === "btn-revert-inroom") {
        handleRoomPatient();
      } else if (id === "btn-reassign-patient") {
        handleReassignPatient();
      } else if (id === "btn-advance-checkout") {
        handleAdvanceCheckout();
      } else if (id === "btn-revert-waiting") {
        handleRevertToWaiting();
      } else if (id === "btn-inline-undo") {
        performUndo();
      } else if (id === "btn-open-cancel") {
        ui.cancelOpen = true;
        renderWorkbench();
      } else if (id === "btn-abort-cancel") {
        ui.cancelOpen = false;
        renderWorkbench();
      } else if (id === "btn-confirm-cancel") {
        handleConfirmCancelVisit();
      }
    });

    workbench.addEventListener("change", (e) => {
      if (e.target.id === "wb-room-select") {
        ui.draftRoomId = e.target.value;
        renderWorkbench();
        renderFloor();
      } else if (e.target.id === "wb-clinician-select") {
        ui.draftClinicianId = e.target.value;
        renderWorkbench();
        renderFloor();
      } else if (e.target.id === "cancel-reason-select") {
        ui.cancelReason = e.target.value;
        renderWorkbench();
      } else if (e.target.id === "cancel-room-disposition") {
        ui.cancelRoomDisposition = e.target.value;
        renderWorkbench();
      }
    });

    workbench.addEventListener("input", (e) => {
      if (e.target.id === "note-input") {
        ui.draftNote = e.target.value;
      }
    });

    workbench.addEventListener("submit", (e) => {
      if (e.target.id === "note-form") {
        e.preventDefault();
        const input = document.getElementById("note-input");
        handleAddNote(input ? input.value : ui.draftNote);
      }
    });

    document.getElementById("rooms-list").addEventListener("click", (e) => {
      const inspectBtn = e.target.closest("[data-room-inspect]");
      if (inspectBtn) {
        selectPatient(inspectBtn.getAttribute("data-room-inspect"), true);
        return;
      }
      const toggleBtn = e.target.closest("[data-room-toggle]");
      if (toggleBtn) {
        handleToggleRoomStatus(toggleBtn.getAttribute("data-room-toggle"));
        return;
      }
      const pickBtn = e.target.closest("[data-room-pick]");
      if (pickBtn) {
        ui.draftRoomId = pickBtn.getAttribute("data-room-pick");
        if (window.matchMedia("(max-width: 960px)").matches) {
          ui.mobilePane = "workbench";
        }
        renderAll();
        const roomSelect = document.getElementById("wb-room-select");
        if (roomSelect) roomSelect.focus();
      }
    });

    document.getElementById("clinicians-list").addEventListener("click", (e) => {
      const pickBtn = e.target.closest("[data-clinician-pick]");
      if (!pickBtn) return;
      const cid = pickBtn.getAttribute("data-clinician-pick");
      const p = getPatient(ui.selectedPatientId);
      if (!p || p.status === "Cancelled") return;
      const stats = getClinicianStats(cid);
      if (stats.remaining === 0 && p.clinicianId !== cid) return;
      ui.draftClinicianId = cid;
      if (window.matchMedia("(max-width: 960px)").matches) {
        ui.mobilePane = "workbench";
      }
      renderAll();
      const clinSelect = document.getElementById("wb-clinician-select");
      if (clinSelect) clinSelect.focus();
    });

    document.getElementById("btn-close-sms-modal").addEventListener("click", closeSmsModal);
    document.getElementById("btn-cancel-sms").addEventListener("click", closeSmsModal);
    document.getElementById("btn-confirm-sms").addEventListener("click", handleSendBatchSms);

    document.getElementById("sms-modal-backdrop").addEventListener("click", (e) => {
      if (e.target.id === "sms-modal-backdrop") {
        closeSmsModal();
        return;
      }
      const thBtn = e.target.closest("[data-sms-threshold]");
      if (thBtn) {
        ui.smsThreshold = Number(thBtn.getAttribute("data-sms-threshold"));
        renderSmsModal();
      }
    });

    document.getElementById("sms-message-input").addEventListener("input", (e) => {
      ui.smsMessage = e.target.value;
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (ui.smsModalOpen) {
          e.preventDefault();
          closeSmsModal();
        } else if (ui.cancelOpen) {
          e.preventDefault();
          ui.cancelOpen = false;
          renderWorkbench();
        }
      }
    });
  }

  syncDraftsToSelectedPatient();
  bindEvents();
  renderAll();
})();
