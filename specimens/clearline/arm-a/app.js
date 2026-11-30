(() => {
  "use strict";

  const STORAGE_KEY = "clearline_triage_state_v1";

  function createSeedState() {
    return {
      clinicians: [
        { id: "CL-1", name: "Dr. Hannah Lin", specialty: "Internal Medicine", maxSlots: 6 },
        { id: "CL-2", name: "Dr. Marcus Vance", specialty: "Family Medicine", maxSlots: 6 },
        { id: "CL-3", name: "NP Priya Patel", specialty: "Urgent Triage", maxSlots: 5 },
        { id: "CL-4", name: "PA David Okafor", specialty: "Orthopedic / Minor Procedures", maxSlots: 5 }
      ],
      rooms: [
        { id: "Room 101", status: "Occupied", patientId: "PT-1042", clinicianId: "CL-1" },
        { id: "Room 102", status: "Available", patientId: null, clinicianId: null },
        { id: "Room 103", status: "Occupied", patientId: "PT-1044", clinicianId: "CL-3" },
        { id: "Room 104", status: "Needs Cleaning", patientId: null, clinicianId: null },
        { id: "Room 105", status: "Available", patientId: null, clinicianId: null }
      ],
      patients: [
        {
          id: "PT-1041",
          name: "Elena Rostova",
          ageSex: "54F",
          waitMinutes: 34,
          acuity: "Urgent",
          acuityUpdatedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Chest tightness on exertion",
          allergies: "Penicillin",
          vitals: { bp: "148/92", temp: "37.1°C", spo2: "96%" },
          insurance: "Verified",
          notes: [{ time: "08:16", text: "Walk-in at 08:16; ECG requested at intake." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1042",
          name: "Devon Brooks",
          ageSex: "31M",
          waitMinutes: 12,
          acuity: "Standard",
          acuityUpdatedAt: null,
          status: "In Room",
          roomId: "Room 101",
          clinicianId: "CL-1",
          complaint: "Persistent cough 10 days",
          allergies: "None",
          vitals: { bp: "122/78", temp: "37.8°C", spo2: "98%" },
          insurance: "Verified",
          notes: [{ time: "08:38", text: "Roomed at 08:38." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1043",
          name: "Mei-Ling Zhou",
          ageSex: "68F",
          waitMinutes: 28,
          acuity: "Urgent",
          acuityUpdatedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Acute dizziness & mild nausea",
          allergies: "Sulfa drugs",
          vitals: { bp: "156/88", temp: "36.8°C", spo2: "97%" },
          insurance: "Verified",
          notes: [{ time: "08:22", text: "Seated in wheelchair near front desk." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1044",
          name: "Carlos Mendez",
          ageSex: "42M",
          waitMinutes: 8,
          acuity: "Standard",
          acuityUpdatedAt: null,
          status: "In Room",
          roomId: "Room 103",
          clinicianId: "CL-3",
          complaint: "Ankle sprain during morning run",
          allergies: "Latex",
          vitals: { bp: "126/80", temp: "36.7°C", spo2: "99%" },
          insurance: "Verified",
          notes: [{ time: "08:42", text: "Ice pack applied; X-ray order pending." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1045",
          name: "Amina Al-Mansoor",
          ageSex: "26F",
          waitMinutes: 25,
          acuity: "Standard",
          acuityUpdatedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Earache and low-grade fever",
          allergies: "None",
          vitals: { bp: "116/74", temp: "38.0°C", spo2: "99%" },
          insurance: "Pending",
          notes: [{ time: "08:25", text: "Insurance card photo uploaded; awaiting verification." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1046",
          name: "Thomas Wright",
          ageSex: "61M",
          waitMinutes: 41,
          acuity: "Standard",
          acuityUpdatedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Blood pressure medication refill & review",
          allergies: "Aspirin",
          vitals: { bp: "142/86", temp: "36.6°C", spo2: "98%" },
          insurance: "Verified",
          notes: [{ time: "08:09", text: "Brought home BP log for past 14 days." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1047",
          name: "Sofia Lindqvist",
          ageSex: "19F",
          waitMinutes: 16,
          acuity: "Follow-up",
          acuityUpdatedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Suture check (left forearm)",
          allergies: "None",
          vitals: { bp: "112/70", temp: "36.5°C", spo2: "99%" },
          insurance: "Verified",
          notes: [{ time: "08:34", text: "7-day post-laceration check." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1048",
          name: "Kenji Takahashi",
          ageSex: "47M",
          waitMinutes: 5,
          acuity: "Follow-up",
          acuityUpdatedAt: null,
          status: "Ready for Checkout",
          roomId: null,
          clinicianId: "CL-2",
          complaint: "Lab results follow-up (lipid panel)",
          allergies: "None",
          vitals: { bp: "124/79", temp: "36.7°C", spo2: "98%" },
          insurance: "Verified",
          notes: [{ time: "08:45", text: "Discharge summary printed; follow-up in 6 months." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1049",
          name: "Nadia Kowalski",
          ageSex: "36F",
          waitMinutes: 22,
          acuity: "Standard",
          acuityUpdatedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Migraine with photophobia",
          allergies: "Codeine",
          vitals: { bp: "118/76", temp: "36.9°C", spo2: "99%" },
          insurance: "Verified",
          notes: [{ time: "08:28", text: "Prefers dimmed lighting while waiting." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1050",
          name: "Samuel Osei",
          ageSex: "50M",
          waitMinutes: 14,
          acuity: "Urgent",
          acuityUpdatedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Deep thumb laceration (bleeding controlled)",
          allergies: "None",
          vitals: { bp: "134/84", temp: "36.8°C", spo2: "98%" },
          insurance: "Verified",
          notes: [{ time: "08:36", text: "Pressure dressing intact; tetanus status unknown." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1051",
          name: "Claire Beaumont",
          ageSex: "73F",
          waitMinutes: 9,
          acuity: "Follow-up",
          acuityUpdatedAt: null,
          status: "Waiting",
          roomId: null,
          clinicianId: null,
          complaint: "Post-op knee mobility review",
          allergies: "Iodine",
          vitals: { bp: "130/78", temp: "36.6°C", spo2: "97%" },
          insurance: "Verified",
          notes: [{ time: "08:41", text: "Accompanied by daughter." }],
          lastSmsAt: null,
          cancelledReason: null,
          cancelledAt: null
        },
        {
          id: "PT-1052",
          name: "Lucas Ferreira",
          ageSex: "29M",
          waitMinutes: 0,
          acuity: "Standard",
          acuityUpdatedAt: null,
          status: "Cancelled",
          roomId: null,
          clinicianId: null,
          complaint: "Seasonal allergy consultation",
          allergies: "None",
          vitals: { bp: "120/76", temp: "36.7°C", spo2: "99%" },
          insurance: "Verified",
          notes: [{ time: "08:05", text: "Cancelled at 08:05 — Rescheduled to next Tuesday." }],
          lastSmsAt: null,
          cancelledReason: "Rescheduled",
          cancelledAt: "08:05"
        }
      ],
      activityLog: [
        {
          id: "LOG-1",
          type: "cancel",
          time: "08:05",
          summary: "PT-1052 Lucas Ferreira cancelled (Rescheduled)",
          detail: "Rescheduled to next Tuesday."
        }
      ],
      selectedPatientId: "PT-1041"
    };
  }

  function loadState() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return createSeedState();
      const parsed = JSON.parse(raw);
      if (!parsed || !Array.isArray(parsed.patients) || !Array.isArray(parsed.rooms)) {
        return createSeedState();
      }
      return parsed;
    } catch (_err) {
      return createSeedState();
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_err) {
      return;
    }
  }

  let state = loadState();
  let undoStack = [];
  let filters = {
    search: "",
    status: "All",
    acuity: "All",
    delayedOnly: false
  };
  let activeMobileView = "queue";
  let smsThreshold = 20;
  let cancelReleaseStatus = "Needs Cleaning";
  let lastFocusedBeforeModal = null;
  let toastTimer = null;

  const els = {
    workspace: document.getElementById("main-workspace"),
    queueList: document.getElementById("queue-list"),
    queueEmpty: document.getElementById("queue-empty"),
    queueCountLabel: document.getElementById("queue-count-label"),
    patientDetail: document.getElementById("patient-detail"),
    roomsList: document.getElementById("rooms-list"),
    roomsMeta: document.getElementById("rooms-meta"),
    cliniciansList: document.getElementById("clinicians-list"),
    cliniciansMeta: document.getElementById("clinicians-meta"),
    searchInput: document.getElementById("search-input"),
    filterStatus: document.getElementById("filter-status"),
    filterAcuity: document.getElementById("filter-acuity"),
    filterDelayedToggle: document.getElementById("filter-delayed-toggle"),
    btnClearFilters: document.getElementById("btn-clear-filters"),
    btnEmptyClear: document.getElementById("btn-empty-clear"),
    valWaiting: document.getElementById("val-waiting"),
    valUrgentUnroomed: document.getElementById("val-urgent-unroomed"),
    valAvgWait: document.getElementById("val-avg-wait"),
    valDelayed: document.getElementById("val-delayed"),
    valRoomsAvailable: document.getElementById("val-rooms-available"),
    metricWaiting: document.getElementById("metric-waiting"),
    metricUrgent: document.getElementById("metric-urgent"),
    metricDelayed: document.getElementById("metric-delayed"),
    metricRooms: document.getElementById("metric-rooms"),
    smsEligibleCount: document.getElementById("sms-eligible-count"),
    logCount: document.getElementById("log-count"),
    btnUndo: document.getElementById("btn-undo"),
    btnOpenSms: document.getElementById("btn-open-sms"),
    btnOpenLog: document.getElementById("btn-open-log"),
    btnResetData: document.getElementById("btn-reset-data"),
    mobileQueueCount: document.getElementById("mobile-queue-count"),
    mobilePatientId: document.getElementById("mobile-patient-id"),
    mobileTabs: Array.from(document.querySelectorAll(".mobile-tab")),
    toastRegion: document.getElementById("toast-region"),
    modalSms: document.getElementById("modal-sms"),
    smsModalRecipientCount: document.getElementById("sms-modal-recipient-count"),
    smsRecipientList: document.getElementById("sms-recipient-list"),
    smsMessageInput: document.getElementById("sms-message-input"),
    btnConfirmSms: document.getElementById("btn-confirm-sms"),
    modalCancel: document.getElementById("modal-cancel"),
    cancelPatientSummary: document.getElementById("cancel-patient-summary"),
    cancelReasonSelect: document.getElementById("cancel-reason-select"),
    cancelRoomReleaseGroup: document.getElementById("cancel-room-release-group"),
    cancelRoomLabel: document.getElementById("cancel-room-label"),
    cancelNoteInput: document.getElementById("cancel-note-input"),
    btnConfirmCancel: document.getElementById("btn-confirm-cancel"),
    modalLog: document.getElementById("modal-log"),
    activityLogList: document.getElementById("activity-log-list")
  };

  function nowTimeStr() {
    const d = new Date();
    const hh = String(d.getHours()).padStart(2, "0");
    const mm = String(d.getMinutes()).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function cloneData(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function getClinicianById(id) {
    return state.clinicians.find((c) => c.id === id) || null;
  }

  function getPatientById(id) {
    return state.patients.find((p) => p.id === id) || null;
  }

  function getRoomById(id) {
    return state.rooms.find((r) => r.id === id) || null;
  }

  function getClinicianActiveCount(clinicianId) {
    return state.patients.filter(
      (p) => p.clinicianId === clinicianId && p.status !== "Cancelled"
    ).length;
  }

  function isPatientDelayed(patient, threshold = 20) {
    return patient.status === "Waiting" && patient.waitMinutes > threshold;
  }

  function pushUndo(label) {
    undoStack.push({
      label,
      patients: cloneData(state.patients),
      rooms: cloneData(state.rooms),
      activityLog: cloneData(state.activityLog),
      selectedPatientId: state.selectedPatientId
    });
    if (undoStack.length > 25) {
      undoStack.shift();
    }
  }

  function performUndo() {
    if (undoStack.length === 0) return;
    const prev = undoStack.pop();
    state.patients = prev.patients;
    state.rooms = prev.rooms;
    state.activityLog = prev.activityLog;
    state.selectedPatientId = prev.selectedPatientId;
    saveState();
    renderAll();
    showToast(`Reverted: ${prev.label}`, false);
  }

  function addActivityLog(type, summary, detail = "") {
    state.activityLog.unshift({
      id: `LOG-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      type,
      time: nowTimeStr(),
      summary,
      detail
    });
  }

  function showToast(message, allowUndo = false) {
    if (toastTimer) {
      clearTimeout(toastTimer);
      toastTimer = null;
    }
    const undoMarkup = allowUndo && undoStack.length > 0
      ? `<button type="button" class="toast-undo-btn" id="toast-undo-trigger">Undo</button>`
      : "";
    els.toastRegion.innerHTML = `<div class="toast" role="status"><span>${escapeHtml(message)}</span>${undoMarkup}</div>`;
    const undoBtn = document.getElementById("toast-undo-trigger");
    if (undoBtn) {
      undoBtn.addEventListener("click", () => {
        performUndo();
      });
    }
    toastTimer = setTimeout(() => {
      els.toastRegion.innerHTML = "";
      toastTimer = null;
    }, 5500);
  }

  function setMobileView(view) {
    activeMobileView = view;
    els.workspace.setAttribute("data-active-view", view);
    els.mobileTabs.forEach((tab) => {
      const match = tab.dataset.view === view;
      tab.classList.toggle("is-active", match);
      tab.setAttribute("aria-selected", match ? "true" : "false");
    });
  }

  function getFilteredPatients() {
    const query = filters.search.trim().toLowerCase();
    const statusOrder = {
      Waiting: 0,
      "In Room": 1,
      "Ready for Checkout": 2,
      Cancelled: 3
    };
    const acuityOrder = {
      Urgent: 0,
      Standard: 1,
      "Follow-up": 2
    };

    return state.patients
      .filter((p) => {
        if (filters.status !== "All" && p.status !== filters.status) return false;
        if (filters.acuity !== "All" && p.acuity !== filters.acuity) return false;
        if (filters.delayedOnly && !isPatientDelayed(p, 20)) return false;
        if (query) {
          const hay = `${p.name} ${p.id}`.toLowerCase();
          if (!hay.includes(query)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (statusOrder[a.status] !== statusOrder[b.status]) {
          return statusOrder[a.status] - statusOrder[b.status];
        }
        if (a.status === "Waiting") {
          if (acuityOrder[a.acuity] !== acuityOrder[b.acuity]) {
            return acuityOrder[a.acuity] - acuityOrder[b.acuity];
          }
          return b.waitMinutes - a.waitMinutes;
        }
        return a.id.localeCompare(b.id);
      });
  }

  function acuityBadgeClass(acuity) {
    if (acuity === "Urgent") return "badge-urgent";
    if (acuity === "Standard") return "badge-standard";
    return "badge-followup";
  }

  function statusBadgeClass(status) {
    if (status === "Waiting") return "badge-waiting";
    if (status === "In Room") return "badge-inroom";
    if (status === "Ready for Checkout") return "badge-checkout";
    return "badge-cancelled";
  }

  function renderMetrics() {
    const waiting = state.patients.filter((p) => p.status === "Waiting");
    const urgentUnroomed = waiting.filter((p) => p.acuity === "Urgent").length;
    const delayed = waiting.filter((p) => p.waitMinutes > 20).length;
    const avgWait = waiting.length > 0
      ? Math.round(waiting.reduce((acc, p) => acc + p.waitMinutes, 0) / waiting.length)
      : 0;
    const availableRooms = state.rooms.filter((r) => r.status === "Available").length;

    els.valWaiting.textContent = String(waiting.length);
    els.valUrgentUnroomed.textContent = String(urgentUnroomed);
    els.valAvgWait.textContent = `${avgWait}m`;
    els.valDelayed.textContent = String(delayed);
    els.valRoomsAvailable.textContent = `${availableRooms} / ${state.rooms.length}`;
    els.smsEligibleCount.textContent = String(delayed);
    els.logCount.textContent = String(state.activityLog.length);

    els.metricWaiting.classList.toggle(
      "is-active",
      filters.status === "Waiting" && filters.acuity === "All" && !filters.delayedOnly
    );
    els.metricUrgent.classList.toggle(
      "is-active",
      filters.status === "Waiting" && filters.acuity === "Urgent" && !filters.delayedOnly
    );
    els.metricDelayed.classList.toggle("is-active", filters.delayedOnly);

    els.btnUndo.disabled = undoStack.length === 0;
    els.btnUndo.title = undoStack.length > 0
      ? `Undo: ${undoStack[undoStack.length - 1].label}`
      : "No reversible actions to undo";
  }

  function renderQueue() {
    const filtered = getFilteredPatients();
    els.queueCountLabel.textContent = `Showing ${filtered.length} of ${state.patients.length}`;
    els.mobileQueueCount.textContent = String(filtered.length);

    const hasActiveFilters = Boolean(
      filters.search.trim() ||
      filters.status !== "All" ||
      filters.acuity !== "All" ||
      filters.delayedOnly
    );
    els.btnClearFilters.hidden = !hasActiveFilters;
    els.filterDelayedToggle.setAttribute("aria-pressed", filters.delayedOnly ? "true" : "false");

    if (filtered.length === 0) {
      els.queueList.innerHTML = "";
      els.queueEmpty.hidden = false;
      return;
    }

    els.queueEmpty.hidden = true;
    els.queueList.innerHTML = filtered
      .map((p) => {
        const selected = p.id === state.selectedPatientId;
        const delayed = isPatientDelayed(p, 20);
        const clinician = getClinicianById(p.clinicianId);
        const assignmentText = p.roomId && clinician
          ? `${p.roomId} · ${clinician.name}`
          : p.roomId
            ? p.roomId
            : clinician
              ? clinician.name
              : "Unassigned";

        return `
          <button
            type="button"
            class="queue-row ${selected ? "is-selected" : ""} ${p.status === "Cancelled" ? "is-cancelled" : ""}"
            role="option"
            aria-selected="${selected ? "true" : "false"}"
            data-patient-id="${escapeHtml(p.id)}"
          >
            <div class="queue-row-main">
              <div class="queue-name-line">
                <span class="patient-name">${escapeHtml(p.name)}</span>
                <span class="patient-id">${escapeHtml(p.id)}</span>
                <span class="patient-age">${escapeHtml(p.ageSex)}</span>
              </div>
              <div class="queue-sub-line">
                <span class="queue-assignment">${escapeHtml(assignmentText)}</span>
                ${p.lastSmsAt ? `<span class="badge badge-sms">SMS ${escapeHtml(p.lastSmsAt)}</span>` : ""}
              </div>
            </div>

            <div class="queue-row-wait">
              <span class="wait-value ${delayed ? "is-delayed" : ""}">${p.waitMinutes}m</span>
              ${delayed ? `<span class="badge badge-delayed">Delayed</span>` : ""}
            </div>

            <div class="queue-row-badges">
              <span class="badge ${acuityBadgeClass(p.acuity)}">${escapeHtml(p.acuity)}</span>
              <span class="badge ${statusBadgeClass(p.status)}">${escapeHtml(p.status)}</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderPatientDetail() {
    const patient = getPatientById(state.selectedPatientId) || state.patients[0];
    if (!patient) {
      els.patientDetail.innerHTML = `<p class="empty-title">No patient selected.</p>`;
      return;
    }

    state.selectedPatientId = patient.id;
    els.mobilePatientId.textContent = patient.id;

    const isCancelled = patient.status === "Cancelled";
    const delayed = isPatientDelayed(patient, 20);
    const hasAllergy = patient.allergies && patient.allergies.toLowerCase() !== "none";

    const roomOptions = [
      `<option value="">Unassigned</option>`,
      ...state.rooms.map((r) => {
        const occupiedByOther = r.status === "Occupied" && r.patientId !== patient.id;
        const needsCleaning = r.status === "Needs Cleaning";
        const disabled = occupiedByOther || needsCleaning;
        const suffix = r.status === "Occupied"
          ? r.patientId === patient.id
            ? "Current room"
            : `Occupied (${r.patientId})`
          : r.status;
        return `<option value="${escapeHtml(r.id)}" ${patient.roomId === r.id ? "selected" : ""} ${disabled ? "disabled" : ""}>${escapeHtml(r.id)} — ${escapeHtml(suffix)}</option>`;
      })
    ].join("");

    const clinicianOptions = [
      `<option value="">Unassigned</option>`,
      ...state.clinicians.map((c) => {
        const activeCount = getClinicianActiveCount(c.id);
        const remaining = Math.max(0, c.maxSlots - activeCount);
        return `<option value="${escapeHtml(c.id)}" ${patient.clinicianId === c.id ? "selected" : ""}>${escapeHtml(c.name)} (${activeCount}/${c.maxSlots} · ${remaining} left)</option>`;
      })
    ].join("");

    let primaryProgressBtn = "";
    let revertBtn = "";

    if (patient.status === "Waiting") {
      primaryProgressBtn = `<button type="button" class="btn btn-primary" id="btn-advance-status">Move to In Room</button>`;
    } else if (patient.status === "In Room") {
      primaryProgressBtn = `<button type="button" class="btn btn-primary" id="btn-advance-status">Ready for Checkout</button>`;
      revertBtn = `<button type="button" class="btn btn-secondary" id="btn-revert-status">Revert to Waiting</button>`;
    } else if (patient.status === "Ready for Checkout") {
      revertBtn = `<button type="button" class="btn btn-secondary" id="btn-revert-status">Revert to In Room</button>`;
    }

    const notesMarkup = patient.notes.length > 0
      ? patient.notes
          .slice()
          .reverse()
          .map(
            (n) => `<li class="note-item"><span class="note-time">${escapeHtml(n.time)}</span>${escapeHtml(n.text)}</li>`
          )
          .join("")
      : `<li class="note-item">No triage notes recorded.</li>`;

    els.patientDetail.innerHTML = `
      <div class="detail-top">
        <div class="detail-identity">
          <h3>${escapeHtml(patient.name)}</h3>
          <div class="detail-meta-row">
            <span class="patient-id">${escapeHtml(patient.id)}</span>
            <span>${escapeHtml(patient.ageSex)}</span>
            <span>Wait: <strong>${patient.waitMinutes}m</strong></span>
            <span class="badge ${patient.insurance === "Verified" ? "badge-verified" : "badge-pending"}">Insurance: ${escapeHtml(patient.insurance)}</span>
          </div>
        </div>
        <div class="detail-status-col">
          <span class="badge ${statusBadgeClass(patient.status)}">${escapeHtml(patient.status)}</span>
          ${delayed ? `<span class="badge badge-delayed">Delayed &gt;20m</span>` : ""}
          ${patient.lastSmsAt ? `<span class="badge badge-sms">Delay SMS ${escapeHtml(patient.lastSmsAt)}</span>` : ""}
        </div>
      </div>

      <div class="allergy-banner ${hasAllergy ? "allergy-alert" : "allergy-none"}" role="status">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          ${hasAllergy
            ? `<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>`
            : `<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/>`}
        </svg>
        <span>Allergies / Safety Alerts: ${escapeHtml(patient.allergies)}</span>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Chief Complaint &amp; Latest Vitals</h4>
        <p class="complaint-text">${escapeHtml(patient.complaint)}</p>
        <div class="vitals-grid">
          <div class="vital-cell">
            <span class="vital-label">Blood Pressure</span>
            <span class="vital-value">${escapeHtml(patient.vitals.bp)}</span>
          </div>
          <div class="vital-cell">
            <span class="vital-label">Temperature</span>
            <span class="vital-value">${escapeHtml(patient.vitals.temp)}</span>
          </div>
          <div class="vital-cell">
            <span class="vital-label">SpO2</span>
            <span class="vital-value">${escapeHtml(patient.vitals.spo2)}</span>
          </div>
        </div>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Symptom Acuity</h4>
        <div class="segmented-control" role="group" aria-label="Set patient acuity">
          ${["Urgent", "Standard", "Follow-up"]
            .map(
              (level) => `
              <button
                type="button"
                class="seg-btn ${patient.acuity === level ? "is-active" : ""}"
                data-acuity="${level}"
                aria-pressed="${patient.acuity === level ? "true" : "false"}"
                ${isCancelled ? "disabled" : ""}
              >${level}</button>
            `
            )
            .join("")}
        </div>
        <span class="field-hint">${patient.acuityUpdatedAt ? `Acuity updated at ${escapeHtml(patient.acuityUpdatedAt)}` : "Initial intake acuity"}</span>
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Room, Clinician &amp; Visit Status</h4>
        <div class="assign-grid">
          <div class="form-group">
            <label for="assign-room-select" class="form-label">Exam Room</label>
            <select id="assign-room-select" class="select-input" ${isCancelled ? "disabled" : ""}>
              ${roomOptions}
            </select>
          </div>
          <div class="form-group">
            <label for="assign-clinician-select" class="form-label">Clinician</label>
            <select id="assign-clinician-select" class="select-input" ${isCancelled ? "disabled" : ""}>
              ${clinicianOptions}
            </select>
          </div>
        </div>

        ${isCancelled
          ? `<div class="notice-banner notice-danger" role="note"><span>Cancelled permanently${patient.cancelledAt ? ` at ${escapeHtml(patient.cancelledAt)}` : ""}${patient.cancelledReason ? ` — ${escapeHtml(patient.cancelledReason)}` : ""}.</span></div>`
          : `<div class="action-bar">
              ${primaryProgressBtn}
              ${revertBtn}
              <button type="button" class="btn btn-danger-outline" id="btn-open-cancel">Cancel Visit</button>
            </div>`}
      </div>

      <div class="detail-section">
        <h4 class="detail-section-title">Clinical Triage Notes (${patient.notes.length})</h4>
        <form id="note-form" class="note-form">
          <label for="note-input" class="sr-only">Add triage note</label>
          <input type="text" id="note-input" class="text-input" placeholder="Add timestamped intake or triage note..." autocomplete="off">
          <button type="submit" class="btn btn-secondary">Add Note</button>
        </form>
        <ul class="notes-list" aria-label="Patient note history">
          ${notesMarkup}
        </ul>
      </div>
    `;

    bindDetailEvents(patient);
  }

  function bindDetailEvents(patient) {
    els.patientDetail.querySelectorAll("[data-acuity]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextAcuity = btn.dataset.acuity;
        if (!nextAcuity || nextAcuity === patient.acuity || patient.status === "Cancelled") return;
        pushUndo(`Acuity change for ${patient.id}`);
        const prevAcuity = patient.acuity;
        const stamp = nowTimeStr();
        patient.acuity = nextAcuity;
        patient.acuityUpdatedAt = stamp;
        patient.notes.push({
          time: stamp,
          text: `Acuity changed from ${prevAcuity} to ${nextAcuity}.`
        });
        addActivityLog("acuity", `${patient.id} ${patient.name} acuity: ${prevAcuity} -> ${nextAcuity}`);
        saveState();
        renderAll();
        showToast(`${patient.name} acuity set to ${nextAcuity}`, true);
      });
    });

    const roomSelect = document.getElementById("assign-room-select");
    if (roomSelect) {
      roomSelect.addEventListener("change", () => {
        handleRoomAssignment(patient.id, roomSelect.value || null);
      });
    }

    const clinicianSelect = document.getElementById("assign-clinician-select");
    if (clinicianSelect) {
      clinicianSelect.addEventListener("change", () => {
        handleClinicianAssignment(patient.id, clinicianSelect.value || null);
      });
    }

    const advanceBtn = document.getElementById("btn-advance-status");
    if (advanceBtn) {
      advanceBtn.addEventListener("click", () => {
        handleAdvanceStatus(patient.id);
      });
    }

    const revertBtn = document.getElementById("btn-revert-status");
    if (revertBtn) {
      revertBtn.addEventListener("click", () => {
        handleRevertStatus(patient.id);
      });
    }

    const cancelBtn = document.getElementById("btn-open-cancel");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        openCancelModal(patient.id);
      });
    }

    const noteForm = document.getElementById("note-form");
    const noteInput = document.getElementById("note-input");
    if (noteForm && noteInput) {
      noteForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = noteInput.value.trim();
        if (!text) return;
        const stamp = nowTimeStr();
        patient.notes.push({ time: stamp, text });
        addActivityLog("note", `Triage note added for ${patient.id} ${patient.name}`, text);
        saveState();
        renderAll();
        const nextInput = document.getElementById("note-input");
        if (nextInput) nextInput.focus();
        showToast(`Note logged for ${patient.name}`, false);
      });
    }
  }

  function handleRoomAssignment(patientId, newRoomId) {
    const patient = getPatientById(patientId);
    if (!patient || patient.status === "Cancelled") return;
    if (patient.roomId === newRoomId) return;

    const targetRoom = newRoomId ? getRoomById(newRoomId) : null;
    if (targetRoom && targetRoom.status !== "Available" && targetRoom.patientId !== patient.id) {
      showToast(`${targetRoom.id} is not available`, false);
      renderPatientDetail();
      return;
    }

    pushUndo(`Room assignment for ${patient.id}`);

    if (patient.roomId) {
      const oldRoom = getRoomById(patient.roomId);
      if (oldRoom) {
        oldRoom.status = patient.status === "In Room" ? "Needs Cleaning" : "Available";
        oldRoom.patientId = null;
        oldRoom.clinicianId = null;
      }
    }

    patient.roomId = newRoomId;

    if (targetRoom) {
      targetRoom.status = "Occupied";
      targetRoom.patientId = patient.id;
      targetRoom.clinicianId = patient.clinicianId;
      if (patient.status === "Waiting") {
        patient.status = "In Room";
      }
      addActivityLog("room", `${patient.id} ${patient.name} assigned to ${targetRoom.id}`);
      saveState();
      renderAll();
      showToast(`${patient.name} assigned to ${targetRoom.id}`, true);
    } else {
      addActivityLog("room", `${patient.id} ${patient.name} unassigned from exam room`);
      saveState();
      renderAll();
      showToast(`Room unassigned for ${patient.name}`, true);
    }
  }

  function handleClinicianAssignment(patientId, newClinicianId) {
    const patient = getPatientById(patientId);
    if (!patient || patient.status === "Cancelled") return;
    if (patient.clinicianId === newClinicianId) return;

    pushUndo(`Clinician assignment for ${patient.id}`);
    patient.clinicianId = newClinicianId;

    if (patient.roomId) {
      const room = getRoomById(patient.roomId);
      if (room && room.patientId === patient.id) {
        room.clinicianId = newClinicianId;
      }
    }

    const clinician = getClinicianById(newClinicianId);
    const label = clinician ? clinician.name : "Unassigned";
    addActivityLog("clinician", `${patient.id} ${patient.name} assigned to ${label}`);
    saveState();
    renderAll();
    showToast(`${patient.name} clinician set to ${label}`, true);
  }

  function handleAdvanceStatus(patientId) {
    const patient = getPatientById(patientId);
    if (!patient || patient.status === "Cancelled") return;

    if (patient.status === "Waiting") {
      pushUndo(`Status Waiting -> In Room (${patient.id})`);
      patient.status = "In Room";
      if (!patient.roomId) {
        const freeRoom = state.rooms.find((r) => r.status === "Available");
        if (freeRoom) {
          freeRoom.status = "Occupied";
          freeRoom.patientId = patient.id;
          freeRoom.clinicianId = patient.clinicianId;
          patient.roomId = freeRoom.id;
        }
      }
      addActivityLog(
        "status",
        `${patient.id} ${patient.name} moved to In Room`,
        patient.roomId ? `Assigned ${patient.roomId}` : "No exam room available"
      );
      saveState();
      renderAll();
      showToast(
        patient.roomId
          ? `${patient.name} moved to In Room (${patient.roomId})`
          : `${patient.name} moved to In Room`,
        true
      );
      return;
    }

    if (patient.status === "In Room") {
      pushUndo(`Status In Room -> Ready for Checkout (${patient.id})`);
      const releasedRoomId = patient.roomId;
      if (releasedRoomId) {
        const room = getRoomById(releasedRoomId);
        if (room) {
          room.status = "Needs Cleaning";
          room.patientId = null;
          room.clinicianId = null;
        }
        patient.roomId = null;
      }
      patient.status = "Ready for Checkout";
      addActivityLog(
        "status",
        `${patient.id} ${patient.name} moved to Ready for Checkout`,
        releasedRoomId ? `${releasedRoomId} marked Needs Cleaning` : ""
      );
      saveState();
      renderAll();
      showToast(`${patient.name} is Ready for Checkout`, true);
    }
  }

  function handleRevertStatus(patientId) {
    const patient = getPatientById(patientId);
    if (!patient || patient.status === "Cancelled") return;

    if (patient.status === "In Room") {
      pushUndo(`Revert ${patient.id} to Waiting`);
      if (patient.roomId) {
        const room = getRoomById(patient.roomId);
        if (room) {
          room.status = "Available";
          room.patientId = null;
          room.clinicianId = null;
        }
        patient.roomId = null;
      }
      patient.status = "Waiting";
      addActivityLog("status", `${patient.id} ${patient.name} reverted to Waiting`);
      saveState();
      renderAll();
      showToast(`${patient.name} reverted to Waiting`, true);
      return;
    }

    if (patient.status === "Ready for Checkout") {
      pushUndo(`Revert ${patient.id} to In Room`);
      patient.status = "In Room";
      addActivityLog("status", `${patient.id} ${patient.name} reverted to In Room`);
      saveState();
      renderAll();
      showToast(`${patient.name} reverted to In Room`, true);
    }
  }

  function renderRooms() {
    const availableCount = state.rooms.filter((r) => r.status === "Available").length;
    els.roomsMeta.textContent = `${availableCount} available`;

    els.roomsList.innerHTML = state.rooms
      .map((room) => {
        const dotClass = room.status === "Available"
          ? "dot-available"
          : room.status === "Occupied"
            ? "dot-occupied"
            : "dot-cleaning";

        let subMarkup = "";
        let actionMarkup = "";

        if (room.status === "Occupied") {
          const patient = getPatientById(room.patientId);
          const clinician = getClinicianById(room.clinicianId);
          subMarkup = `
            <div class="room-sub">
              <button type="button" class="room-patient-btn" data-select-patient="${escapeHtml(room.patientId)}">
                ${escapeHtml(room.patientId)}${patient ? ` · ${escapeHtml(patient.name)}` : ""}
              </button>
              ${clinician ? `<div>${escapeHtml(clinician.name)}</div>` : ""}
            </div>
          `;
          actionMarkup = `<span class="badge badge-inroom">Occupied</span>`;
        } else if (room.status === "Needs Cleaning") {
          subMarkup = `<div class="room-sub">Needs Cleaning</div>`;
          actionMarkup = `<button type="button" class="btn btn-secondary btn-sm" data-toggle-room="${escapeHtml(room.id)}">Mark Available</button>`;
        } else {
          subMarkup = `<div class="room-sub">Available</div>`;
          actionMarkup = `<button type="button" class="btn btn-ghost btn-sm" data-toggle-room="${escapeHtml(room.id)}">Needs Cleaning</button>`;
        }

        return `
          <div class="room-row">
            <div class="room-info">
              <div class="room-title-line">
                <span class="status-dot ${dotClass}" aria-hidden="true"></span>
                <span class="room-name">${escapeHtml(room.id)}</span>
              </div>
              ${subMarkup}
            </div>
            ${actionMarkup}
          </div>
        `;
      })
      .join("");
  }

  function renderClinicians() {
    els.cliniciansMeta.textContent = `${state.clinicians.length} on shift`;
    els.cliniciansList.innerHTML = state.clinicians
      .map((c) => {
        const active = getClinicianActiveCount(c.id);
        const remaining = Math.max(0, c.maxSlots - active);
        const pct = Math.min(100, Math.round((active / c.maxSlots) * 100));
        return `
          <div class="clinician-row">
            <div class="clinician-top">
              <span class="clinician-name">${escapeHtml(c.name)}</span>
              <span class="clinician-slots">${active} active · ${remaining} left</span>
            </div>
            <div class="clinician-spec">${escapeHtml(c.specialty)} (max ${c.maxSlots})</div>
            <div class="capacity-track" aria-hidden="true">
              <div class="capacity-fill" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderSmsModalBody() {
    const eligible = state.patients.filter(
      (p) => p.status === "Waiting" && p.waitMinutes > smsThreshold
    );

    els.modalSms.querySelectorAll("[data-sms-threshold]").forEach((btn) => {
      const val = Number(btn.dataset.smsThreshold);
      btn.classList.toggle("is-active", val === smsThreshold);
      btn.setAttribute("aria-pressed", val === smsThreshold ? "true" : "false");
    });

    els.smsModalRecipientCount.textContent = `${eligible.length} ${eligible.length === 1 ? "patient" : "patients"}`;
    els.btnConfirmSms.disabled = eligible.length === 0;
    els.btnConfirmSms.textContent = eligible.length > 0
      ? `Send SMS to ${eligible.length} ${eligible.length === 1 ? "Patient" : "Patients"}`
      : "No Eligible Patients";

    if (eligible.length === 0) {
      els.smsRecipientList.innerHTML = `<div class="recipient-row"><span>No Waiting patients exceed ${smsThreshold} minutes.</span></div>`;
      return;
    }

    els.smsRecipientList.innerHTML = eligible
      .sort((a, b) => b.waitMinutes - a.waitMinutes)
      .map(
        (p) => `
          <div class="recipient-row">
            <span><strong>${escapeHtml(p.name)}</strong> <span class="patient-id">${escapeHtml(p.id)}</span></span>
            <span class="wait-value is-delayed">${p.waitMinutes}m</span>
          </div>
        `
      )
      .join("");
  }

  function renderActivityLog() {
    if (state.activityLog.length === 0) {
      els.activityLogList.innerHTML = `<p class="empty-title">No clinic activity recorded yet.</p>`;
      return;
    }

    els.activityLogList.innerHTML = state.activityLog
      .map((entry) => {
        const typeClass = entry.type === "sms"
          ? "is-sms"
          : entry.type === "cancel"
            ? "is-cancel"
            : "";
        return `
          <article class="log-entry">
            <div class="log-entry-top">
              <span class="log-entry-type ${typeClass}">${escapeHtml(entry.type)}</span>
              <span class="log-entry-time">${escapeHtml(entry.time)}</span>
            </div>
            <p class="log-entry-text">${escapeHtml(entry.summary)}</p>
            ${entry.detail ? `<p class="log-entry-detail">${escapeHtml(entry.detail)}</p>` : ""}
          </article>
        `;
      })
      .join("");
  }

  function openModal(modalEl, focusEl) {
    lastFocusedBeforeModal = document.activeElement;
    modalEl.hidden = false;
    if (focusEl) {
      focusEl.focus();
    }
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    if (lastFocusedBeforeModal && typeof lastFocusedBeforeModal.focus === "function") {
      lastFocusedBeforeModal.focus();
      lastFocusedBeforeModal = null;
    }
  }

  function openSmsModal() {
    if (!els.smsMessageInput.value.trim()) {
      els.smsMessageInput.value =
        "Clearline Clinic update: Thank you for your patience. Our team is running behind schedule and will call you to an exam room as soon as possible.";
    }
    renderSmsModalBody();
    openModal(els.modalSms, els.modalSms.querySelector("[data-sms-threshold].is-active"));
  }

  function openCancelModal(patientId) {
    const patient = getPatientById(patientId);
    if (!patient || patient.status === "Cancelled") return;

    els.cancelPatientSummary.textContent = `Cancelling visit for ${patient.name} (${patient.id}) — currently ${patient.status}${patient.roomId ? ` in ${patient.roomId}` : ""}.`;
    els.cancelReasonSelect.value = "Patient Left";
    els.cancelNoteInput.value = "";

    if (patient.roomId) {
      els.cancelRoomReleaseGroup.hidden = false;
      els.cancelRoomLabel.textContent = `Set released ${patient.roomId} to`;
      cancelReleaseStatus = patient.status === "In Room" ? "Needs Cleaning" : "Available";
      els.modalCancel.querySelectorAll("[data-release-status]").forEach((btn) => {
        const active = btn.dataset.releaseStatus === cancelReleaseStatus;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-pressed", active ? "true" : "false");
      });
    } else {
      els.cancelRoomReleaseGroup.hidden = true;
    }

    els.modalCancel.dataset.targetPatientId = patient.id;
    openModal(els.modalCancel, els.cancelReasonSelect);
  }

  function openLogModal() {
    renderActivityLog();
    openModal(els.modalLog, els.modalLog.querySelector("[data-close-modal]"));
  }

  function renderAll() {
    renderMetrics();
    renderQueue();
    renderPatientDetail();
    renderRooms();
    renderClinicians();
  }

  els.searchInput.addEventListener("input", (e) => {
    filters.search = e.target.value;
    renderQueue();
  });

  els.filterStatus.addEventListener("change", (e) => {
    filters.status = e.target.value;
    renderMetrics();
    renderQueue();
  });

  els.filterAcuity.addEventListener("change", (e) => {
    filters.acuity = e.target.value;
    renderMetrics();
    renderQueue();
  });

  els.filterDelayedToggle.addEventListener("click", () => {
    filters.delayedOnly = !filters.delayedOnly;
    if (filters.delayedOnly) {
      filters.status = "Waiting";
      els.filterStatus.value = "Waiting";
    }
    renderMetrics();
    renderQueue();
  });

  function clearAllFilters() {
    filters = { search: "", status: "All", acuity: "All", delayedOnly: false };
    els.searchInput.value = "";
    els.filterStatus.value = "All";
    els.filterAcuity.value = "All";
    renderMetrics();
    renderQueue();
  }

  els.btnClearFilters.addEventListener("click", clearAllFilters);
  els.btnEmptyClear.addEventListener("click", clearAllFilters);

  els.metricWaiting.addEventListener("click", () => {
    filters.status = "Waiting";
    filters.acuity = "All";
    filters.delayedOnly = false;
    els.filterStatus.value = "Waiting";
    els.filterAcuity.value = "All";
    setMobileView("queue");
    renderMetrics();
    renderQueue();
  });

  els.metricUrgent.addEventListener("click", () => {
    filters.status = "Waiting";
    filters.acuity = "Urgent";
    filters.delayedOnly = false;
    els.filterStatus.value = "Waiting";
    els.filterAcuity.value = "Urgent";
    setMobileView("queue");
    renderMetrics();
    renderQueue();
  });

  els.metricDelayed.addEventListener("click", () => {
    filters.status = "Waiting";
    filters.acuity = "All";
    filters.delayedOnly = true;
    els.filterStatus.value = "Waiting";
    els.filterAcuity.value = "All";
    setMobileView("queue");
    renderMetrics();
    renderQueue();
  });

  els.metricRooms.addEventListener("click", () => {
    setMobileView("resources");
    const firstRoomBtn = els.roomsList.querySelector("button");
    if (firstRoomBtn) firstRoomBtn.focus();
  });

  els.mobileTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      setMobileView(tab.dataset.view);
    });
  });

  els.queueList.addEventListener("click", (e) => {
    const row = e.target.closest("[data-patient-id]");
    if (!row) return;
    state.selectedPatientId = row.dataset.patientId;
    saveState();
    renderQueue();
    renderPatientDetail();
    if (window.innerWidth <= 900) {
      setMobileView("detail");
    }
  });

  els.queueList.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const rows = Array.from(els.queueList.querySelectorAll("[data-patient-id]"));
    if (rows.length === 0) return;
    const currentIndex = rows.indexOf(document.activeElement);
    if (currentIndex === -1) return;
    e.preventDefault();
    const nextIndex = e.key === "ArrowDown"
      ? Math.min(rows.length - 1, currentIndex + 1)
      : Math.max(0, currentIndex - 1);
    const nextRow = rows[nextIndex];
    state.selectedPatientId = nextRow.dataset.patientId;
    saveState();
    renderQueue();
    renderPatientDetail();
    const refreshedRow = els.queueList.querySelector(`[data-patient-id="${state.selectedPatientId}"]`);
    if (refreshedRow) refreshedRow.focus();
  });

  els.roomsList.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle-room]");
    if (toggleBtn) {
      const room = getRoomById(toggleBtn.dataset.toggleRoom);
      if (!room || room.status === "Occupied") return;
      pushUndo(`Room ${room.id} status toggle`);
      const nextStatus = room.status === "Needs Cleaning" ? "Available" : "Needs Cleaning";
      room.status = nextStatus;
      addActivityLog("room", `${room.id} marked ${nextStatus}`);
      saveState();
      renderAll();
      showToast(`${room.id} marked ${nextStatus}`, true);
      return;
    }

    const selectPatientBtn = e.target.closest("[data-select-patient]");
    if (selectPatientBtn) {
      state.selectedPatientId = selectPatientBtn.dataset.selectPatient;
      saveState();
      renderQueue();
      renderPatientDetail();
      if (window.innerWidth <= 900) {
        setMobileView("detail");
      }
    }
  });

  els.btnUndo.addEventListener("click", performUndo);
  els.btnOpenSms.addEventListener("click", openSmsModal);
  els.btnOpenLog.addEventListener("click", openLogModal);

  els.btnResetData.addEventListener("click", () => {
    state = createSeedState();
    undoStack = [];
    clearAllFilters();
    saveState();
    renderAll();
    showToast("Clinic dataset reset to initial seed state", false);
  });

  els.modalSms.querySelectorAll("[data-sms-threshold]").forEach((btn) => {
    btn.addEventListener("click", () => {
      smsThreshold = Number(btn.dataset.smsThreshold);
      renderSmsModalBody();
    });
  });

  els.btnConfirmSms.addEventListener("click", () => {
    const eligible = state.patients.filter(
      (p) => p.status === "Waiting" && p.waitMinutes > smsThreshold
    );
    if (eligible.length === 0) return;

    const msg = els.smsMessageInput.value.trim() || "Clinic delay advisory sent.";
    const stamp = nowTimeStr();
    const names = eligible.map((p) => `${p.id} ${p.name} (${p.waitMinutes}m)`).join(", ");

    eligible.forEach((p) => {
      p.lastSmsAt = stamp;
      p.notes.push({
        time: stamp,
        text: `Delay advisory SMS dispatched (> ${smsThreshold}m threshold).`
      });
    });

    addActivityLog(
      "sms",
      `Delay SMS dispatched to ${eligible.length} waiting ${eligible.length === 1 ? "patient" : "patients"} (> ${smsThreshold}m)`,
      `Recipients: ${names} — "${msg}"`
    );

    saveState();
    closeModal(els.modalSms);
    renderAll();
    showToast(`Delay SMS sent to ${eligible.length} patients (logged)`, false);
  });

  els.modalCancel.querySelectorAll("[data-release-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      cancelReleaseStatus = btn.dataset.releaseStatus;
      els.modalCancel.querySelectorAll("[data-release-status]").forEach((b) => {
        const active = b.dataset.releaseStatus === cancelReleaseStatus;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
    });
  });

  els.btnConfirmCancel.addEventListener("click", () => {
    const patientId = els.modalCancel.dataset.targetPatientId;
    const patient = getPatientById(patientId);
    if (!patient || patient.status === "Cancelled") return;

    const reason = els.cancelReasonSelect.value;
    const extraNote = els.cancelNoteInput.value.trim();
    const stamp = nowTimeStr();
    const releasedRoomId = patient.roomId;

    if (releasedRoomId) {
      const room = getRoomById(releasedRoomId);
      if (room) {
        room.status = cancelReleaseStatus;
        room.patientId = null;
        room.clinicianId = null;
      }
    }

    patient.status = "Cancelled";
    patient.roomId = null;
    patient.clinicianId = null;
    patient.cancelledReason = reason;
    patient.cancelledAt = stamp;
    patient.notes.push({
      time: stamp,
      text: `Cancelled at ${stamp} — ${reason}${extraNote ? ` (${extraNote})` : ""}.`
    });

    undoStack = [];

    addActivityLog(
      "cancel",
      `${patient.id} ${patient.name} permanently cancelled (${reason})`,
      releasedRoomId ? `${releasedRoomId} released as ${cancelReleaseStatus}` : extraNote
    );

    saveState();
    closeModal(els.modalCancel);
    renderAll();
    showToast(`${patient.name} permanently cancelled`, false);
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const modal = document.getElementById(btn.dataset.closeModal);
      if (modal) closeModal(modal);
    });
  });

  [els.modalSms, els.modalCancel, els.modalLog].forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      const openModals = [els.modalSms, els.modalCancel, els.modalLog].filter((m) => !m.hidden);
      if (openModals.length > 0) {
        e.preventDefault();
        closeModal(openModals[openModals.length - 1]);
      }
    }
  });

  renderAll();
})();
