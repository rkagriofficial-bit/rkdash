/* VC Hall booking Portal — Production SPA */
(function () {
  const CFG = window.VC_PORTAL_CONFIG || {};
  const API_URL = (CFG.APPS_SCRIPT_URL || "").trim();
  const IS_LIVE_API = Boolean(API_URL);

  const BASE_SLOTS = [
    "09:00", "10:00", "11:00", "12:00", "13:00",
    "14:00", "15:00", "16:00", "17:00", "18:00"
  ];
  const VC_OPTIONS = [
    "Physical meeting",
    "Studio + Link",
    "Hall VC + Link",
    "Link Only",
    "Client Link + Studio",
    "Client Link + Hall VC"
  ];

  function isClientLinkOption(vcOption) {
    return String(vcOption || "").startsWith("Client Link");
  }

  function getTodayISO() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  const TODAY = getTodayISO();

  function timeToMins(t) {
    const [h, m] = String(t || "00:00").split(":").map(Number);
    return h * 60 + m;
  }

  function minsToTime(m) {
    const hh = String(Math.floor(m / 60)).padStart(2, "0");
    const mm = String(m % 60).padStart(2, "0");
    return `${hh}:${mm}`;
  }

  function addMins(t, delta) {
    return minsToTime(timeToMins(t) + delta);
  }

  function addDaysISO(iso, days) {
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + days));
    return dt.toISOString().slice(0, 10);
  }

  function format12h(t) {
    const [h, m] = String(t || "00:00").split(":").map(Number);
    const ampm = h >= 12 ? "PM" : "AM";
    const hr = h % 12 === 0 ? 12 : h % 12;
    return `${String(hr).padStart(2, "0")}:${String(m).padStart(2, "0")} ${ampm}`;
  }

  function formatDateDMY(iso) {
    if (!iso || !iso.includes("-")) return iso || "";
    const [y, m, d] = iso.split("-");
    return `${d}-${m}-${y}`;
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function parseCcList(str) {
    if (!str) return [];
    return [...new Set(String(str).split(/[,;\s]+/).map(s => s.trim().toLowerCase()).filter(s => s && s.includes("@")))];
  }

  function randomMeetCode() {
    const seg = (n) => Array.from({ length: n }, () => "abcdefghijkmnpqrstuvwxyz"[Math.floor(Math.random() * 24)]).join("");
    return `https://meet.google.com/${seg(3)}-${seg(4)}-${seg(3)}`;
  }

  function enforceBookingConstraints(formObj) {
    const p = Number(formObj.participants) || 0;
    if (!VC_OPTIONS.includes(formObj.vcOption)) {
      formObj.vcOption = formObj.category === "Physical meeting" ? "Physical meeting" : "Hall VC + Link";
    }
    if (formObj.vcOption === "Physical meeting") {
      if (p > 50) {
        formObj.vcOption = "Hall VC + Link";
        formObj.category = p > 100 ? "Zoho meet" : "Gmeet";
      } else {
        formObj.category = "Physical meeting";
      }
      return;
    }
    if (isClientLinkOption(formObj.vcOption)) {
      formObj.category = "Client Link";
      return;
    }
    if (formObj.category === "Physical meeting" || !["Gmeet", "Zoho meet"].includes(formObj.category)) {
      formObj.category = "Gmeet";
    }
    if (p > 100 && p <= 250) {
      formObj.category = "Zoho meet";
    }
  }

  const savedSession = (() => {
    try {
      return JSON.parse(localStorage.getItem("vc_portal_session") || "null");
    } catch {
      return null;
    }
  })();

  const [todayY, todayM] = TODAY.split("-").map(Number);

  const state = {
    theme: localStorage.getItem("vc_theme") || CFG.DEFAULT_THEME || "light",
    displayMode: window.location.hash === "#display" || new URLSearchParams(window.location.search).get("display") === "1",
    token: savedSession?.token || "",
    isAuthenticated: Boolean(savedSession?.token),
    role: savedSession?.user?.role || "User",
    currentUserName: savedSession?.user?.name || "Guest",
    currentUserEmail: savedSession?.user?.email || "",
    bookingOtpVerified: false,
    otpMode: "login",
    loginRole: "SuperAdmin",
    loading: false,
    view: "overview",
    learnTab: "all",
    selectedDate: TODAY,
    calYear: todayY,
    calMonth: todayM - 1,
    mobileMenu: false,
    bookForm: {
      date: TODAY,
      selectedSlots: ["14:00"],
      vcOption: "Hall VC + Link",
      category: "Gmeet",
      participants: 25,
      clientLink: "",
      repeatWeeks: 1,
      ccEmails: "",
      title: "",
      notes: ""
    },
    bulkUsersText: "",
    approveModal: null,
    rejectModal: null,
    extendModal: null,
    editUserModal: null,
    deleteUserModal: null,
    linkModal: null,
    pendingSlotConfirmModal: null,
    otpModal: false,
    otpStep: "email",
    otpEmail: savedSession?.user?.email || "",
    otpCode: "",
    otpError: "",
    historyFilter: "All",
    historySearch: "",
    toast: null,
    users: IS_LIVE_API ? [] : [
      { id: "U-01", name: "Portal Admin", email: "admin@enterprise.org", dept: "IT / Admin", role: "SuperAdmin", status: "Active" },
      { id: "U-02", name: "Standard User", email: "user@enterprise.org", dept: "General", role: "User", status: "Active" }
    ],
    bookings: [],
    displayBookings: [],
    emails: [],
    auditLogs: [],
    priorYearBaseCount: 0,
    priorAllTimeBaseCount: 0
  };

  async function apiCall(action, payload = {}) {
    if (!IS_LIVE_API) return null;
    state.loading = true;
    render();
    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ action, token: state.token, ...payload })
      });
      const data = await res.json();
      if (!data.ok) {
        if (data.code === "UNAUTHORIZED") {
          signOut(false);
        }
        throw new Error(data.error || "Request failed");
      }
      return data;
    } finally {
      state.loading = false;
      render();
    }
  }

  async function loadBootstrap() {
    if (!IS_LIVE_API || !state.token) return;
    try {
      const data = await apiCall("getBootstrapData");
      if (data) {
        state.bookings = data.bookings || [];
        state.users = data.users || [];
        state.auditLogs = data.auditLogs || [];
        state.emails = data.emails || [];
        if (data.user) {
          state.role = data.user.role;
          state.currentUserName = data.user.name;
          state.currentUserEmail = data.user.email;
        }
      }
    } catch (err) {
      toast(err.message, "error");
    }
  }

  async function loadPublicDisplay() {
    if (!IS_LIVE_API) return;
    try {
      const data = await apiCall("getPublicDisplayData");
      if (data && data.bookings) {
        state.displayBookings = data.bookings;
        render();
      }
    } catch (err) {
      toast(err.message, "error");
    }
  }

  function signOut(showToast = true) {
    state.token = "";
    state.isAuthenticated = false;
    state.bookingOtpVerified = false;
    state.role = "User";
    state.currentUserName = "Guest";
    state.currentUserEmail = "";
    state.view = "overview";
    localStorage.removeItem("vc_portal_session");
    if (showToast) toast("Signed out.");
    render();
  }

  function isAdminRole() {
    return state.role === "VC Admin" || state.role === "SuperAdmin";
  }

  function canViewMeetingLink(b) {
    if (state.role !== "User") return true;
    return String(b.email || "").toLowerCase() === state.currentUserEmail.toLowerCase();
  }

  function visibleEmails() {
    if (state.role !== "User") return state.emails;
    const me = state.currentUserEmail.toLowerCase();
    return state.emails.filter(em => String(em.to || "").toLowerCase() === me || parseCcList(em.cc).includes(me));
  }

  function toast(msg, tone = "success") {
    state.toast = { msg, tone };
    render();
    setTimeout(() => {
      if (state.toast && state.toast.msg === msg) { state.toast = null; render(); }
    }, 4000);
  }

  function queueEmail(to, subject, body, ccStr = "") {
    const now = new Date();
    const ts = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    state.emails.unshift({ ts, to, cc: parseCcList(ccStr).join(", "), subject, body });
  }

  function logAudit(action, target, detail = "") {
    const now = new Date();
    const ts = `${TODAY} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    state.auditLogs.unshift({ ts, actor: state.currentUserEmail, role: state.role, action, target, detail });
  }

  function activeBookingsOn(dateStr) {
    return state.bookings
      .filter(b => b.date === dateStr && (b.status === "Active" || b.status === "Pending" || b.status === "Completed"))
      .sort((a, b) => timeToMins(a.startTime) - timeToMins(b.startTime));
  }

  function confirmedOn(dateStr) {
    return activeBookingsOn(dateStr).filter(b => b.status === "Active" || b.status === "Completed");
  }

  function hasOverlap(dateStr, startStr, endStr, onlyConfirmed = true, ignoreId = null) {
    const s1 = timeToMins(startStr);
    const e1 = timeToMins(endStr);
    const list = onlyConfirmed ? confirmedOn(dateStr) : activeBookingsOn(dateStr);
    return list.find(b => b.id !== ignoreId && s1 < timeToMins(b.endTime) && e1 > timeToMins(b.startTime)) || null;
  }

  function getMetrics() {
    const allDoneOrActive = state.bookings.filter(b => b.status === "Active" || b.status === "Completed");
    const curYear = TODAY.slice(0, 4);
    const curMonth = TODAY.slice(0, 7);
    const yearList = allDoneOrActive.filter(b => String(b.date).startsWith(curYear));
    const monthList = allDoneOrActive.filter(b => String(b.date).startsWith(curMonth));
    const todayList = allDoneOrActive.filter(b => b.date === TODAY);
    const pendingCount = state.bookings.filter(b => b.status === "Pending").length;
    return {
      totalAllCount: state.priorAllTimeBaseCount + allDoneOrActive.length,
      yearCount: state.priorYearBaseCount + yearList.length,
      monthCount: monthList.length,
      monthStudio: monthList.filter(b => b.vcOption === "Studio VC").length,
      monthHall: monthList.filter(b => b.vcOption === "Hall VC").length,
      monthLink: monthList.filter(b => b.vcOption === "Link Only").length,
      todayCount: todayList.length,
      pendingCount
    };
  }

  // --- Actions ---
  function switchRole(role) {
    if (IS_LIVE_API) return;
    state.role = role;
    const mapUser = {
      "User": { name: "Priya Nair", email: "priya.nair@enterprise.org" },
      "VC Admin": { name: "Ananya Rao", email: "ananya.rao@enterprise.org" },
      "Monitoring Admin": { name: "Rohan Deshmukh", email: "rohan.d@enterprise.org" },
      "SuperAdmin": { name: "Vikram Mehta", email: "vikram.mehta@enterprise.org" }
    };
    const u = mapUser[role] || mapUser["User"];
    state.currentUserName = u.name;
    state.currentUserEmail = u.email;
    state.otpEmail = u.email;
    if (role === "User" && ["approvals", "users", "monitoring", "audit"].includes(state.view)) state.view = "overview";
    if (role === "Monitoring Admin" && ["approvals", "users", "audit"].includes(state.view)) state.view = "monitoring";
    render();
  }

  function toggleTheme() {
    state.theme = state.theme === "light" ? "dark" : "light";
    localStorage.setItem("vc_theme", state.theme);
    render();
  }

  function jumpToBookSlot(date, startTime) {
    if (date < TODAY) {
      toast("Past dates cannot be booked. Please select today or a future date.", "error");
      return;
    }
    state.bookForm.date = date;
    state.bookForm.selectedSlots = [startTime];
    state.view = "book";
    render();
  }

  function toggleBookSlot(slot) {
    const f = state.bookForm;
    if (hasOverlap(f.date, slot, addMins(slot, 60), true)) return;
    if (f.selectedSlots.includes(slot)) {
      f.selectedSlots = f.selectedSlots.filter(s => s !== slot);
    } else {
      f.selectedSlots = [...f.selectedSlots, slot].sort((a, b) => timeToMins(a) - timeToMins(b));
    }
    render();
  }

  function onBookDateChange(val) {
    if (val && val < TODAY) {
      toast("Past dates are not allowed. Resetting to today.", "error");
      state.bookForm.date = TODAY;
    } else {
      state.bookForm.date = val || TODAY;
    }
    state.bookForm.selectedSlots = state.bookForm.selectedSlots.filter(
      s => !hasOverlap(state.bookForm.date, s, addMins(s, 60), true)
    );
    render();
  }

  async function submitBookingRequest(e, bypassPendingPrompt = false) {
    if (e && e.preventDefault) e.preventDefault();
    const f = state.bookForm;
    if (!f.date || f.date < TODAY) {
      toast("Past dates cannot be booked. Please select today or a future date.", "error");
      return;
    }
    if (!f.selectedSlots || f.selectedSlots.length === 0) {
      toast("Please select at least one 1-hour slot.", "error");
      return;
    }
    const participants = Number(f.participants);
    if (!participants || participants < 1) {
      toast("Please enter a valid number of participants (minimum 1).", "error");
      return;
    }
    if (participants > 250) {
      toast("Maximum allowed participants is 250.", "error");
      return;
    }
    if (f.category === "Physical meeting" && participants > 50) {
      toast("Physical meeting limit is 50 participants.", "error");
      return;
    }
    if (participants > 100 && !isClientLinkOption(f.vcOption) && f.category !== "Zoho meet") {
      toast("For 101–250 participants, only Zoho meet is available.", "error");
      return;
    }
    if (f.vcOption === "Link Only" && f.category === "Physical meeting") {
      toast("Link Only option cannot be used with Physical meeting.", "error");
      return;
    }
    if (!f.title.trim()) {
      toast("Please enter a meeting subject.", "error");
      return;
    }

    const weeks = Math.max(1, Math.min(4, Number(f.repeatWeeks) || 1));
    if (!bypassPendingPrompt) {
      const pendingHits = [];
      for (let w = 0; w < weeks; w++) {
        const dStr = addDaysISO(f.date, w * 7);
        f.selectedSlots.forEach((slot) => {
          const endT = addMins(slot, 60);
          const ov = hasOverlap(dStr, slot, endT, false);
          if (ov && ov.status === "Pending") {
            pendingHits.push({ date: dStr, slot, endTime: endT, existingTitle: ov.title, bookedBy: ov.bookedBy });
          }
        });
      }
      if (pendingHits.length > 0) {
        state.pendingSlotConfirmModal = { hits: pendingHits };
        render();
        return;
      }
    }
    state.pendingSlotConfirmModal = null;

    // Ask User for OTP before booking, but NOT Admin (Admin already logged in via OTP)
    if (!isAdminRole() && !state.bookingOtpVerified) {
      state.otpMode = "booking";
      state.otpStep = "email";
      state.otpEmail = state.currentUserEmail || "";
      state.otpError = "";
      state.otpModal = true;
      render();
      return;
    }

    const ccEmails = parseCcList(f.ccEmails).join(", ");

    if (IS_LIVE_API) {
      try {
        const res = await apiCall("createBooking", {
          date: f.date,
          slots: f.selectedSlots,
          repeatWeeks: weeks,
          vcOption: f.category === "Physical meeting" ? "Physical" : f.vcOption,
          category: f.category,
          participants,
          clientLink: isClientLinkOption(f.vcOption) ? (f.clientLink || "").trim() : "",
          ccEmails,
          title: f.title.trim(),
          notes: f.notes.trim()
        });
        await loadBootstrap();
        toast(res.message || "Booking submitted.");
        f.title = "";
        f.notes = "";
        f.clientLink = "";
        f.ccEmails = "";
        f.repeatWeeks = 1;
        f.selectedSlots = [];
        state.selectedDate = f.date;
        state.view = "overview";
        render();
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }

    const targetDates = Array.from({ length: weeks }, (_, i) => addDaysISO(f.date, i * 7));
    const createdIds = [];
    let skippedConflicts = 0;
    const effVcOption = f.category === "Physical meeting" ? "Physical" : f.vcOption;
    const effClientLink = isClientLinkOption(effVcOption) ? (f.clientLink || "").trim() : "";

    targetDates.forEach((dStr) => {
      f.selectedSlots.forEach((slot) => {
        const endTime = addMins(slot, 60);
        if (hasOverlap(dStr, slot, endTime, true)) {
          skippedConflicts++;
          return;
        }
        const id = `#VC${dStr.replace(/-/g, "").slice(2)}${String(state.bookings.length + 1).padStart(2, "0")}`;
        createdIds.push(id);

        if (isAdminRole() && (f.category !== "Zoho meet" || isClientLinkOption(effVcOption))) {
          const meetLink = effClientLink || (f.category === "Gmeet" && !isClientLinkOption(effVcOption) ? randomMeetCode() : "");
          state.bookings.unshift({
            id, date: dStr, startTime: slot, endTime, title: f.title.trim(),
            category: f.category, meetLink, vcOption: effVcOption, participants, ccEmails,
            bookedBy: state.currentUserName, email: state.currentUserEmail, status: "Active", notes: f.notes.trim(), avReady: false, shiftedMins: 0
          });
          queueEmail(
            state.currentUserEmail,
            `Confirmed: ${f.title.trim()} [${f.category}]`,
            meetLink
              ? `Confirmed ${effVcOption} (${formatDateDMY(dStr)} ${format12h(slot)}). Link: ${meetLink}`
              : `Allotted ${effVcOption} (${participants} participants) on ${formatDateDMY(dStr)} ${format12h(slot)}.`,
            ccEmails
          );
          logAudit("BOOK_CONFIRM", id, `${effVcOption} · ${f.category} (${dStr} ${slot})`);
        } else {
          state.bookings.unshift({
            id, date: dStr, startTime: slot, endTime, title: f.title.trim(),
            category: f.category, meetLink: effClientLink, vcOption: effVcOption, participants, ccEmails,
            bookedBy: state.currentUserName, email: state.currentUserEmail, status: "Pending", notes: f.notes.trim(), avReady: false, shiftedMins: 0
          });
          logAudit("BOOK_REQUEST", id, `${effVcOption} · ${f.category} (${dStr} ${slot})`);
        }
      });
    });

    if (createdIds.length === 0) {
      toast("All selected slot(s) are occupied. Please choose different slot(s).", "error");
      return;
    }

    if (isAdminRole() && f.category === "Zoho meet" && !isClientLinkOption(effVcOption) && createdIds.length === 1) {
      openApproveModal(createdIds[0]);
      return;
    }

    const skipNote = skippedConflicts > 0 ? ` (${skippedConflicts} conflicting slot(s) skipped)` : "";
    toast(
      isAdminRole() && (f.category !== "Zoho meet" || isClientLinkOption(effVcOption))
        ? `Confirmed ${createdIds.length} slot(s) (${createdIds.join(", ")})${skipNote}.`
        : `Submitted ${createdIds.length} request(s) (${createdIds.join(", ")}) to Pending queue${skipNote}.`
    );

    f.title = "";
    f.notes = "";
    f.clientLink = "";
    f.ccEmails = "";
    f.repeatWeeks = 1;
    f.selectedSlots = [];
    state.selectedDate = f.date;
    state.view = "overview";
    render();
  }

  function openApproveModal(id) {
    const b = state.bookings.find(x => x.id === id);
    if (!b) return;
    state.approveModal = {
      id: b.id,
      date: b.date,
      startTime: b.startTime,
      vcOption: b.category === "Physical meeting" ? "Physical meeting" : b.vcOption,
      participants: b.participants || 25,
      category: b.category,
      ccEmails: b.ccEmails || "",
      zohoLink: b.meetLink || "",
      adminNote: ""
    };
    render();
  }

  async function confirmApproval(e) {
    e.preventDefault();
    const m = state.approveModal;
    const b = state.bookings.find(x => x.id === m.id);
    if (!b) return;

    if (m.date < TODAY) {
      toast("Cannot confirm a booking on a past date.", "error");
      return;
    }
    const p = Number(m.participants);
    if (!p || p < 1 || p > 250) {
      toast("Participants must be between 1 and 250.", "error");
      return;
    }
    if (m.category === "Physical meeting" && p > 50) {
      toast("Physical meeting limit is 50 participants.", "error");
      return;
    }
    if (p > 100 && m.category !== "Zoho meet") {
      toast("For 101–250 participants, only Zoho meet is available.", "error");
      return;
    }
    if (m.category === "Zoho meet" && !isClientLinkOption(m.vcOption) && !m.zohoLink.trim()) {
      toast("Please enter the Zoho Meet link before confirming.", "error");
      return;
    }

    if (IS_LIVE_API) {
      try {
        const res = await apiCall("approveBooking", {
          id: m.id,
          date: m.date,
          startTime: m.startTime,
          vcOption: m.vcOption,
          participants: p,
          category: m.category,
          ccEmails: parseCcList(m.ccEmails).join(", "),
          zohoLink: m.zohoLink.trim(),
          adminNote: m.adminNote.trim()
        });
        state.approveModal = null;
        await loadBootstrap();
        toast(res.message || `Approved ${m.id}`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }

    const newEnd = addMins(m.startTime, 60);
    const conflict = hasOverlap(m.date, m.startTime, newEnd, true, b.id);
    if (conflict) {
      toast(`Slot conflict on ${formatDateDMY(m.date)} ${format12h(m.startTime)} with "${conflict.title}".`, "error");
      return;
    }

    const slotEdited = (b.date !== m.date || b.startTime !== m.startTime || b.vcOption !== m.vcOption);
    b.date = m.date;
    b.startTime = m.startTime;
    b.endTime = newEnd;
    b.vcOption = m.vcOption;
    b.participants = p;
    b.category = m.category;
    b.ccEmails = parseCcList(m.ccEmails).join(", ");
    b.status = "Active";

    if (m.category === "Physical meeting") {
      b.meetLink = "";
      queueEmail(
        b.email,
        `Approved: ${b.title} [Physical meeting]`,
        `${slotEdited ? "Admin updated your slot & approved. " : ""}Physical VC Hall confirmed for ${formatDateDMY(b.date)} (${format12h(b.startTime)}–${format12h(b.endTime)}). ${b.participants} pax.`,
        b.ccEmails
      );
      toast(`Approved ${b.id} and notified ${b.email}.`);
    } else if (isClientLinkOption(b.vcOption)) {
      b.meetLink = m.zohoLink.trim() || b.meetLink || "";
      queueEmail(
        b.email,
        `Approved: ${b.title} [${b.vcOption}]`,
        `${slotEdited ? "Admin updated your slot & approved. " : ""}Confirmed ${formatDateDMY(b.date)} (${format12h(b.startTime)}–${format12h(b.endTime)}). ${b.vcOption} · ${b.participants} pax.${b.meetLink ? ` Client Link: ${b.meetLink}` : " (Client link can be added later)"}`,
        b.ccEmails
      );
      toast(`Approved ${b.id} (${b.vcOption}) and notified ${b.email}.`);
    } else if (m.category === "Gmeet") {
      b.meetLink = randomMeetCode();
      queueEmail(
        b.email,
        `Approved & Gmeet Calendar Invite: ${b.title}`,
        `${slotEdited ? "Admin updated your slot & approved. " : ""}Google Calendar event created for ${formatDateDMY(b.date)} (${format12h(b.startTime)}–${format12h(b.endTime)}). Option: ${b.vcOption} · ${b.participants} pax. Gmeet: ${b.meetLink}${m.adminNote ? ` | Note: ${m.adminNote}` : ""}`,
        b.ccEmails
      );
      toast(`Approved ${b.id}! Calendar event + Gmeet link sent to ${b.email}.`);
    } else {
      b.meetLink = m.zohoLink.trim();
      queueEmail(
        b.email,
        `Approved: ${b.title} [Zoho meet]`,
        `${slotEdited ? "Admin updated your slot & approved. " : ""}Confirmed ${formatDateDMY(b.date)} (${format12h(b.startTime)}–${format12h(b.endTime)}). Option: ${b.vcOption} · ${b.participants} pax. Zoho Link: ${b.meetLink}${m.adminNote ? ` | Note: ${m.adminNote}` : ""}`,
        b.ccEmails
      );
      toast(`Approved ${b.id} with Zoho Meet link and emailed ${b.email}.`);
    }

    logAudit("BOOK_CONFIRM", b.id, `${b.category} · ${b.vcOption} (${b.date} ${b.startTime})`);
    state.approveModal = null;
    state.selectedDate = b.date;
    render();
  }

  function openRejectModal(id) {
    const b = state.bookings.find(x => x.id === id);
    if (!b) return;
    const baseDate = b.date < TODAY ? TODAY : b.date;
    const nextOpen = BASE_SLOTS.find(s => !hasOverlap(baseDate, s, addMins(s, 60), true));
    state.rejectModal = {
      id,
      suggestedDate: baseDate,
      suggestedTime: nextOpen || "17:00",
      ccEmails: b.ccEmails || "",
      reason: "Requested slot is unavailable."
    };
    render();
  }

  async function confirmReject(e) {
    e.preventDefault();
    const r = state.rejectModal;
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("rejectBooking", {
          id: r.id,
          suggestedDate: r.suggestedDate,
          suggestedTime: r.suggestedTime,
          ccEmails: parseCcList(r.ccEmails).join(", "),
          reason: r.reason.trim()
        });
        state.rejectModal = null;
        await loadBootstrap();
        toast(res.message || `Rejected ${r.id}.`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }

    const b = state.bookings.find(x => x.id === r.id);
    if (!b) return;
    b.status = "Rejected";
    queueEmail(
      b.email,
      `Not Allotted — Revised Time Suggested: ${b.title}`,
      `Your request for ${formatDateDMY(b.date)} (${format12h(b.startTime)}–${format12h(b.endTime)}) could not be allotted (${r.reason}). Revised time: ${formatDateDMY(r.suggestedDate)} at ${format12h(r.suggestedTime)}.`,
      r.ccEmails
    );
    logAudit("BOOK_REJECT", b.id, r.reason);
    state.rejectModal = null;
    toast(`Rejected ${b.id}. Revised-time email sent to ${b.email}.`);
    render();
  }

  async function adminCancelBooking(id) {
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("cancelBooking", { id });
        await loadBootstrap();
        toast(res.message || `Cancelled ${id}.`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }
    const b = state.bookings.find(x => x.id === id);
    if (!b) return;
    b.status = "Cancelled";
    queueEmail(b.email, `Cancelled by Admin: ${b.title}`, `Your booking on ${formatDateDMY(b.date)} (${format12h(b.startTime)}) was cancelled by Admin. Slot released.`, b.ccEmails || "");
    logAudit("BOOK_CANCEL", b.id, `Cancelled by ${state.role}`);
    toast(`Cancelled ${b.id}. Slot ${format12h(b.startTime)} released.`);
    render();
  }

  async function userCancelOwnBooking(id) {
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("cancelBooking", { id });
        await loadBootstrap();
        toast(res.message || `Cancelled ${id}.`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }
    const b = state.bookings.find(x => x.id === id);
    if (!b) return;
    if (b.email.toLowerCase() !== state.currentUserEmail.toLowerCase()) {
      toast("You can only cancel your own bookings.", "error");
      return;
    }
    b.status = "Cancelled";
    queueEmail(b.email, `Self-Cancelled: ${b.title}`, `You cancelled your booking ${b.id} on ${formatDateDMY(b.date)} (${format12h(b.startTime)}). Slot released.`, b.ccEmails || "");
    logAudit("USER_SELF_CANCEL", b.id, `Cancelled by ${b.email}`);
    toast(`Cancelled ${b.id}. Slot ${format12h(b.startTime)} released.`);
    render();
  }

  function openExtendModal(id) {
    state.extendModal = { id, extraMins: 30 };
    render();
  }

  async function confirmExtend(e) {
    e.preventDefault();
    const ex = state.extendModal;
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("extendMeeting", { id: ex.id, extraMins: Number(ex.extraMins) });
        state.extendModal = null;
        await loadBootstrap();
        toast(res.message || `Extended ${ex.id}.`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }

    const target = state.bookings.find(x => x.id === ex.id);
    if (!target) return;
    const delta = Number(ex.extraMins);
    const oldEnd = timeToMins(target.endTime);
    target.endTime = addMins(target.endTime, delta);
    target.shiftedMins = (target.shiftedMins || 0) + delta;

    const affected = state.bookings.filter(b =>
      b.id !== target.id && b.date === target.date && (b.status === "Active" || b.status === "Pending") && timeToMins(b.startTime) >= oldEnd
    );
    affected.forEach(b => {
      const prev = `${format12h(b.startTime)}–${format12h(b.endTime)}`;
      b.startTime = addMins(b.startTime, delta);
      b.endTime = addMins(b.endTime, delta);
      b.shiftedMins = (b.shiftedMins || 0) + delta;
      queueEmail(b.email, `Schedule Extended (+${delta} min): ${b.title}`, `Live meeting extended by Admin. Your slot shifted from ${prev} to ${format12h(b.startTime)}–${format12h(b.endTime)}.`, b.ccEmails || "");
    });

    queueEmail(target.email, `Live Meeting Extended (+${delta} min): ${target.title}`, `New end time: ${format12h(target.endTime)}.`, target.ccEmails || "");
    logAudit("EXTEND_LIVE", target.id, `+${delta}m (${affected.length} shifted)`);
    state.extendModal = null;
    toast(`Extended live meeting +${delta}m. ${affected.length} later booking(s) shifted & users notified.`);
    render();
  }

  async function toggleAvReady(id) {
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("toggleAvReady", { id });
        await loadBootstrap();
        toast(res.message || "AV readiness updated.");
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }
    const b = state.bookings.find(x => x.id === id);
    if (!b) return;
    b.avReady = !b.avReady;
    logAudit("AV_READY_TOGGLE", b.id, b.avReady ? "Marked AV Ready" : "Unmarked AV Ready");
    render();
  }

  async function onboardUser(e) {
    e.preventDefault();
    const f = e.target;
    const name = f.name.value.trim();
    const email = f.email.value.trim().toLowerCase();
    const dept = f.dept.value.trim() || "General";
    const role = f.role.value;
    if (!name || !email) return;

    if (IS_LIVE_API) {
      try {
        const res = await apiCall("onboardUser", { name, email, dept, role });
        f.reset();
        await loadBootstrap();
        toast(res.message || `Onboarded ${name}.`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }

    if (state.users.some(u => u.email === email)) { toast("Email already onboarded.", "error"); return; }
    const nextNum = state.users.reduce((max, u) => Math.max(max, parseInt(u.id.replace(/\D/g, ""), 10) || 0), 0) + 1;
    const id = `U-${String(nextNum).padStart(2, "0")}`;
    state.users.push({ id, name, email, dept, role, status: "Active" });
    logAudit("USER_ONBOARD", id, `${name} (${email}, ${role})`);
    f.reset();
    toast(`Onboarded ${name} (${role}) for OTP login.`);
    render();
  }

  async function bulkOnboardUsers(e) {
    e.preventDefault();
    const lines = (state.bulkUsersText || "").split(/\r?\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length === 0) {
      toast("Paste at least one user line (Name, email, Dept) or email.", "error");
      return;
    }

    if (IS_LIVE_API) {
      try {
        const res = await apiCall("bulkOnboardUsers", { lines });
        state.bulkUsersText = "";
        await loadBootstrap();
        toast(res.message || "Bulk onboarding completed.");
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }

    let added = 0;
    let skipped = 0;
    lines.forEach(line => {
      const parts = line.split(",").map(p => p.trim());
      let name = "", email = "", dept = "General";
      if (parts.length === 1 && parts[0].includes("@")) {
        email = parts[0].toLowerCase();
        name = email.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      } else if (parts.length >= 2) {
        name = parts[0];
        email = parts[1].toLowerCase();
        dept = parts[2] || "General";
      }
      if (!email || !email.includes("@") || state.users.some(u => u.email.toLowerCase() === email)) {
        skipped++;
        return;
      }
      const nextNum = state.users.reduce((max, u) => Math.max(max, parseInt(u.id.replace(/\D/g, ""), 10) || 0), 0) + 1;
      state.users.push({ id: `U-${String(nextNum).padStart(2, "0")}`, name: name || email, email, dept, role: "User", status: "Active" });
      added++;
    });
    if (added > 0) logAudit("USER_BULK_ONBOARD", `${added} users`, `Skipped ${skipped}`);
    state.bulkUsersText = "";
    toast(`Bulk onboarded ${added} user(s)${skipped ? ` (${skipped} skipped/duplicate)` : ""}.`, added > 0 ? "success" : "error");
    render();
  }

  function canManageTargetUser(u) {
    if (state.role === "SuperAdmin") return true;
    if (state.role === "VC Admin") return u.role === "User";
    return false;
  }

  function openEditUserModal(id) {
    const u = state.users.find(x => x.id === id);
    if (!u || !canManageTargetUser(u)) {
      toast("Only SuperAdmin can edit admin accounts.", "error");
      return;
    }
    state.editUserModal = { id: u.id, name: u.name, email: u.email, dept: u.dept || "General", role: u.role, status: u.status };
    render();
  }

  async function saveEditUser(e) {
    e.preventDefault();
    const m = state.editUserModal;
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("editUser", m);
        state.editUserModal = null;
        await loadBootstrap();
        toast(res.message || `Updated user ${m.name}.`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }

    const u = state.users.find(x => x.id === m.id);
    if (!u) return;
    const email = m.email.trim().toLowerCase();
    if (!m.name.trim() || !email) return;
    if (state.users.some(x => x.id !== u.id && x.email.toLowerCase() === email)) {
      toast("Another user already uses this email.", "error");
      return;
    }
    u.name = m.name.trim();
    u.email = email;
    u.dept = m.dept.trim() || "General";
    if (state.role === "SuperAdmin") u.role = m.role;
    u.status = m.status;
    state.editUserModal = null;
    logAudit("USER_EDIT", u.id, `${u.name} (${u.email}, ${u.role}, ${u.status})`);
    toast(`Updated user ${u.name}.`);
    render();
  }

  async function toggleUserStatus(id) {
    const u = state.users.find(x => x.id === id);
    if (!u || !canManageTargetUser(u)) return;
    const nextStatus = u.status === "Active" ? "Suspended" : "Active";
    if (IS_LIVE_API) {
      try {
        await apiCall("editUser", { id: u.id, name: u.name, email: u.email, dept: u.dept, role: u.role, status: nextStatus });
        await loadBootstrap();
        toast(`${u.name} is now ${nextStatus}.`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }
    u.status = nextStatus;
    logAudit("USER_EDIT", u.id, `Status -> ${nextStatus}`);
    render();
  }

  function openDeleteUserModal(id) {
    const u = state.users.find(x => x.id === id);
    if (!u) return;
    if (!canManageTargetUser(u)) {
      toast("Only SuperAdmin can delete admin accounts.", "error");
      return;
    }
    if (u.email.toLowerCase() === state.currentUserEmail.toLowerCase()) {
      toast("You cannot delete your own active account.", "error");
      return;
    }
    state.deleteUserModal = { id: u.id, name: u.name, email: u.email, role: u.role };
    render();
  }

  async function confirmDeleteUser() {
    const d = state.deleteUserModal;
    if (!d) return;
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("deleteUser", { id: d.id });
        state.deleteUserModal = null;
        await loadBootstrap();
        toast(res.message || `Deleted ${d.name}.`);
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }
    state.users = state.users.filter(u => u.id !== d.id);
    logAudit("USER_DELETE", d.id, `${d.name} (${d.email})`);
    state.deleteUserModal = null;
    toast(`Deleted user ${d.name} (${d.email}).`);
    render();
  }

  async function sendOtp() {
    const isRoleLogin = state.otpMode === "login";
    let email = "";
    let role = "";

    if (isRoleLogin) {
      role = document.getElementById("login-role")?.value || state.loginRole || "SuperAdmin";
      state.loginRole = role;
    } else {
      const el = document.getElementById("otp-email");
      email = (el ? el.value : state.otpEmail).trim().toLowerCase();
      state.otpEmail = email;
      if (!email || !email.includes("@")) {
        state.otpError = "Please enter a valid work email.";
        render();
        return;
      }
    }

    if (IS_LIVE_API) {
      try {
        const res = await apiCall("requestOtp", isRoleLogin ? { role } : { email });
        state.otpError = "";
        if (res.email) state.otpEmail = res.email;
        if (res.authMethod === "password") {
          state.otpStep = "password";
          toast("VC Admin detected. Enter your password.");
        } else {
          state.otpStep = "code";
          toast(`6-digit OTP sent to ${state.otpEmail}.`);
        }
        render();
      } catch (err) {
        state.otpError = err.message;
        render();
      }
      return;
    }

    const user = isRoleLogin
      ? state.users.find(u => u.role === role && u.status === "Active")
      : state.users.find(u => u.email === email);

    if (!user) {
      state.otpError = isRoleLogin
        ? `No active account found for role: ${role}.`
        : "Email is not registered. Please contact VC Admin to register your email.";
      render();
      return;
    }
    if (user.status !== "Active") { state.otpError = "Account is Suspended."; render(); return; }
    state.otpEmail = user.email;
    state.otpError = "";
    if (user.role === "VC Admin") {
      state.otpStep = "password";
      render();
      return;
    }
    state.otpCode = String(Math.floor(100000 + Math.random() * 900000));
    state.otpStep = "code";
    queueEmail(user.email, `Login OTP: ${state.otpCode}`, `Your one-time login code for VC Hall booking Portal is ${state.otpCode}.`);
    render();
  }

  async function verifyPassword() {
    const password = (document.getElementById("otp-password")?.value || "");
    if (!password) { state.otpError = "Please enter VC Admin password."; render(); return; }
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("verifyPassword", { email: state.otpEmail, password });
        const wasBooking = state.otpMode === "booking";
        state.token = res.token;
        state.isAuthenticated = true;
        state.role = res.user.role;
        state.currentUserName = res.user.name;
        state.currentUserEmail = res.user.email;
        state.otpModal = false;
        state.otpStep = "email";
        state.otpError = "";
        localStorage.setItem("vc_portal_session", JSON.stringify({ token: res.token, user: res.user }));
        await loadBootstrap();
        if (wasBooking) {
          state.bookingOtpVerified = true;
          await submitBookingRequest(null, true);
        } else {
          toast(`Signed in as ${res.user.name} (${res.user.role})`);
        }
      } catch (err) {
        state.otpError = err.message;
        render();
      }
      return;
    }

    if (password !== "VCAdmin@2026") { state.otpError = "Incorrect VC Admin password."; render(); return; }
    const user = state.users.find(u => u.email === state.otpEmail);
    state.otpModal = false;
    state.otpStep = "email";
    if (user) {
      state.isAuthenticated = true;
      state.role = user.role;
      state.currentUserName = user.name;
      state.currentUserEmail = user.email;
      toast(`Signed in as ${user.name} (${user.role})`);
    }
    render();
  }

  async function verifyOtp() {
    const entered = (document.getElementById("otp-code")?.value || "").trim();
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("verifyOtp", { email: state.otpEmail, otp: entered });
        const wasBooking = state.otpMode === "booking";
        state.token = res.token;
        state.isAuthenticated = true;
        state.role = res.user.role;
        state.currentUserName = res.user.name;
        state.currentUserEmail = res.user.email;
        state.otpModal = false;
        state.otpStep = "email";
        state.otpError = "";
        localStorage.setItem("vc_portal_session", JSON.stringify({ token: res.token, user: res.user }));
        await loadBootstrap();
        if (wasBooking) {
          state.bookingOtpVerified = true;
          await submitBookingRequest(null, true);
        } else {
          toast(`Signed in as ${res.user.name} (${res.user.role})`);
        }
      } catch (err) {
        state.otpError = err.message;
        render();
      }
      return;
    }

    if (entered !== state.otpCode) { state.otpError = "Incorrect OTP. Please retry."; render(); return; }
    const user = state.users.find(u => u.email === state.otpEmail);
    const wasBooking = state.otpMode === "booking";
    state.otpModal = false;
    state.otpStep = "email";
    if (user) {
      state.isAuthenticated = true;
      state.role = user.role;
      state.currentUserName = user.name;
      state.currentUserEmail = user.email;
      if (wasBooking) {
        state.bookingOtpVerified = true;
        await submitBookingRequest(null, true);
        return;
      }
      toast(`Signed in as ${user.name} (${user.role})`);
    }
    render();
  }

  function exportHistoryCsv() {
    const q = state.historySearch.toLowerCase();
    const filtered = state.bookings.filter(b => {
      const mf = state.historyFilter === "All" || b.category === state.historyFilter || b.vcOption === state.historyFilter || b.status === state.historyFilter;
      const mq = !q || b.title.toLowerCase().includes(q) || b.bookedBy.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
      return mf && mq;
    });
    const esc = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
    const header = ["Booking ID", "Date", "Start", "End", "VC Option", "Category", "Participants", "Subject", "Host", "Status", "CC Emails", "Meeting Link"];
    const rows = filtered.map(b => [
      b.id, formatDateDMY(b.date), format12h(b.startTime), format12h(b.endTime),
      b.vcOption, b.category, b.participants, b.title, b.bookedBy, b.status,
      b.ccEmails || "", canViewMeetingLink(b) ? (b.meetLink || "") : "Restricted"
    ].map(esc).join(","));
    const csv = [header.map(esc).join(","), ...rows].join("\r\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vc-hall-bookings-${TODAY}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast(`Exported ${filtered.length} booking(s) to CSV.`);
  }

  function toggleDisplayMode(enable) {
    state.displayMode = enable;
    if (enable) {
      window.location.hash = "display";
      if (IS_LIVE_API) loadPublicDisplay();
    } else {
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
    render();
  }

  function toggleBrowserFullscreen() {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => toast("Browser fullscreen unavailable; display view is active.", "error"));
    } else {
      document.exitFullscreen().catch(() => {});
    }
  }

  function appendCcEmail(email, targetObj) {
    const existing = parseCcList(targetObj.ccEmails);
    if (!existing.includes(email.toLowerCase())) {
      existing.push(email.toLowerCase());
    }
    targetObj.ccEmails = existing.join(", ");
    render();
  }

  // --- UI Helpers ---
  function statusBadge(status) {
    const styles = {
      Active: "bg-[#19C39C] text-white",
      Completed: "bg-[#64748B] text-white",
      Pending: "bg-[#F59E0B] text-white",
      Rejected: "bg-[#EF4444] text-white",
      Cancelled: "bg-[#94A3B8] text-white"
    };
    return `<span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || 'bg-slate-500 text-white'}">${escapeHtml(status)}</span>`;
  }

  function formatShareInvite(b) {
    return [
      `Meeting: ${b.title}`,
      `Date: ${formatDateDMY(b.date)}`,
      `Time: ${format12h(b.startTime)} – ${format12h(b.endTime)}`,
      `Mode: ${b.vcOption} (${b.category})`,
      b.meetLink ? `Join Link: ${b.meetLink}` : `Venue: VC Hall (In-Person)`
    ].join("\n");
  }

  function copyInviteMessage(id) {
    const b = state.bookings.find(x => x.id === id);
    if (!b) return;
    const text = formatShareInvite(b);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => toast("Invite message copied for WhatsApp / Email!")).catch(() => toast("Copy failed; select text manually.", "error"));
    } else {
      toast("Clipboard unavailable in this browser.", "error");
    }
  }

  function openLinkModal(id) {
    const b = state.bookings.find(x => x.id === id);
    if (!b) return;
    state.linkModal = { id: b.id, title: b.title, meetLink: b.meetLink || "" };
    render();
  }

  async function saveClientLink(e) {
    e.preventDefault();
    const lm = state.linkModal;
    if (!lm) return;
    const meetLink = (lm.meetLink || "").trim();
    if (IS_LIVE_API) {
      try {
        const res = await apiCall("updateClientLink", { id: lm.id, meetLink });
        state.linkModal = null;
        await loadBootstrap();
        toast(res.message || "Client meeting link updated.");
      } catch (err) {
        toast(err.message, "error");
      }
      return;
    }
    const b = state.bookings.find(x => x.id === lm.id);
    if (b) {
      b.meetLink = meetLink;
      logAudit("CLIENT_LINK_UPDATE", b.id, meetLink || "Cleared");
    }
    state.linkModal = null;
    toast(`Client meeting link updated for ${lm.id}.`);
    render();
  }

  function renderLinkDisplay(b) {
    if (b.category === "Physical meeting") return "";
    const isOwner = String(b.email || "").toLowerCase() === state.currentUserEmail.toLowerCase();
    const canEditClientLink = isClientLinkOption(b.vcOption) && (isAdminRole() || isOwner) && (b.status === "Pending" || b.status === "Active");

    if (b.status !== "Active" && b.status !== "Completed") {
      if (canEditClientLink) {
        return `
          <div class="flex flex-wrap items-center gap-2 mt-0.5">
            ${b.meetLink ? `<span class="text-xs text-[var(--text-id)] truncate font-medium">${escapeHtml(b.meetLink)}</span>` : `<span class="text-xs text-[var(--text-muted)]">Client link pending</span>`}
            <button type="button" onclick="VC.openLinkModal('${b.id}')" class="px-2 py-0.5 rounded-full text-[11px] font-semibold border border-[#5B6DF6]/40 text-[#5B6DF6] hover:bg-[var(--bg-hover)]">
              ${b.meetLink ? "✏ Edit Link" : "🔗 Add Link"}
            </button>
          </div>
        `;
      }
      return "";
    }
    if (!canViewMeetingLink(b)) {
      return `<div class="text-xs text-[var(--text-muted)] mt-0.5">🔒 Meeting link visible to host only</div>`;
    }
    if (!b.meetLink && !canEditClientLink) return "";
    return `
      <div class="flex flex-wrap items-center gap-2 mt-0.5">
        ${b.meetLink ? `<span class="text-xs text-[var(--text-id)] truncate font-medium">${escapeHtml(b.meetLink)}</span>` : `<span class="text-xs text-[var(--text-muted)]">Client link not added yet</span>`}
        ${b.meetLink ? `<button type="button" onclick="VC.copyInviteMessage('${b.id}')" class="px-2 py-0.5 rounded-full text-[11px] font-semibold border border-[#009AA8]/40 text-[var(--text-id)] hover:bg-[var(--bg-hover)]">📋 Copy Invite</button>` : ""}
        ${canEditClientLink ? `<button type="button" onclick="VC.openLinkModal('${b.id}')" class="px-2 py-0.5 rounded-full text-[11px] font-semibold border border-[#5B6DF6]/40 text-[#5B6DF6] hover:bg-[var(--bg-hover)]">${b.meetLink ? "✏ Edit Link" : "🔗 Add Link"}</button>` : ""}
      </div>
    `;
  }

  function renderLoginScreen() {
    return `
      <div class="min-h-screen flex items-center justify-center p-5" style="background: var(--bg-page); color: var(--text-main)">
        <div class="w-full max-w-md space-y-5">
          <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-3xl overflow-hidden shadow-lg">
            <div class="grad-banner px-6 py-6 text-white flex items-center justify-between">
              <div>
                <h1 class="text-xl font-bold">${escapeHtml(CFG.PORTAL_TITLE || "VC Hall booking Portal")}</h1>
                <p class="text-sm text-white/90 mt-0.5">OTP-Only Login for Onboarded Users</p>
              </div>
              <button onclick="toggleTheme()" class="px-3 py-1.5 rounded-full bg-white/20 text-xs font-semibold">
                ${state.theme === "dark" ? "☀ Light" : "🌙 Dark"}
              </button>
            </div>
            <div class="p-6 space-y-4 text-sm">
              ${state.otpStep === "email" ? `
                <div>
                  <label class="font-semibold block mb-2">Work Email</label>
                  <input id="otp-email" type="email" value="${escapeHtml(state.otpEmail)}" placeholder="name@organization.org" class="ui-field w-full px-4 py-2.5 rounded-full border" />
                </div>
                ${state.otpError ? `<div class="text-[#EF4444] font-medium">${escapeHtml(state.otpError)}</div>` : ""}
                <button onclick="VC.sendOtp()" class="w-full grad-cta text-white py-3 rounded-full font-semibold">Send 6-Digit OTP</button>
              ` : `
                <div class="p-3 rounded-xl bg-[#6366F1]/15">Enter the 6-digit OTP sent to <strong>${escapeHtml(state.otpEmail)}</strong>.</div>
                <input id="otp-code" type="text" maxlength="6" placeholder="6-digit OTP" class="ui-field w-full px-4 py-2.5 rounded-full font-mono tracking-widest border" />
                ${state.otpError ? `<div class="text-[#EF4444] font-medium">${escapeHtml(state.otpError)}</div>` : ""}
                <div class="flex gap-2">
                  <button onclick="VC.backToEmail()" class="px-4 py-2.5 rounded-full border border-[var(--border-input)]">Back</button>
                  <button onclick="VC.verifyOtp()" class="flex-1 grad-cta text-white py-2.5 rounded-full font-semibold">Verify & Sign In</button>
                </div>
              `}
            </div>
          </div>

          <div class="text-center">
            <button onclick="VC.toggleDisplayMode(true)" class="px-5 py-2.5 rounded-full border border-[#009AA8]/40 bg-[var(--bg-card)] text-[var(--text-id)] text-sm font-semibold hover:bg-[var(--bg-hover)]">
              📺 Open Public VC Display (No Login)
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderTopHeader() {
    const topLinks = [
      { id: "overview", label: "Dashboard" },
      { id: "book", label: isAdminRole() ? "Book VC Hall" : "Request Booking" },
      { id: "history", label: "Meeting History" }
    ];
    return `
      <header class="grad-topbar border-b border-[var(--border-ui)] sticky top-0 z-30">
        <div class="h-16 px-5 sm:px-7 flex items-center justify-between gap-4">
          <div class="flex items-center gap-6 min-w-0">
            <button onclick="VC.toggleMobileMenu()"
              class="md:hidden px-3 py-1.5 rounded-lg border border-[var(--border-input)] bg-[var(--bg-card)] text-[var(--text-main)] text-sm font-medium">
              Menu
            </button>
            <div class="flex items-center gap-3 shrink-0">
              <div class="w-9 h-9 rounded-xl grad-pill text-white flex items-center justify-center text-sm font-bold shadow-sm">VC</div>
              <h1 class="text-base sm:text-lg font-bold tracking-tight truncate" style="color: var(--topbar-text)">${escapeHtml(CFG.PORTAL_TITLE || "VC Hall booking Portal")}</h1>
            </div>
            <nav class="hidden lg:flex items-center gap-6">
              ${topLinks.map(l => `
                <button onclick="VC.setView('${l.id}')"
                  class="text-sm font-medium py-5 border-b-2 transition ${state.view === l.id ? 'border-[#5B6DF6] font-semibold text-[var(--text-main)]' : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text-main)]'}">
                  ${l.label}
                </button>
              `).join("")}
            </nav>
          </div>

          <div class="flex items-center gap-2.5 shrink-0">
            <button onclick="VC.toggleDisplayMode(true)" title="Open No-Login Full-Screen VC Display"
              class="px-3 py-1.5 rounded-full text-sm font-semibold border border-[#009AA8]/40 bg-[var(--bg-card)] text-[var(--text-id)] hover:bg-[var(--bg-hover)]">
              📺 VC Display
            </button>
            <button onclick="VC.toggleTheme()" title="Toggle Light / Dark Mode"
              class="px-3 py-1.5 rounded-full text-sm font-medium border border-[var(--border-input)] bg-[var(--bg-card)] text-[var(--text-main)] hover:opacity-90">
              ${state.theme === "dark" ? "☀ Light" : "🌙 Dark"}
            </button>
            ${state.isAuthenticated ? `
              <button onclick="VC.signOut()" class="px-3.5 py-1.5 rounded-full text-sm font-semibold border border-[var(--border-input)] bg-[var(--bg-card)] text-[var(--text-main)]">
                Sign Out
              </button>
            ` : `
              <button onclick="VC.openOtpModal('login')" title="Login (OTP / VC Admin Password)"
                class="px-4 py-1.5 rounded-full bg-[var(--bg-card)] border border-[var(--border-input)] flex items-center justify-center text-sm font-semibold text-[#5B6DF6] hover:opacity-90">
                🔑 Login
              </button>
            `}
          </div>
        </div>
      </header>
    `;
  }

  function renderSidebar() {
    const pendingCount = state.bookings.filter(b => b.status === "Pending").length;
    const mailCount = visibleEmails().length;
    const items = [
      { id: "book", label: isAdminRole() ? "Book VC Hall" : "Request Booking", icon: "🔍" },
      { id: "overview", label: "Overview", icon: "⊞" },
      { id: "history", label: "Meeting History", icon: "🎫" }
    ];
    if (isAdminRole()) {
      items.push({ id: "approvals", label: `Approvals (${pendingCount})`, icon: "✓" });
      items.push({ id: "users", label: "Onboard Users", icon: "👥" });
    }
    if (state.isAuthenticated && state.role !== "User") {
      items.push({ id: "monitoring", label: "Live & AV Monitor", icon: "📡" });
    }
    if (state.role === "SuperAdmin") {
      items.push({ id: "audit", label: `Audit Logs (${state.auditLogs.length})`, icon: "🛡" });
    }
    if (isAdminRole()) {
      items.push({ id: "mail", label: `Mail Outbox (${mailCount})`, icon: "✉" });
    }
    items.push({ id: "learn", label: "Learn This Portal", icon: "📖" });

    return `
      <aside class="${state.mobileMenu ? 'fixed inset-y-16 left-0 z-40 block' : 'hidden'} md:block w-64 shrink-0 p-5 flex flex-col justify-between border-r border-[var(--border-sidebar)]" style="background: var(--bg-sidebar)">
        <div class="space-y-2">
          ${items.map(it => {
            const active = state.view === it.id;
            return `
              <button onclick="VC.setView('${it.id}')"
                class="w-full flex items-center gap-3 px-4 py-3 rounded-full text-sm font-medium transition text-left
                  ${active ? 'grad-pill text-white shadow-sm' : 'text-[var(--text-main)] hover:bg-[var(--bg-card)]/70'}">
                <span class="text-sm opacity-90">${it.icon}</span>
                <span class="truncate">${it.label}</span>
              </button>
            `;
          }).join("")}

          <div class="pt-6 mt-6 border-t border-[var(--border-ui)]">
            <div class="px-3 pb-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">My Account</div>
            <div class="px-4 py-2 text-sm text-[var(--text-main)]">
              <div class="font-medium truncate">👤 ${escapeHtml(state.currentUserName)}</div>
              <div class="text-xs text-[var(--text-muted)] truncate pl-5">${escapeHtml(state.role)}</div>
            </div>
          </div>
        </div>
      </aside>
    `;
  }

  function renderOverview() {
    const m = getMetrics();
    const dayBookings = activeBookingsOn(state.selectedDate);
    const pendingList = state.bookings.filter(b => b.status === "Pending");
    const isToday = state.selectedDate === TODAY;
    const isPastDate = state.selectedDate < TODAY;

    const year = state.calYear;
    const month = state.calMonth;
    const monthName = new Date(year, month, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let cells = "";
    for (let i = 0; i < firstDay; i++) cells += `<div class="h-9"></div>`;
    for (let day = 1; day <= daysInMonth; day++) {
      const dStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const hasB = activeBookingsOn(dStr).length > 0;
      const sel = state.selectedDate === dStr;
      const tod = dStr === TODAY;
      const past = dStr < TODAY;
      cells += `
        <button onclick="VC.selectDate('${dStr}')"
          class="h-9 rounded-lg flex flex-col items-center justify-center text-sm tabular-nums transition
            ${sel ? 'grad-pill text-white font-semibold' : tod ? 'border border-[#009AA8] text-[var(--text-id)] font-semibold' : past ? 'text-[var(--text-muted)]/60 hover:bg-[var(--bg-hover)]' : 'hover:bg-[var(--bg-hover)] text-[var(--text-main)]'}">
          <span>${day}</span>
          ${hasB ? `<span class="w-1.5 h-1.5 rounded-full ${sel ? 'bg-white' : 'bg-[#009AA8]'}"></span>` : ""}
        </button>
      `;
    }

    const rows = [];
    dayBookings.forEach(b => rows.push({ kind: "booking", startMins: timeToMins(b.startTime), data: b }));
    BASE_SLOTS.forEach(slot => {
      const sM = timeToMins(slot);
      const eM = sM + 60;
      if (!dayBookings.some(b => sM < timeToMins(b.endTime) && eM > timeToMins(b.startTime))) {
        rows.push({ kind: "free", startMins: sM, slot, end: addMins(slot, 60) });
      }
    });
    rows.sort((a, b) => a.startMins - b.startMins);

    return `
      <div class="space-y-7">
        ${!IS_LIVE_API ? `
          <div class="px-4 py-2.5 rounded-xl bg-[#5B6DF6]/10 border border-[#5B6DF6]/30 text-xs text-[var(--text-main)] flex flex-wrap items-center justify-between gap-2">
            <span><strong>Demo Mode:</strong> Running with local sample data. Set <code class="font-mono">APPS_SCRIPT_URL</code> in <code class="font-mono">config.js</code> for live Google Sheets + Calendar + OTP emails.</span>
          </div>
        ` : ""}

        <div class="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 class="text-2xl font-bold text-[var(--text-main)]">Welcome ${escapeHtml(state.currentUserName)},</h2>
            <p class="text-sm text-[var(--text-muted)] mt-1">1-hour slots · Only one VC option active simultaneously</p>
          </div>
          <button onclick="VC.setView('book')" class="grad-cta text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm hover:opacity-95">
            ${isAdminRole() ? "+ Book VC Hall" : "+ Request Booking"}
          </button>
        </div>

        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5">
            <div class="text-sm text-[var(--text-muted)]">Total Meetings (All)</div>
            <div class="mt-1.5 text-3xl font-bold text-[var(--text-main)] tabular-nums">${m.totalAllCount}</div>
            <div class="mt-1 text-xs text-[var(--text-id)]">All-time sessions</div>
          </div>
          <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5">
            <div class="text-sm text-[var(--text-muted)]">VC This Year</div>
            <div class="mt-1.5 text-3xl font-bold text-[var(--text-main)] tabular-nums">${m.yearCount}</div>
            <div class="mt-1 text-xs text-[var(--text-muted)]">${TODAY.slice(0, 4)} sessions</div>
          </div>
          <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5">
            <div class="text-sm text-[var(--text-muted)]">VC This Month</div>
            <div class="mt-1.5 text-3xl font-bold text-[var(--text-main)] tabular-nums">${m.monthCount}</div>
            <div class="mt-1 text-xs text-[var(--text-muted)]">${m.monthStudio} Studio · ${m.monthHall} Hall · ${m.monthLink} Link</div>
          </div>
          <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5">
            <div class="text-sm text-[var(--text-muted)]">Today's VCs</div>
            <div class="mt-1.5 text-3xl font-bold text-[var(--text-main)] tabular-nums">${m.todayCount}</div>
            <div class="mt-1 text-xs text-[var(--text-muted)]">${formatDateDMY(TODAY)}</div>
          </div>
          <div class="bg-[var(--bg-card)] border border-[#F59E0B]/40 rounded-2xl p-5">
            <div class="text-sm text-[var(--text-muted)]">Pending Requests</div>
            <div class="mt-1.5 text-3xl font-bold text-[#F59E0B] tabular-nums">${m.pendingCount}</div>
            <div class="mt-1 text-xs">${isAdminRole() ? `<button onclick="VC.setView('approvals')" class="text-[#5B6DF6] font-medium hover:underline">Review queue →</button>` : `<span class="text-[var(--text-muted)]">Listed below</span>`}</div>
          </div>
        </div>

        <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl overflow-hidden">
          <div class="px-5 py-3.5 border-b border-[var(--border-ui)] bg-[var(--bg-subtle)] flex items-center justify-between">
            <div class="flex items-center gap-2.5">
              <span class="w-2.5 h-2.5 rounded-full bg-[#F59E0B]"></span>
              <h3 class="text-base font-bold text-[var(--text-main)]">Pending Requests (${pendingList.length})</h3>
            </div>
            ${isAdminRole() && pendingList.length > 0 ? `<button onclick="VC.setView('approvals')" class="text-sm font-medium text-[#5B6DF6] hover:underline">Open Full Queue →</button>` : ""}
          </div>
          <div class="p-5">
            ${pendingList.length === 0 ? `<p class="text-sm text-[var(--text-muted)]">No pending requests right now.</p>` : `
              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                ${pendingList.map(b => `
                  <div class="p-4 rounded-xl border border-[var(--border-ui)] bg-[var(--bg-subtle)]/60 flex flex-col justify-between gap-3">
                    <div class="space-y-1.5">
                      <div class="flex items-center justify-between gap-2">
                        <span class="font-mono text-sm font-semibold" style="color: var(--text-id)">${escapeHtml(b.id)}</span>
                        ${statusBadge(b.status)}
                      </div>
                      <div class="text-base font-semibold text-[var(--text-main)]">${escapeHtml(b.title)}</div>
                      <div class="text-sm text-[var(--text-muted)]">📅 ${formatDateDMY(b.date)} · ${format12h(b.startTime)} – ${format12h(b.endTime)}</div>
                      <div class="text-sm text-[var(--text-muted)]">${escapeHtml(b.vcOption)} · ${escapeHtml(b.category)} · ${b.participants} participants · By ${escapeHtml(b.bookedBy)}</div>
                    </div>
                    ${isAdminRole() ? `
                      <div class="flex items-center gap-2 pt-2 border-t border-[var(--border-ui)]">
                        <button onclick="VC.openApproveModal('${b.id}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#19C39C] text-white hover:opacity-95">Review & Confirm</button>
                        <button onclick="VC.openRejectModal('${b.id}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#EF4444]/15 text-[#EF4444] hover:bg-[#EF4444]/25">Reject</button>
                      </div>
                    ` : String(b.email || "").toLowerCase() === state.currentUserEmail.toLowerCase() ? `
                      <div class="flex items-center gap-2 pt-2 border-t border-[var(--border-ui)]">
                        <button onclick="VC.userCancelOwnBooking('${b.id}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#EF4444] border border-[#EF4444]/40 hover:bg-[#EF4444]/10">Cancel My Request</button>
                      </div>
                    ` : ""}
                  </div>
                `).join("")}
              </div>
            `}
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div class="lg:col-span-7 bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl overflow-hidden">
            <div class="teal-header text-white px-5 py-3.5 flex items-center justify-between">
              <div class="text-sm font-semibold">${isToday ? `Today Calendar · ${formatDateDMY(state.selectedDate)}` : `Schedule · ${formatDateDMY(state.selectedDate)}`}</div>
              ${!isToday ? `<button onclick="VC.backToToday()" class="text-sm underline">Back to Today</button>` : `<span class="text-sm opacity-90">1-Hr Slots</span>`}
            </div>
            <div class="divide-y divide-[var(--border-ui)]">
              ${rows.map(r => {
                if (r.kind === "free") {
                  return `
                    <div class="px-5 py-3 flex items-center justify-between gap-3 hover:bg-[var(--bg-subtle)]">
                      <div class="flex items-center gap-4">
                        <span class="text-sm font-mono tabular-nums text-[var(--text-muted)] w-40 shrink-0">${format12h(r.slot)} – ${format12h(r.end)}</span>
                        <span class="text-sm text-[#10B981] font-medium">${isPastDate ? "Past Date" : "Available"}</span>
                      </div>
                      ${isPastDate ? "" : `
                        <button onclick="VC.jumpToBookSlot('${state.selectedDate}', '${r.slot}')"
                          class="px-4 py-1.5 rounded-full text-xs font-semibold border border-[#5B6DF6] text-[#5B6DF6] hover:bg-[#5B6DF6] hover:text-white transition">
                          ${isAdminRole() ? "Book Slot" : "Request Booking"}
                        </button>
                      `}
                    </div>
                  `;
                }
                const b = r.data;
                return `
                  <div class="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[var(--bg-subtle)]/70">
                    <div class="min-w-0 space-y-1">
                      <div class="flex flex-wrap items-center gap-2.5">
                        <span class="text-sm font-mono tabular-nums font-semibold" style="color: var(--text-date)">${format12h(b.startTime)} – ${format12h(b.endTime)}</span>
                        <span class="text-sm font-semibold text-[var(--text-main)]">${escapeHtml(b.title)}</span>
                        ${statusBadge(b.status)}
                        ${b.shiftedMins > 0 ? `<span class="text-xs text-[#F59E0B] font-semibold">+${b.shiftedMins}m shifted</span>` : ""}
                      </div>
                      <div class="text-sm text-[var(--text-muted)]">${escapeHtml(b.vcOption)} · ${escapeHtml(b.category)} · ${b.participants} pax · ${escapeHtml(b.bookedBy)}</div>
                      ${renderLinkDisplay(b)}
                    </div>
                    <div class="flex flex-wrap items-center gap-2 shrink-0">
                      ${isAdminRole() && b.status === "Pending" ? `
                        <button onclick="VC.openApproveModal('${b.id}')" class="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#19C39C] text-white">Review & Confirm</button>
                        <button onclick="VC.openRejectModal('${b.id}')" class="px-3 py-1.5 rounded-full text-xs font-semibold bg-[#EF4444] text-white">Reject</button>
                      ` : ""}
                      ${isAdminRole() && b.status === "Active" ? `
                        <button onclick="VC.openExtendModal('${b.id}')" class="px-3 py-1.5 rounded-full text-xs font-medium border border-[var(--border-input)] text-[var(--text-main)] hover:bg-[var(--bg-hover)]">Extend</button>
                        <button onclick="VC.adminCancelBooking('${b.id}')" class="px-3 py-1.5 rounded-full text-xs font-medium text-[#EF4444] border border-[#EF4444]/40 hover:bg-[#EF4444]/10">Cancel</button>
                      ` : ""}
                      ${!isAdminRole() && String(b.email || "").toLowerCase() === state.currentUserEmail.toLowerCase() && b.date >= TODAY && (b.status === "Pending" || b.status === "Active") ? `
                        <button onclick="VC.userCancelOwnBooking('${b.id}')" class="px-3 py-1.5 rounded-full text-xs font-medium text-[#EF4444] border border-[#EF4444]/40 hover:bg-[#EF4444]/10">Cancel My Booking</button>
                      ` : ""}
                    </div>
                  </div>
                `;
              }).join("")}
            </div>
          </div>

          <div class="lg:col-span-5 bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5 space-y-4">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-bold text-[var(--text-main)]">Month Calendar · ${monthName}</h3>
              <div class="flex items-center gap-1.5">
                <button onclick="VC.prevMonth()" class="w-8 h-8 rounded-lg border border-[var(--border-ui)] text-sm text-[var(--text-main)] hover:bg-[var(--bg-hover)]">‹</button>
                <button onclick="VC.backToToday()" class="px-3 h-8 rounded-lg border border-[var(--border-ui)] text-sm text-[var(--text-main)] hover:bg-[var(--bg-hover)]">Today</button>
                <button onclick="VC.nextMonth()" class="w-8 h-8 rounded-lg border border-[var(--border-ui)] text-sm text-[var(--text-main)] hover:bg-[var(--bg-hover)]">›</button>
              </div>
            </div>
            <div class="grid grid-cols-7 gap-1.5 text-center text-xs text-[var(--text-muted)] font-semibold">
              ${["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(w => `<div class="py-1">${w}</div>`).join("")}
            </div>
            <div class="grid grid-cols-7 gap-1.5">${cells}</div>
          </div>
        </div>

        <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5 sm:p-6 space-y-4">
          <div class="flex items-center justify-between">
            <h3 class="text-base font-bold text-[var(--text-main)]">Recent Bookings</h3>
            <button onclick="VC.setView('history')" class="text-sm text-[var(--text-id)] font-semibold hover:underline">View Full History →</button>
          </div>
          <div class="overflow-x-auto rounded-xl border border-[var(--border-ui)]">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="teal-header text-white">
                  <th class="py-3 px-4 font-semibold">Booking ID</th>
                  <th class="py-3 px-4 font-semibold">VC Option</th>
                  <th class="py-3 px-4 font-semibold">Subject & Category</th>
                  <th class="py-3 px-4 font-semibold">Participants</th>
                  <th class="py-3 px-4 font-semibold">Slot Date / Time</th>
                  <th class="py-3 px-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-[var(--border-ui)]">
                ${state.bookings.slice(0, 6).map(b => `
                  <tr class="hover:bg-[var(--bg-subtle)]">
                    <td class="py-3.5 px-4 font-mono font-semibold whitespace-nowrap" style="color: var(--text-id)">${escapeHtml(b.id)}</td>
                    <td class="py-3.5 px-4 text-[var(--text-muted)] whitespace-nowrap">${escapeHtml(b.vcOption)}</td>
                    <td class="py-3.5 px-4">
                      <div class="font-semibold text-[var(--text-main)]">${escapeHtml(b.title)} <span class="text-[var(--text-muted)] font-normal">(${escapeHtml(b.category)})</span></div>
                      ${renderLinkDisplay(b)}
                    </td>
                    <td class="py-3.5 px-4 text-[var(--text-main)] tabular-nums">${b.participants}</td>
                    <td class="py-3.5 px-4 whitespace-nowrap">
                      <div class="font-medium" style="color: var(--text-date)">📅 ${formatDateDMY(b.date)}</div>
                      <div class="text-xs" style="color: var(--text-date)">${format12h(b.startTime)} – ${format12h(b.endTime)}</div>
                    </td>
                    <td class="py-3.5 px-4">${statusBadge(b.status)}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderBookView() {
    const f = state.bookForm;
    const p = Number(f.participants) || 0;
    const isOverMax = p > 250;
    const isPhysicalBlocked = p > 50;
    const isGmeetBlocked = p > 100;

    return `
      <div class="max-w-4xl mx-auto py-2">
        <div class="bg-[var(--bg-card)] rounded-2xl border border-[var(--border-ui)] shadow-sm overflow-hidden">
          <div class="grad-banner px-6 py-5 text-white flex items-center gap-4">
            <div class="w-11 h-11 rounded-full bg-white/95 text-[#009AA8] flex items-center justify-center text-lg font-bold shrink-0">🏛</div>
            <div>
              <h2 class="text-lg font-bold">${isAdminRole() ? "Book VC Hall Slot(s)" : "Request VC Hall Booking"}</h2>
              <p class="text-sm text-white/90">Select one or multiple 1-hour slots · Today or future dates only</p>
            </div>
          </div>

          <form onsubmit="VC.submitBookingRequest(event)" class="p-6 sm:p-7 space-y-6">
            ${!isAdminRole() ? `
              <div class="p-4 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/40 text-sm text-[var(--text-main)] flex items-start gap-3">
                <span class="text-base shrink-0">🔒</span>
                <div>
                  <strong>Registered Users Only:</strong> Only registered/onboarded users can book VC slots (verified via 6-digit email OTP before submission). If you are not registered, please contact <strong>VC Admin</strong>.
                </div>
              </div>
            ` : ""}
            ${(() => { const hideVcType = f.vcOption === "Physical meeting" || isClientLinkOption(f.vcOption); return `
            <div class="grid grid-cols-1 ${hideVcType ? "md:grid-cols-2" : "md:grid-cols-3"} gap-5">
              <div>
                <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">Meeting Category <span class="text-[#EF4444]">*</span></label>
                <select onchange="VC.setBookField('vcOption', this.value, true)" class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" ${isOverMax ? "disabled" : ""}>
                  ${VC_OPTIONS.map(opt => {
                    const isPhys = opt === "Physical meeting";
                    return `<option value="${opt}" ${f.vcOption === opt ? "selected" : ""} ${isPhys && isPhysicalBlocked ? "disabled" : ""}>${opt}${isPhys ? (isPhysicalBlocked ? " (Max 50)" : " (Up to 50)") : ""}</option>`;
                  }).join("")}
                </select>
                <div class="text-xs text-[var(--text-muted)] mt-1.5 pl-2">
                  ${f.vcOption === "Physical meeting" ? "Physical meeting — no VC link needed" : isClientLinkOption(f.vcOption) ? "Client link — enter below or later" : "We will provide the meeting link"}
                </div>
              </div>
              <div>
                <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">Participants <span class="text-[#EF4444]">*</span></label>
                <input type="number" min="1" max="250" required value="${f.participants}"
                  oninput="VC.setBookField('participants', this.value, true)" placeholder="Max 250"
                  class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
                <div class="text-xs mt-1.5 pl-2 ${isOverMax ? 'text-[#EF4444] font-semibold' : 'text-[var(--text-muted)]'}">
                  ${isOverMax ? "Maximum allowed is 250 participants." : "Max 250 (Physical limit: 50 · >100: Zoho only)"}
                </div>
              </div>
              ${hideVcType ? "" : `
                <div>
                  <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">VC Type <span class="text-[#EF4444]">*</span></label>
                  <select onchange="VC.setBookField('category', this.value, true)" class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" ${isOverMax ? "disabled" : ""}>
                    <option value="Gmeet" ${f.category === "Gmeet" ? "selected" : ""} ${isGmeetBlocked ? "disabled" : ""}>Gmeet (Up to 100)</option>
                    <option value="Zoho meet" ${f.category === "Zoho meet" ? "selected" : ""}>Zoho meet (Up to 250)</option>
                  </select>
                </div>
              `}
            </div>
            `; })()}

            ${f.category !== "Physical meeting" && isClientLinkOption(f.vcOption) ? `
              <div>
                <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">Client Meeting Link <span class="text-xs font-normal text-[var(--text-muted)]">(Optional — you can also add/update later)</span></label>
                <input type="url" value="${escapeHtml(f.clientLink || "")}" oninput="VC.setBookFieldSilent('clientLink', this.value)"
                  placeholder="https://... (Leave blank if you want to add it later)"
                  class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
              </div>
            ` : ""}

            ${f.category === "Gmeet" && !isOverMax ? `
              <div class="p-3.5 rounded-xl bg-[#F59E0B]/10 border border-[#F59E0B]/40 text-sm text-[var(--text-main)]">
                <strong>Gmeet (Up to 100):</strong> Recording and participant list are <strong>not available</strong> in Gmeet. For recording or participant list, choose <strong>Zoho meet</strong>.
              </div>
            ` : f.category === "Zoho meet" && !isOverMax ? `
              <div class="p-3.5 rounded-xl bg-[#009AA8]/10 border border-[#009AA8]/35 text-sm text-[var(--text-main)]">
                <strong>Zoho meet (Up to 250):</strong> Recording and participant list are <strong>available</strong>.
              </div>
            ` : ""}

            ${p > 100 && p <= 250 ? `
              <div class="p-3.5 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/35 text-sm text-[var(--text-main)]">
                For <strong>101–250 participants</strong>, only <strong>Zoho meet</strong> is available (maximum capacity is 250).
              </div>
            ` : p > 50 && p <= 100 ? `
              <div class="p-3.5 rounded-xl bg-[#009AA8]/10 border border-[#009AA8]/35 text-sm text-[var(--text-main)]">
                For <strong>51–100 participants</strong>, both <strong>Gmeet</strong> and <strong>Zoho meet</strong> are available (Physical limit is 50).
              </div>
            ` : ""}

            <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">Meeting Date <span class="text-[#EF4444]">*</span></label>
                <input type="date" min="${TODAY}" value="${f.date}" onchange="VC.onBookDateChange(this.value)" class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
                <div class="text-xs text-[var(--text-muted)] mt-1.5 pl-2">Past dates disabled · dd-mm-yyyy</div>
              </div>
              <div>
                <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">Repeat Weekly</label>
                <select onchange="VC.setBookField('repeatWeeks', Number(this.value))" class="ui-field w-full px-4 py-2.5 rounded-full text-sm border">
                  <option value="1" ${Number(f.repeatWeeks) === 1 ? "selected" : ""}>Single Date Only</option>
                  <option value="2" ${Number(f.repeatWeeks) === 2 ? "selected" : ""}>Weekly × 2 weeks</option>
                  <option value="3" ${Number(f.repeatWeeks) === 3 ? "selected" : ""}>Weekly × 3 weeks</option>
                  <option value="4" ${Number(f.repeatWeeks) === 4 ? "selected" : ""}>Weekly × 4 weeks</option>
                </select>
              </div>
              <div>
                <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">Meeting Subject <span class="text-[#EF4444]">*</span></label>
                <input type="text" required value="${escapeHtml(f.title)}" oninput="VC.setBookFieldSilent('title', this.value)" placeholder="e.g. Executive Client Review"
                  class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
              </div>
            </div>

            <div>
              <div class="flex items-center justify-between mb-2.5">
                <label class="text-sm font-semibold text-[var(--text-main)]">Select 1-Hour Slot(s) <span class="text-[#EF4444]">*</span></label>
                <span class="text-xs text-[var(--text-muted)]">${f.selectedSlots.length} slot(s) selected</span>
              </div>
              <div class="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                ${BASE_SLOTS.map(s => {
                  const occ = hasOverlap(f.date, s, addMins(s, 60), true);
                  const pend = !occ ? hasOverlap(f.date, s, addMins(s, 60), false) : null;
                  const sel = f.selectedSlots.includes(s);
                  return `
                    <button type="button" ${occ ? "disabled" : ""} onclick="VC.toggleBookSlot('${s}')"
                      class="px-3 py-2.5 rounded-xl text-xs font-semibold border transition text-center
                        ${occ
                          ? 'opacity-45 cursor-not-allowed border-[var(--border-ui)] bg-[var(--bg-subtle)] text-[var(--text-muted)] line-through'
                          : sel
                            ? 'grad-pill text-white border-transparent shadow-sm'
                            : pend
                              ? 'border-[#F59E0B] bg-[#F59E0B]/10 text-[var(--text-main)] hover:border-[#D97706]'
                              : 'border-[var(--border-input)] bg-[var(--bg-input)] text-[var(--text-main)] hover:border-[#5B6DF6]'}">
                      <div>${format12h(s)}</div>
                      <div class="text-[11px] opacity-85">${occ ? "Occupied" : pend ? "Pending (Req)" : format12h(addMins(s, 60))}</div>
                    </button>
                  `;
                }).join("")}
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">CC / Copy Notification To (Multiple Emails)</label>
                <input type="text" value="${escapeHtml(f.ccEmails)}" oninput="VC.setBookFieldSilent('ccEmails', this.value)" placeholder="e.g. ananya.rao@enterprise.org, kabir.s@enterprise.org"
                  class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
                <div class="flex flex-wrap items-center gap-1.5 mt-2">
                  <span class="text-xs text-[var(--text-muted)]">Quick add:</span>
                  ${state.users.filter(u => u.status === "Active" && u.email !== state.currentUserEmail).slice(0, 6).map(u => `
                    <button type="button" onclick="VC.appendBookCc('${u.email}')"
                      class="px-2.5 py-0.5 rounded-full text-xs border border-[var(--border-input)] text-[var(--text-main)] hover:bg-[var(--bg-hover)]">
                      + ${escapeHtml(u.name)} (${escapeHtml(u.email)})
                    </button>
                  `).join("")}
                </div>
              </div>
              <div>
                <label class="text-sm font-semibold text-[var(--text-main)] block mb-2">Notes / AV Instructions</label>
                <input type="text" value="${escapeHtml(f.notes)}" oninput="VC.setBookFieldSilent('notes', this.value)" placeholder="Optional mic or bridge notes"
                  class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
              </div>
            </div>

            ${isOverMax ? `
              <div class="p-3.5 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/40 text-sm text-[#EF4444] font-medium">
                Participant count (${p}) exceeds the maximum limit of 250.
              </div>
            ` : f.selectedSlots.length > 0 ? `
              <div class="p-3.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/40 text-sm text-[#10B981]">
                Ready to submit <strong>${f.selectedSlots.length}</strong> slot(s) on <strong>${formatDateDMY(f.date)}</strong> for <strong>${escapeHtml(f.vcOption)}</strong> · <strong>${escapeHtml(f.category)}</strong> (${p} participants).
              </div>
            ` : `
              <div class="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-ui)] text-sm text-[var(--text-muted)]">
                Please select one or more available 1-hour slots above.
              </div>
            `}

            <div>
              <button type="submit" ${isOverMax || f.selectedSlots.length === 0 ? "disabled" : ""}
                class="grad-cta text-white px-7 py-3 rounded-full text-sm font-semibold shadow-sm disabled:opacity-40 hover:opacity-95">
                ${isAdminRole() ? "Confirm VC Booking →" : "Submit Request(s) →"}
              </button>
            </div>
          </form>
        </div>
      </div>
    `;
  }

  function renderHistory() {
    const q = state.historySearch.toLowerCase();
    const filtered = state.bookings.filter(b => {
      const mf = state.historyFilter === "All" || b.category === state.historyFilter || b.vcOption === state.historyFilter || b.status === state.historyFilter;
      const mq = !q || b.title.toLowerCase().includes(q) || b.bookedBy.toLowerCase().includes(q) || b.id.toLowerCase().includes(q);
      return mf && mq;
    });

    return `
      <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5 sm:p-6 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 class="text-lg font-bold text-[var(--text-main)]">Meeting History & All Bookings</h2>
            <p class="text-sm text-[var(--text-muted)]">${filtered.length} records · ${state.role === "User" ? "Meeting links visible for your own bookings only" : "Full admin view"}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2.5">
            <input type="text" value="${escapeHtml(state.historySearch)}" oninput="VC.setHistorySearch(this.value)" placeholder="Search ID, subject, host..."
              class="ui-field px-4 py-2 rounded-full text-sm border w-56" />
            <select onchange="VC.setHistoryFilter(this.value)" class="ui-field px-4 py-2 rounded-full text-sm border">
              ${["All", "Gmeet", "Zoho meet", "Physical meeting", "Studio VC", "Hall VC", "Link Only", "Active", "Pending", "Completed", "Rejected", "Cancelled"].map(f => `<option ${state.historyFilter === f ? "selected" : ""}>${f}</option>`).join("")}
            </select>
            <button onclick="VC.exportHistoryCsv()" class="px-4 py-2 rounded-full text-sm font-semibold border border-[#009AA8] text-[var(--text-id)] hover:bg-[var(--bg-hover)]">
              ⬇ Export CSV
            </button>
          </div>
        </div>

        <div class="overflow-x-auto rounded-xl border border-[var(--border-ui)]">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="teal-header text-white">
                <th class="py-3 px-4 font-semibold">Booking ID</th>
                <th class="py-3 px-4 font-semibold">VC Option</th>
                <th class="py-3 px-4 font-semibold">Subject & Link</th>
                <th class="py-3 px-4 font-semibold">Pax</th>
                <th class="py-3 px-4 font-semibold">Date & Slot</th>
                <th class="py-3 px-4 font-semibold">Host</th>
                <th class="py-3 px-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-ui)]">
              ${filtered.map(b => `
                <tr class="hover:bg-[var(--bg-subtle)]">
                  <td class="py-3.5 px-4 font-mono font-semibold whitespace-nowrap" style="color: var(--text-id)">${escapeHtml(b.id)}</td>
                  <td class="py-3.5 px-4 text-[var(--text-muted)] whitespace-nowrap">${escapeHtml(b.vcOption)}</td>
                  <td class="py-3.5 px-4">
                    <div class="font-semibold text-[var(--text-main)]">${escapeHtml(b.title)} <span class="text-[var(--text-muted)] font-normal">(${escapeHtml(b.category)})</span></div>
                    ${renderLinkDisplay(b)}
                  </td>
                  <td class="py-3.5 px-4 text-[var(--text-main)] tabular-nums">${b.participants}</td>
                  <td class="py-3.5 px-4 whitespace-nowrap">
                    <div class="font-medium" style="color: var(--text-date)">📅 ${formatDateDMY(b.date)}</div>
                    <div class="text-xs" style="color: var(--text-date)">${format12h(b.startTime)} – ${format12h(b.endTime)}</div>
                  </td>
                  <td class="py-3.5 px-4 text-[var(--text-muted)]">${escapeHtml(b.bookedBy)}</td>
                  <td class="py-3.5 px-4">${statusBadge(b.status)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderApprovals() {
    const pending = state.bookings.filter(b => b.status === "Pending");
    return `
      <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl overflow-hidden">
        <div class="grad-banner px-6 py-5 text-white">
          <h2 class="text-lg font-bold">Admin Approval Queue (${pending.length})</h2>
          <p class="text-sm text-white/90">Edit slot if needed, enter Zoho Meet link, auto-create Gmeet Calendar invites, or reject with revised time.</p>
        </div>
        <div class="p-6 space-y-4">
          ${pending.length === 0 ? `<p class="text-sm text-[var(--text-muted)] py-4">No pending booking requests right now.</p>` : pending.map(b => `
            <div class="p-5 rounded-xl border border-[var(--border-ui)] bg-[var(--bg-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-sm">
              <div class="space-y-1.5">
                <div class="flex flex-wrap items-center gap-2.5">
                  <span class="font-mono font-semibold" style="color: var(--text-id)">${escapeHtml(b.id)}</span>
                  <span class="font-bold text-[var(--text-main)] text-base">${escapeHtml(b.title)}</span>
                  ${statusBadge(b.status)}
                </div>
                <div class="text-[var(--text-main)]">
                  📅 ${formatDateDMY(b.date)} · ${format12h(b.startTime)}–${format12h(b.endTime)} · <strong>${escapeHtml(b.category)}</strong> · ${escapeHtml(b.vcOption)} · ${b.participants} participants
                </div>
                <div class="text-[var(--text-muted)]">Requested by ${escapeHtml(b.bookedBy)} (${escapeHtml(b.email)}) ${b.notes ? `· Note: ${escapeHtml(b.notes)}` : ""}</div>
              </div>
              <div class="flex flex-wrap items-center gap-2.5 shrink-0">
                <button onclick="VC.openApproveModal('${b.id}')" class="grad-cta text-white px-4 py-2 rounded-full font-semibold">Edit Slot / Confirm</button>
                <button onclick="VC.openRejectModal('${b.id}')" class="px-4 py-2 rounded-full font-semibold bg-[#EF4444]/15 text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/25">Reject (Revised Time)</button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderUsersView() {
    const canAssignAdmin = state.role === "SuperAdmin";
    return `
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="space-y-6">
          <form onsubmit="VC.onboardUser(event)" class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5 space-y-4">
            <h3 class="text-base font-bold text-[var(--text-main)]">Onboard OTP User</h3>
            <p class="text-sm text-[var(--text-muted)]">Only onboarded emails can sign in via OTP.</p>
            <input name="name" placeholder="Full Name" required class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
            <input name="email" type="email" placeholder="Work Email" required class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
            <input name="dept" placeholder="Section" class="ui-field w-full px-4 py-2.5 rounded-full text-sm border" />
            <select name="role" class="ui-field w-full px-4 py-2.5 rounded-full text-sm border">
              <option value="User">User</option>
              ${canAssignAdmin ? `<option value="VC Admin">VC Admin</option><option value="Monitoring Admin">Monitoring Admin</option><option value="SuperAdmin">SuperAdmin</option>` : ""}
            </select>
            <button type="submit" class="w-full grad-cta text-white py-2.5 rounded-full text-sm font-semibold">+ Onboard User</button>
          </form>

          <form onsubmit="VC.bulkOnboardUsers(event)" class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5 space-y-3.5">
            <h3 class="text-base font-bold text-[var(--text-main)]">Bulk Onboard (CSV / Emails)</h3>
            <p class="text-xs text-[var(--text-muted)]">One per line: <span class="font-mono">Name, email@org, Section</span> or <span class="font-mono">email@org</span></p>
            <textarea rows="4" oninput="VC.setBulkUsersText(this.value)" placeholder="Asha Menon, asha.m@enterprise.org, Finance&#10;dev.kapoor@enterprise.org"
              class="ui-field w-full p-3.5 rounded-xl text-xs border font-mono">${escapeHtml(state.bulkUsersText)}</textarea>
            <button type="submit" class="w-full px-4 py-2.5 rounded-full text-sm font-semibold border border-[#5B6DF6] text-[#5B6DF6] hover:bg-[#5B6DF6] hover:text-white transition">
              + Bulk Onboard Users
            </button>
          </form>
        </div>

        <div class="lg:col-span-2 bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5 overflow-x-auto">
          <h3 class="text-base font-bold text-[var(--text-main)] mb-4">Onboarded Users (${state.users.length})</h3>
          <table class="w-full text-left border-collapse text-sm">
            <thead><tr class="teal-header text-white"><th class="py-2.5 px-4">Name</th><th class="py-2.5 px-4">Email</th><th class="py-2.5 px-4">Section</th><th class="py-2.5 px-4">Role</th><th class="py-2.5 px-4">Status</th><th class="py-2.5 px-4">Actions</th></tr></thead>
            <tbody class="divide-y divide-[var(--border-ui)]">
              ${state.users.map(u => {
                const canManage = canManageTargetUser(u);
                const isSelf = String(u.email || "").toLowerCase() === state.currentUserEmail.toLowerCase();
                return `<tr>
                  <td class="py-3 px-4 font-medium text-[var(--text-main)]">${escapeHtml(u.name)}</td>
                  <td class="py-3 px-4 text-[var(--text-muted)]">${escapeHtml(u.email)}</td>
                  <td class="py-3 px-4 text-[var(--text-muted)]">${escapeHtml(u.dept || "General")}</td>
                  <td class="py-3 px-4 text-[var(--text-main)]">${escapeHtml(u.role)}</td>
                  <td class="py-3 px-4">
                    <button ${canManage ? `onclick="VC.toggleUserStatus('${u.id}')"` : "disabled"}
                      class="px-3 py-1 rounded-full border border-[var(--border-input)] text-xs font-semibold ${u.status === 'Active' ? 'text-[#10B981]' : 'text-[#EF4444]'} disabled:opacity-50">${escapeHtml(u.status)}</button>
                  </td>
                  <td class="py-3 px-4 whitespace-nowrap">
                    <div class="flex items-center gap-2">
                      <button ${canManage ? `onclick="VC.openEditUserModal('${u.id}')"` : "disabled"}
                        class="px-3 py-1 rounded-full border border-[var(--border-input)] text-xs font-semibold text-[var(--text-main)] hover:bg-[var(--bg-hover)] disabled:opacity-40">Edit</button>
                      <button ${canManage && !isSelf ? `onclick="VC.openDeleteUserModal('${u.id}')"` : "disabled"}
                        class="px-3 py-1 rounded-full border border-[#EF4444]/40 text-xs font-semibold text-[#EF4444] hover:bg-[#EF4444]/10 disabled:opacity-40">Delete</button>
                    </div>
                  </td>
                </tr>`;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderMonitoringView() {
    const todayConfirmed = confirmedOn(TODAY);
    return `
      <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-6 space-y-4">
        <h2 class="text-lg font-bold text-[var(--text-main)]">Live & AV Readiness Monitor (${formatDateDMY(TODAY)})</h2>
        <div class="space-y-3">
          ${todayConfirmed.length === 0 ? `<p class="text-sm text-[var(--text-muted)]">No confirmed sessions for today.</p>` : todayConfirmed.map(b => `
            <div class="p-4 rounded-xl border border-[var(--border-ui)] bg-[var(--bg-subtle)] flex flex-wrap items-center justify-between gap-3 text-sm">
              <div>
                <span class="font-mono font-semibold mr-2" style="color: var(--text-id)">${format12h(b.startTime)}–${format12h(b.endTime)}</span>
                <span class="font-semibold text-[var(--text-main)]">${escapeHtml(b.title)}</span>
                <span class="text-[var(--text-muted)] ml-2">${escapeHtml(b.vcOption)} · ${escapeHtml(b.category)} · ${b.participants} pax</span>
              </div>
              <div class="flex items-center gap-2.5">
                ${isAdminRole() ? `<button onclick="VC.openExtendModal('${b.id}')" class="px-3.5 py-1.5 rounded-full border border-[var(--border-input)] text-xs font-semibold text-[var(--text-main)] hover:bg-[var(--bg-hover)]">Extend Live</button>` : ""}
                <button onclick="VC.toggleAvReady('${b.id}')"
                  class="px-3.5 py-1.5 rounded-full text-xs font-semibold ${b.avReady ? 'bg-[#19C39C] text-white' : 'border border-[var(--border-input)] text-[var(--text-muted)]'}">
                  ${b.avReady ? "✓ AV Ready" : "Mark AV Ready"}
                </button>
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderMailOutbox() {
    const list = visibleEmails();
    return `
      <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-6 space-y-4">
        <h2 class="text-lg font-bold text-[var(--text-main)]">Mail Outbox (${list.length})</h2>
        <p class="text-sm text-[var(--text-muted)]">${state.role === "User" ? `Showing notifications addressed or CC'd to ${escapeHtml(state.currentUserEmail)}.` : "System email log (including CC copies)."}</p>
        <div class="space-y-3">
          ${list.length === 0 ? `<p class="text-sm text-[var(--text-muted)]">No notifications recorded yet.</p>` : list.map(em => `
            <div class="p-4 rounded-xl border border-[var(--border-ui)] bg-[var(--bg-subtle)] text-sm space-y-1">
              <div class="flex justify-between gap-2"><span class="font-semibold text-[var(--text-main)]">${escapeHtml(em.subject)}</span><span class="font-mono text-xs text-[var(--text-muted)]">${escapeHtml(em.ts)}</span></div>
              <div style="color: var(--text-id)">To: ${escapeHtml(em.to)}</div>
              ${em.cc ? `<div class="text-xs text-[var(--text-muted)]">CC: ${escapeHtml(em.cc)}</div>` : ""}
              <div class="text-[var(--text-main)]">${escapeHtml(em.body)}</div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderAuditLogsView() {
    return `
      <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-6 space-y-4">
        <div>
          <h2 class="text-lg font-bold text-[var(--text-main)]">SuperAdmin Audit Logs (${state.auditLogs.length})</h2>
          <p class="text-sm text-[var(--text-muted)]">Immutable trail of bookings, approvals, cancellations, extensions, and user management actions.</p>
        </div>
        <div class="overflow-x-auto rounded-xl border border-[var(--border-ui)]">
          <table class="w-full text-left border-collapse text-sm">
            <thead>
              <tr class="teal-header text-white">
                <th class="py-3 px-4 font-semibold">Timestamp</th>
                <th class="py-3 px-4 font-semibold">Actor</th>
                <th class="py-3 px-4 font-semibold">Role</th>
                <th class="py-3 px-4 font-semibold">Action</th>
                <th class="py-3 px-4 font-semibold">Target</th>
                <th class="py-3 px-4 font-semibold">Details</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-[var(--border-ui)]">
              ${state.auditLogs.map(a => `
                <tr class="hover:bg-[var(--bg-subtle)]">
                  <td class="py-3 px-4 font-mono text-xs text-[var(--text-muted)] whitespace-nowrap">${escapeHtml(a.ts)}</td>
                  <td class="py-3 px-4 text-[var(--text-main)]">${escapeHtml(a.actor)}</td>
                  <td class="py-3 px-4 text-[var(--text-muted)]">${escapeHtml(a.role)}</td>
                  <td class="py-3 px-4 font-mono text-xs font-semibold" style="color: var(--text-id)">${escapeHtml(a.action)}</td>
                  <td class="py-3 px-4 font-mono text-xs text-[var(--text-main)]">${escapeHtml(a.target)}</td>
                  <td class="py-3 px-4 text-[var(--text-muted)]">${escapeHtml(a.detail)}</td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderLearnView() {
    const isAdmin = isAdminRole();
    const isSuper = state.role === "SuperAdmin";
    const isMonitor = state.isAuthenticated && state.role === "Monitoring Admin";

    const guides = [
      {
        cat: "user", screen: "1. OTP Verification & No-Login VC Display", targetView: null, roleBadge: "All Users & Display",
        summary: "OTP verification for registered users before booking, plus a public Full-Screen VC Display for lobby/VC room TVs.",
        features: [
          "Registered Users Only: Only registered/onboarded users can book slots (verified via 6-digit email OTP before submission). Contact VC Admin if not registered.",
          "No-Login VC Display (📺 VC Display / #display): Opens a full-screen schedule board showing Live & Upcoming meetings without requiring login or exposing private meeting links."
        ]
      },
      {
        cat: "user", screen: "2. Overview Dashboard", targetView: "overview", roleBadge: "All Roles",
        summary: "At-a-glance status of total sessions, pending requests, today's 1-hour slots, and the monthly calendar.",
        features: [
          "Summary Cards: Total Meetings (All), VC This Year, VC This Month (Studio / Hall / Link Only breakdown), Today's VCs, and Pending Requests.",
          "Pending Requests Dash Box: Lists pending requests; Users can cancel their own requests.",
          "Today & Month Calendars: Click any date to inspect 1-hour slots and jump directly to booking open slots (past dates disabled)."
        ]
      },
      {
        cat: "user", screen: "3. Request Booking", targetView: "book", roleBadge: "Registered Users",
        summary: "Book one or multiple 1-hour slots with automatic participant capacity and platform validation.",
        features: [
          "VC Options: Choose Studio VC, Hall VC, or Link Only (Link Only is removed when Physical meeting is selected).",
          "Multi-Slot & Weekly Recurring: Select multiple 1-hour slots on a date and optionally repeat weekly (up to 4 weeks). If another user already requested a slot (Pending), you will be prompted to confirm.",
          "Participant & Platform Rules: Physical meeting (Up to 50); Gmeet (Up to 100 — no recording or participant list); Zoho meet (Up to 250 — recording & participant list available).",
          "CC / Copy Emails: Add multiple colleague emails to receive a copy of confirmation/rejection notifications."
        ]
      },
      {
        cat: "user", screen: "4. Meeting History, Copy Invite & CSV Export", targetView: "history", roleBadge: "All Roles",
        summary: "Searchable archive of all VC sessions with strict per-user link privacy, WhatsApp/Email invite copy, and CSV export.",
        features: [
          "Strict Link Privacy & Copy Invite: Standard Users see meeting links ONLY for their own bookings, with a 📋 Copy Invite button to share via WhatsApp or Email.",
          "Search, Filter & Export: Filter by category, VC option, or status and download a CSV report via ⬇ Export CSV."
        ]
      },
      {
        cat: "admin", screen: "5. Admin Approvals, Slot Editing & Cancel", targetView: "approvals", roleBadge: "VC Admin & SuperAdmin",
        summary: "Review pending requests, adjust slots, attach links, or reject with revised timing.",
        features: [
          "Edit Slot & Confirm: Modify Date, 1-Hr Slot, VC Option, Participants, Category, or CC list before confirming.",
          "Gmeet vs Zoho Meet: Gmeet auto-creates a Calendar invite + Meet link; Zoho Meet prompts Admin to paste the Zoho link.",
          "Reject & Cancel: Reject with a suggested revised date/slot email, or cancel any confirmed booking to immediately free the slot."
        ]
      },
      {
        cat: "monitoring", screen: "6. Live & AV Readiness Monitor", targetView: "monitoring", roleBadge: "Monitoring Admin & Admins",
        summary: "Track today's confirmed sessions, mark AV technical readiness, and extend live meetings.",
        features: [
          "AV Readiness Checklist: Toggle 'Mark AV Ready' / '✓ AV Ready' for each confirmed session.",
          "Extend Live Meeting (Admin): Extend an ongoing meeting by +15, +30, or +60 min — shifts later bookings that day and emails all affected users + CC."
        ]
      },
      {
        cat: "admin", screen: "7. User Management (Onboard, Bulk, Edit, Delete)", targetView: "users", roleBadge: "VC Admin & SuperAdmin",
        summary: "Register users with Section details and manage roles and status.",
        features: [
          "Single & Bulk Onboarding: Add users individually or paste a CSV/email list (Name, email@org, Section) to onboard a team at once.",
          "Edit, Suspend & Delete: Update user details/sections, toggle Active/Suspended status, or delete accounts (SuperAdmin manages all roles; VC Admin manages Users and logs in with default password)."
        ]
      },
      {
        cat: "admin", screen: "8. Mail Outbox" + (isSuper ? " & SuperAdmin Audit Logs" : ""), targetView: "mail", roleBadge: isSuper ? "Admin / SuperAdmin" : "Admin Only",
        summary: isSuper ? "Track system email notifications (including CC copies) and inspect the SuperAdmin audit trail." : "Track system email notifications sent to hosts and CC recipients.",
        features: isSuper ? [
          "Mail Outbox (Admin Only): View all system notifications and CC copies.",
          "Audit Logs (SuperAdmin): Full timestamped log of every booking, approval, rejection, extension, and user change."
        ] : [
          "Mail Outbox (Admin Only): View all system notifications and CC copies."
        ]
      }
    ];

    const roleGuides = guides.filter(g => {
      if (g.cat === "user") return true;
      if (g.cat === "monitoring") return isMonitor || isAdmin;
      if (g.cat === "admin") return isAdmin;
      return false;
    });

    const tabs = [{ id: "all", label: isAdmin || isMonitor ? "My Permitted Screens" : "User Guide" }];
    if (isAdmin || isMonitor) tabs.push({ id: "user", label: "User Screens" });
    if (isAdmin) tabs.push({ id: "admin", label: "Admin Screens" });
    if (isAdmin || isMonitor) tabs.push({ id: "monitoring", label: "Monitoring" });

    if (!tabs.some(t => t.id === state.learnTab)) state.learnTab = "all";
    const shown = state.learnTab === "all" ? roleGuides : roleGuides.filter(g => g.cat === state.learnTab);

    return `
      <div class="space-y-6">
        <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl overflow-hidden">
          <div class="grad-banner px-6 py-5 text-white">
            <h2 class="text-lg font-bold">📖 Learn This Portal — ${isAdmin || isMonitor ? escapeHtml(state.role) + " & User Manual" : "User Manual"}</h2>
            <p class="text-sm text-white/90">Showing only the screens and features available to your role (${escapeHtml(state.role)}).</p>
          </div>
          ${tabs.length > 1 ? `
            <div class="p-4 sm:p-5 flex flex-wrap gap-2 border-b border-[var(--border-ui)] bg-[var(--bg-subtle)]">
              ${tabs.map(t => `
                <button onclick="VC.setLearnTab('${t.id}')"
                  class="px-4 py-2 rounded-full text-sm font-semibold transition ${state.learnTab === t.id ? 'grad-pill text-white shadow-sm' : 'border border-[var(--border-input)] bg-[var(--bg-card)] text-[var(--text-main)] hover:bg-[var(--bg-hover)]'}">
                  ${t.label}
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${shown.map(g => `
            <div class="bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-2xl p-5 flex flex-col justify-between gap-4">
              <div class="space-y-3">
                <div class="flex items-start justify-between gap-2">
                  <h3 class="text-base font-bold text-[var(--text-main)]">${g.screen}</h3>
                  <span class="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#009AA8]/15 text-[var(--text-id)] shrink-0">${g.roleBadge}</span>
                </div>
                <p class="text-sm text-[var(--text-muted)]">${g.summary}</p>
                <ul class="space-y-1.5 text-sm text-[var(--text-main)] list-disc pl-5">
                  ${g.features.map(ft => `<li>${ft}</li>`).join("")}
                </ul>
              </div>
              <div class="pt-3 border-t border-[var(--border-ui)] flex justify-end">
                ${g.targetView ? `
                  <button onclick="VC.setView('${g.targetView}')" class="text-sm font-semibold text-[#5B6DF6] hover:underline">Open This Screen →</button>
                ` : `
                  <button onclick="VC.toggleDisplayMode(true)" class="text-sm font-semibold text-[var(--text-id)] hover:underline">Preview VC Display →</button>
                `}
              </div>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  function renderDisplayMode() {
    const source = IS_LIVE_API && state.displayBookings.length > 0 ? state.displayBookings : state.bookings;
    const upcoming = source
      .filter(b => b.date >= TODAY && (b.status === "Active" || b.status === "Pending"))
      .sort((a, b) => a.date === b.date ? timeToMins(a.startTime) - timeToMins(b.startTime) : a.date.localeCompare(b.date));
    const todayList = upcoming.filter(b => b.date === TODAY);
    const futureList = upcoming.filter(b => b.date > TODAY);
    const liveNow = todayList.find(b => b.isLive && b.status === "Active") || todayList.find(b => b.status === "Active");
    const nowStr = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });

    return `
      <div class="min-h-screen flex flex-col p-6 sm:p-10 space-y-8" style="background: var(--bg-page); color: var(--text-main)">
        <div class="grad-banner rounded-3xl px-7 py-6 text-white flex flex-wrap items-center justify-between gap-4 shadow-lg">
          <div class="flex items-center gap-4">
            <div class="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center text-xl font-bold">VC</div>
            <div>
              <h1 class="text-2xl sm:text-3xl font-bold tracking-tight">VC Hall — Live & Upcoming Schedule</h1>
              <p class="text-sm sm:text-base text-white/90">${formatDateDMY(TODAY)} · Public Display (No Login Required · Links Hidden)</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-3">
            <span class="px-4 py-2 rounded-full bg-white/20 font-mono text-base font-bold tabular-nums">${nowStr}</span>
            <button onclick="VC.toggleTheme()" class="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-sm font-semibold">
              ${state.theme === "dark" ? "☀ Light" : "🌙 Dark"}
            </button>
            <button onclick="VC.toggleBrowserFullscreen()" class="px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 text-sm font-semibold">
              ⛶ Fullscreen
            </button>
            <button onclick="VC.toggleDisplayMode(false)" class="px-4 py-2 rounded-full bg-white text-[#2D2A55] text-sm font-bold hover:opacity-95">
              Exit Display
            </button>
          </div>
        </div>

        ${liveNow ? `
          <div class="bg-[var(--bg-card)] border-2 border-[#19C39C] rounded-3xl p-6 sm:p-7 shadow-sm flex flex-wrap items-center justify-between gap-4">
            <div class="space-y-1.5">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#19C39C]/15 text-[#10B981] text-xs font-bold uppercase tracking-wider">
                <span class="w-2 h-2 rounded-full bg-[#19C39C] animate-pulse"></span> Current / Next Active Session
              </div>
              <h2 class="text-2xl font-bold text-[var(--text-main)]">${escapeHtml(liveNow.title)}</h2>
              <p class="text-base text-[var(--text-muted)]">
                ${escapeHtml(liveNow.vcOption)} · ${escapeHtml(liveNow.category)} · ${liveNow.participants} participants · Host: ${escapeHtml(liveNow.bookedBy)}
              </p>
            </div>
            <div class="text-right">
              <div class="text-2xl font-mono font-bold tabular-nums" style="color: var(--text-id)">${format12h(liveNow.startTime)} – ${format12h(liveNow.endTime)}</div>
              <div class="text-sm font-semibold mt-1 ${liveNow.avReady ? 'text-[#10B981]' : 'text-[#F59E0B]'}">${liveNow.avReady ? "✓ AV Ready" : "AV Setup Pending"}</div>
            </div>
          </div>
        ` : ""}

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div class="lg:col-span-7 bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-3xl overflow-hidden">
            <div class="teal-header text-white px-6 py-4 flex items-center justify-between">
              <h3 class="text-lg font-bold">Today's Upcoming Meetings (${todayList.length})</h3>
              <span class="text-sm opacity-90">${formatDateDMY(TODAY)}</span>
            </div>
            <div class="divide-y divide-[var(--border-ui)]">
              ${todayList.length === 0 ? `<p class="p-6 text-base text-[var(--text-muted)]">No meetings scheduled for today.</p>` : todayList.map(b => `
                <div class="px-6 py-4 flex flex-wrap items-center justify-between gap-3">
                  <div class="space-y-1">
                    <div class="text-lg font-bold text-[var(--text-main)]">${escapeHtml(b.title)}</div>
                    <div class="text-sm text-[var(--text-muted)]">${escapeHtml(b.vcOption)} · ${escapeHtml(b.category)} · ${b.participants} pax · Host: ${escapeHtml(b.bookedBy)}</div>
                  </div>
                  <div class="flex items-center gap-3">
                    <span class="font-mono text-base font-bold tabular-nums" style="color: var(--text-date)">${format12h(b.startTime)} – ${format12h(b.endTime)}</span>
                    ${statusBadge(b.status)}
                  </div>
                </div>
              `).join("")}
            </div>
          </div>

          <div class="lg:col-span-5 bg-[var(--bg-card)] border border-[var(--border-ui)] rounded-3xl overflow-hidden">
            <div class="px-6 py-4 border-b border-[var(--border-ui)] bg-[var(--bg-subtle)]">
              <h3 class="text-lg font-bold text-[var(--text-main)]">Next Days (${futureList.length})</h3>
            </div>
            <div class="divide-y divide-[var(--border-ui)]">
              ${futureList.length === 0 ? `<p class="p-6 text-base text-[var(--text-muted)]">No future meetings scheduled yet.</p>` : futureList.map(b => `
                <div class="px-6 py-4 space-y-1">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-base font-bold text-[var(--text-main)]">${escapeHtml(b.title)}</span>
                    ${statusBadge(b.status)}
                  </div>
                  <div class="text-sm font-medium" style="color: var(--text-date)">📅 ${formatDateDMY(b.date)} · ${format12h(b.startTime)} – ${format12h(b.endTime)}</div>
                  <div class="text-sm text-[var(--text-muted)]">${escapeHtml(b.vcOption)} · ${escapeHtml(b.category)} · ${b.participants} pax</div>
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderModals() {
    let html = "";

    if (state.approveModal) {
      const m = state.approveModal;
      const orig = state.bookings.find(x => x.id === m.id) || {};
      const endT = addMins(m.startTime, 60);
      const conflict = hasOverlap(m.date, m.startTime, endT, true, m.id);
      const p = Number(m.participants) || 0;
      const isOverMax = p > 250;
      const isGmeetBlocked = p > 100;
      const isPhysicalBlocked = p > 50;

      html += `
        <div class="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <form onsubmit="VC.confirmApproval(event)" class="w-full max-w-lg bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl overflow-hidden shadow-xl border border-[var(--border-ui)]">
            <div class="grad-banner px-5 py-4 text-white flex items-center justify-between">
              <div>
                <h3 class="text-base font-bold">Review, Edit Slot & Confirm (${escapeHtml(m.id)})</h3>
                <p class="text-xs text-white/90">${escapeHtml(orig.title)} · Requested by ${escapeHtml(orig.bookedBy)}</p>
              </div>
              <button type="button" onclick="VC.closeModals()" class="text-xs px-3 py-1 rounded-full bg-white/20 hover:bg-white/30">Close</button>
            </div>
            <div class="p-5 space-y-4 text-sm">
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="font-medium block mb-1">Date (Editable)</label>
                  <input type="date" min="${TODAY}" value="${m.date}" onchange="VC.setApproveField('date', this.value)" class="ui-field w-full px-3.5 py-2 rounded-full border" />
                </div>
                <div>
                  <label class="font-medium block mb-1">1-Hr Slot (Editable)</label>
                  <select onchange="VC.setApproveField('startTime', this.value)" class="ui-field w-full px-3.5 py-2 rounded-full border">
                    ${BASE_SLOTS.map(s => {
                      const occ = hasOverlap(m.date, s, addMins(s, 60), true, m.id);
                      return `<option value="${s}" ${m.startTime === s ? "selected" : ""}>${format12h(s)}–${format12h(addMins(s, 60))} ${occ ? "(Occupied)" : ""}</option>`;
                    }).join("")}
                  </select>
                </div>
              </div>

              <div class="grid ${m.vcOption === "Physical meeting" || isClientLinkOption(m.vcOption) ? "grid-cols-2" : "grid-cols-3"} gap-3">
                <div>
                  <label class="font-medium block mb-1">Meeting Category</label>
                  <select onchange="VC.setApproveField('vcOption', this.value, true)" class="ui-field w-full px-3 py-2 rounded-full border">
                    ${VC_OPTIONS.map(opt => {
                      const isPhys = opt === "Physical meeting";
                      return `<option value="${opt}" ${m.vcOption === opt ? "selected" : ""} ${isPhys && isPhysicalBlocked ? "disabled" : ""}>${opt}</option>`;
                    }).join("")}
                  </select>
                </div>
                <div>
                  <label class="font-medium block mb-1">Participants</label>
                  <input type="number" min="1" max="250" value="${m.participants}" oninput="VC.setApproveField('participants', this.value, true)" class="ui-field w-full px-3 py-2 rounded-full border" />
                </div>
                ${m.vcOption === "Physical meeting" || isClientLinkOption(m.vcOption) ? "" : `
                  <div>
                    <label class="font-medium block mb-1">VC Type</label>
                    <select onchange="VC.setApproveField('category', this.value, true)" class="ui-field w-full px-3 py-2 rounded-full border">
                      <option value="Gmeet" ${m.category === "Gmeet" ? "selected" : ""} ${isGmeetBlocked ? "disabled" : ""}>Gmeet</option>
                      <option value="Zoho meet" ${m.category === "Zoho meet" ? "selected" : ""}>Zoho meet</option>
                    </select>
                  </div>
                `}
              </div>

              ${m.category === "Physical meeting" ? `
                <div class="p-3.5 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-ui)] text-[var(--text-muted)]">
                  Physical meeting will be confirmed (${p} participants, no VC link needed) and emailed to ${escapeHtml(orig.email)}.
                </div>
              ` : isClientLinkOption(m.vcOption) ? `
                <div class="p-3.5 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/35 space-y-1.5">
                  <label class="font-semibold block">Client Meeting Link (Optional — user can also add later)</label>
                  <input type="url" value="${escapeHtml(m.zohoLink)}" oninput="VC.setApproveSilent('zohoLink', this.value)" placeholder="https://..."
                    class="ui-field w-full px-3.5 py-2 rounded-full border" />
                </div>
              ` : m.category === "Zoho meet" ? `
                <div class="p-3.5 rounded-xl bg-[#6366F1]/10 border border-[#6366F1]/35 space-y-1.5">
                  <label class="font-semibold block">Enter Zoho Meet Link <span class="text-[#EF4444]">*</span></label>
                  <input type="url" required value="${escapeHtml(m.zohoLink)}" oninput="VC.setApproveSilent('zohoLink', this.value)" placeholder="https://meet.zoho.com/..."
                    class="ui-field w-full px-3.5 py-2 rounded-full border" />
                </div>
              ` : `
                <div class="p-3.5 rounded-xl bg-[#10B981]/10 border border-[#10B981]/35 text-[#10B981]">
                  Confirming will automatically create a <strong>Google Calendar Event</strong> with a <strong>Gmeet link</strong> and email it to ${escapeHtml(orig.email)}.
                </div>
              `}

              <div>
                <label class="font-medium block mb-1">CC / Copy Emails (Multiple Users)</label>
                <input type="text" value="${escapeHtml(m.ccEmails || "")}" oninput="VC.setApproveSilent('ccEmails', this.value)" placeholder="user1@org, user2@org"
                  class="ui-field w-full px-3.5 py-2 rounded-full border" />
              </div>

              <div>
                <label class="font-medium block mb-1">Admin Confirmation Note (Optional)</label>
                <input type="text" value="${escapeHtml(m.adminNote)}" oninput="VC.setApproveSilent('adminNote', this.value)" placeholder="e.g. Slot adjusted / AV assigned"
                  class="ui-field w-full px-3.5 py-2 rounded-full border" />
              </div>

              ${conflict ? `<div class="p-3 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/35 text-[#EF4444]">Conflict with "${escapeHtml(conflict.title)}". Pick another slot.</div>` : ""}
              ${isOverMax ? `<div class="p-3 rounded-xl bg-[#EF4444]/10 border border-[#EF4444]/35 text-[#EF4444]">Maximum allowed participants is 250.</div>` : ""}

              <div class="flex justify-end gap-2 pt-2 border-t border-[var(--border-ui)]">
                <button type="button" onclick="VC.closeModals()" class="px-4 py-2 rounded-full border border-[var(--border-input)]">Cancel</button>
                <button type="submit" ${conflict || isOverMax ? "disabled" : ""} class="grad-cta text-white px-5 py-2 rounded-full font-semibold disabled:opacity-40">
                  Confirm & Notify User
                </button>
              </div>
            </div>
          </form>
        </div>
      `;
    }

    if (state.rejectModal) {
      const r = state.rejectModal;
      html += `
        <div class="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <form onsubmit="VC.confirmReject(event)" class="w-full max-w-md bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl p-6 space-y-4 shadow-xl border border-[var(--border-ui)] text-sm">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-bold">Reject & Suggest Revised Time</h3>
              <button type="button" onclick="VC.closeModals()" class="px-3 py-1 rounded-full border border-[var(--border-input)] text-xs">Close</button>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="font-medium block mb-1">Revised Date</label>
                <input type="date" min="${TODAY}" value="${r.suggestedDate}" onchange="VC.setRejectSilent('suggestedDate', this.value)" class="ui-field w-full px-3.5 py-2 rounded-full border" />
              </div>
              <div>
                <label class="font-medium block mb-1">Revised 1-Hr Slot</label>
                <select onchange="VC.setRejectSilent('suggestedTime', this.value)" class="ui-field w-full px-3.5 py-2 rounded-full border">
                  ${BASE_SLOTS.map(s => `<option value="${s}" ${r.suggestedTime === s ? "selected" : ""}>${format12h(s)}–${format12h(addMins(s, 60))}</option>`).join("")}
                </select>
              </div>
            </div>
            <div>
              <label class="font-medium block mb-1">CC / Copy Emails (Optional)</label>
              <input type="text" value="${escapeHtml(r.ccEmails || "")}" oninput="VC.setRejectSilent('ccEmails', this.value)" placeholder="user1@org, user2@org" class="ui-field w-full px-3.5 py-2 rounded-full border" />
            </div>
            <div>
              <label class="font-medium block mb-1">Rejection Note (Sent via Email)</label>
              <input type="text" required value="${escapeHtml(r.reason)}" oninput="VC.setRejectSilent('reason', this.value)" class="ui-field w-full px-3.5 py-2 rounded-full border" />
            </div>
            <div class="flex justify-end gap-2">
              <button type="button" onclick="VC.closeModals()" class="px-4 py-2 rounded-full border border-[var(--border-input)]">Cancel</button>
              <button type="submit" class="px-5 py-2 rounded-full font-semibold bg-[#EF4444] text-white">Reject & Send Email</button>
            </div>
          </form>
        </div>
      `;
    }

    if (state.extendModal) {
      const ex = state.extendModal;
      const target = state.bookings.find(x => x.id === ex.id) || {};
      const affected = target.id ? state.bookings.filter(b => b.id !== target.id && b.date === target.date && (b.status === "Active" || b.status === "Pending") && timeToMins(b.startTime) >= timeToMins(target.endTime)) : [];
      html += `
        <div class="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <form onsubmit="VC.confirmExtend(event)" class="w-full max-w-md bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl p-6 space-y-4 shadow-xl border border-[var(--border-ui)] text-sm">
            <div class="flex items-center justify-between">
              <h3 class="text-base font-bold">Extend Live Meeting</h3>
              <button type="button" onclick="VC.closeModals()" class="px-3 py-1 rounded-full border border-[var(--border-input)] text-xs">Close</button>
            </div>
            <p class="text-[var(--text-muted)]">Extending <strong class="text-[var(--text-main)]">${escapeHtml(target.title)}</strong> will shift <strong>${affected.length}</strong> later meeting(s) today and email all affected users.</p>
            <div class="grid grid-cols-3 gap-2">
              ${[15, 30, 60].map(mins => `
                <button type="button" onclick="VC.setExtendMins(${mins})"
                  class="py-2 rounded-full font-semibold border ${ex.extraMins === mins ? 'grad-pill text-white border-transparent' : 'border-[var(--border-input)] text-[var(--text-main)]'}">
                  +${mins} min
                </button>
              `).join("")}
            </div>
            <div class="flex justify-end gap-2">
              <button type="button" onclick="VC.closeModals()" class="px-4 py-2 rounded-full border border-[var(--border-input)]">Cancel</button>
              <button type="submit" class="grad-cta text-white px-5 py-2 rounded-full font-semibold">Extend & Notify Users</button>
            </div>
          </form>
        </div>
      `;
    }

    if (state.editUserModal) {
      const u = state.editUserModal;
      const canAssignAdmin = state.role === "SuperAdmin";
      html += `
        <div class="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <form onsubmit="VC.saveEditUser(event)" class="w-full max-w-md bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl overflow-hidden shadow-xl border border-[var(--border-ui)]">
            <div class="grad-banner px-5 py-4 text-white flex items-center justify-between">
              <h3 class="text-base font-bold">Edit User (${escapeHtml(u.id)})</h3>
              <button type="button" onclick="VC.closeModals()" class="text-xs px-3 py-1 rounded-full bg-white/20">Close</button>
            </div>
            <div class="p-5 space-y-3.5 text-sm">
              <div>
                <label class="font-medium block mb-1">Full Name</label>
                <input type="text" required value="${escapeHtml(u.name)}" oninput="VC.setEditUserSilent('name', this.value)" class="ui-field w-full px-4 py-2 rounded-full border" />
              </div>
              <div>
                <label class="font-medium block mb-1">Work Email</label>
                <input type="email" required value="${escapeHtml(u.email)}" oninput="VC.setEditUserSilent('email', this.value)" class="ui-field w-full px-4 py-2 rounded-full border" />
              </div>
              <div>
                <label class="font-medium block mb-1">Section</label>
                <input type="text" value="${escapeHtml(u.dept)}" oninput="VC.setEditUserSilent('dept', this.value)" class="ui-field w-full px-4 py-2 rounded-full border" />
              </div>
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="font-medium block mb-1">Role</label>
                  <select ${canAssignAdmin ? "" : "disabled"} onchange="VC.setEditUserSilent('role', this.value)" class="ui-field w-full px-3.5 py-2 rounded-full border">
                    <option value="User" ${u.role === "User" ? "selected" : ""}>User</option>
                    ${canAssignAdmin ? `
                      <option value="VC Admin" ${u.role === "VC Admin" ? "selected" : ""}>VC Admin</option>
                      <option value="Monitoring Admin" ${u.role === "Monitoring Admin" ? "selected" : ""}>Monitoring Admin</option>
                      <option value="SuperAdmin" ${u.role === "SuperAdmin" ? "selected" : ""}>SuperAdmin</option>
                    ` : ""}
                  </select>
                </div>
                <div>
                  <label class="font-medium block mb-1">Status</label>
                  <select onchange="VC.setEditUserSilent('status', this.value)" class="ui-field w-full px-3.5 py-2 rounded-full border">
                    <option value="Active" ${u.status === "Active" ? "selected" : ""}>Active</option>
                    <option value="Suspended" ${u.status === "Suspended" ? "selected" : ""}>Suspended</option>
                  </select>
                </div>
              </div>
              <div class="flex justify-end gap-2 pt-2 border-t border-[var(--border-ui)]">
                <button type="button" onclick="VC.closeModals()" class="px-4 py-2 rounded-full border border-[var(--border-input)]">Cancel</button>
                <button type="submit" class="grad-cta text-white px-5 py-2 rounded-full font-semibold">Save Changes</button>
              </div>
            </div>
          </form>
        </div>
      `;
    }

    if (state.deleteUserModal) {
      const d = state.deleteUserModal;
      html += `
        <div class="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div class="w-full max-w-sm bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl p-6 space-y-4 shadow-xl border border-[var(--border-ui)] text-sm">
            <h3 class="text-base font-bold text-[#EF4444]">Delete User</h3>
            <p class="text-[var(--text-muted)]">Remove <strong class="text-[var(--text-main)]">${escapeHtml(d.name)}</strong> (${escapeHtml(d.email)}, ${escapeHtml(d.role)}) from OTP access?</p>
            <div class="flex justify-end gap-2">
              <button type="button" onclick="VC.closeModals()" class="px-4 py-2 rounded-full border border-[var(--border-input)]">Cancel</button>
              <button type="button" onclick="VC.confirmDeleteUser()" class="px-5 py-2 rounded-full font-semibold bg-[#EF4444] text-white">Delete User</button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.linkModal) {
      const lm = state.linkModal;
      html += `
        <div class="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <form onsubmit="VC.saveClientLink(event)" class="w-full max-w-md bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl overflow-hidden shadow-xl border border-[var(--border-ui)]">
            <div class="grad-banner px-5 py-4 text-white flex items-center justify-between">
              <div>
                <h3 class="text-base font-bold">Client Meeting Link (${escapeHtml(lm.id)})</h3>
                <p class="text-xs text-white/90">${escapeHtml(lm.title)}</p>
              </div>
              <button type="button" onclick="VC.closeModals()" class="text-xs px-3 py-1 rounded-full bg-white/20">Close</button>
            </div>
            <div class="p-5 space-y-4 text-sm">
              <div>
                <label class="font-medium block mb-1">Client Meeting URL</label>
                <input type="url" required value="${escapeHtml(lm.meetLink)}" oninput="VC.setLinkModalVal(this.value)" placeholder="https://..."
                  class="ui-field w-full px-4 py-2.5 rounded-full border" />
              </div>
              <div class="flex justify-end gap-2 pt-2 border-t border-[var(--border-ui)]">
                <button type="button" onclick="VC.closeModals()" class="px-4 py-2 rounded-full border border-[var(--border-input)]">Cancel</button>
                <button type="submit" class="grad-cta text-white px-5 py-2 rounded-full font-semibold">Save Link</button>
              </div>
            </div>
          </form>
        </div>
      `;
    }

    if (state.pendingSlotConfirmModal) {
      const hits = state.pendingSlotConfirmModal.hits || [];
      html += `
        <div class="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div class="w-full max-w-md bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl p-6 space-y-4 shadow-xl border border-[#F59E0B]/50 text-sm">
            <h3 class="text-base font-bold text-[#F59E0B]">Slot Already Requested (Pending Approval)</h3>
            <p class="text-[var(--text-muted)]">Another user has already requested the following slot(s). Do you still want to book?</p>
            <div class="space-y-2 max-h-40 overflow-y-auto">
              ${hits.map(h => `
                <div class="p-3 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-ui)] text-xs">
                  <div class="font-semibold text-[var(--text-main)]">📅 ${formatDateDMY(h.date)} · ${format12h(h.slot)} – ${format12h(h.endTime)}</div>
                  <div class="text-[var(--text-muted)]">Requested by ${escapeHtml(h.bookedBy)} (${escapeHtml(h.existingTitle)})</div>
                </div>
              `).join("")}
            </div>
            <div class="flex justify-end gap-2 pt-2 border-t border-[var(--border-ui)]">
              <button type="button" onclick="VC.closeModals()" class="px-4 py-2 rounded-full border border-[var(--border-input)]">Cancel</button>
              <button type="button" onclick="VC.confirmPendingSlotBooking()" class="grad-cta text-white px-5 py-2 rounded-full font-semibold">Yes, Still Book</button>
            </div>
          </div>
        </div>
      `;
    }

    if (state.otpModal) {
      const isBookingOtp = state.otpMode === "booking";
      html += `
        <div class="fixed inset-0 z-50 bg-black/55 flex items-center justify-center p-4">
          <div class="w-full max-w-sm bg-[var(--bg-card)] text-[var(--text-main)] rounded-2xl overflow-hidden shadow-xl border border-[var(--border-ui)]">
            <div class="grad-banner px-5 py-4 text-white flex items-center justify-between">
              <h3 class="text-base font-bold">${isBookingOtp ? "Verify OTP Before Booking" : "OTP Login"}</h3>
              <button onclick="VC.closeModals()" class="text-xs px-3 py-1 rounded-full bg-white/20">Close</button>
            </div>
            <div class="p-5 space-y-3.5 text-sm">
              ${state.otpStep === "email" ? (isBookingOtp ? `
                <p class="text-xs text-[var(--text-muted)]">Only onboarded users can book VC slots. Enter your work email to receive a 6-digit OTP.</p>
                <input id="otp-email" type="email" value="${escapeHtml(state.otpEmail)}" placeholder="name@organization.org" class="ui-field w-full px-4 py-2.5 rounded-full border" />
                ${state.otpError ? `<div class="text-[#EF4444]">${escapeHtml(state.otpError)}</div>` : ""}
                <button onclick="VC.sendOtp()" class="w-full grad-cta text-white py-2.5 rounded-full font-semibold">Send 6-Digit OTP</button>
              ` : `
                <label class="font-semibold block text-[var(--text-main)]">Select Role</label>
                <select id="login-role" onchange="VC.setLoginRole(this.value)" class="ui-field w-full px-4 py-2.5 rounded-full border">
                  ${["SuperAdmin", "VC Admin", "Monitoring Admin"].map(r => `<option value="${r}" ${state.loginRole === r ? "selected" : ""}>${r}</option>`).join("")}
                </select>
                ${state.otpError ? `<div class="text-[#EF4444]">${escapeHtml(state.otpError)}</div>` : ""}
                <button onclick="VC.sendOtp()" class="w-full grad-cta text-white py-2.5 rounded-full font-semibold">
                  ${state.loginRole === "VC Admin" ? "Continue (Password)" : "Send 6-Digit OTP"}
                </button>
              `) : state.otpStep === "password" ? `
                <div class="p-3 rounded-xl bg-[#6366F1]/15 text-xs">VC Admin account: <strong>${escapeHtml(state.otpEmail)}</strong></div>
                <input id="otp-password" type="password" placeholder="Enter VC Admin Password" class="ui-field w-full px-4 py-2.5 rounded-full border" />
                ${state.otpError ? `<div class="text-[#EF4444]">${escapeHtml(state.otpError)}</div>` : ""}
                <div class="flex gap-2">
                  <button onclick="VC.backToEmail()" class="px-4 py-2.5 rounded-full border border-[var(--border-input)]">Back</button>
                  <button onclick="VC.verifyPassword()" class="flex-1 grad-cta text-white py-2.5 rounded-full font-semibold">Sign In</button>
                </div>
              ` : `
                ${!IS_LIVE_API ? `<div class="p-3 rounded-xl bg-[#6366F1]/15">Local test OTP: <strong class="font-mono">${escapeHtml(state.otpCode)}</strong></div>` : `<div class="p-3 rounded-xl bg-[#6366F1]/15">Enter the 6-digit OTP sent to <strong>${escapeHtml(state.otpEmail)}</strong>.</div>`}
                <input id="otp-code" type="text" maxlength="6" placeholder="Enter 6-digit OTP" class="ui-field w-full px-4 py-2.5 rounded-full font-mono tracking-widest border" />
                ${state.otpError ? `<div class="text-[#EF4444]">${escapeHtml(state.otpError)}</div>` : ""}
                <div class="flex gap-2">
                  <button onclick="VC.backToEmail()" class="px-4 py-2.5 rounded-full border border-[var(--border-input)]">Back</button>
                  <button onclick="VC.verifyOtp()" class="flex-1 grad-cta text-white py-2.5 rounded-full font-semibold">${isBookingOtp ? "Verify & Submit Booking" : "Verify & Sign In"}</button>
                </div>
              `}
            </div>
          </div>
        </div>
      `;
    }
    return html;
  }

  function render() {
    const app = document.getElementById("app");
    if (!app) return;
    app.className = `min-h-screen flex flex-col ${state.theme === "dark" ? "theme-dark" : "theme-light"}`;
    app.style.backgroundColor = "var(--bg-page)";
    app.style.color = "var(--text-main)";

    if (state.displayMode) {
      app.innerHTML = renderDisplayMode();
      return;
    }

    if (!isAdminRole() && ["approvals", "users", "mail", "audit"].includes(state.view)) state.view = "overview";
    if ((!state.isAuthenticated || state.role === "User") && state.view === "monitoring") state.view = "overview";

    let page = "";
    if (state.view === "overview") page = renderOverview();
    else if (state.view === "book") page = renderBookView();
    else if (state.view === "history") page = renderHistory();
    else if (state.view === "approvals") page = renderApprovals();
    else if (state.view === "users") page = renderUsersView();
    else if (state.view === "monitoring") page = renderMonitoringView();
    else if (state.view === "audit") page = renderAuditLogsView();
    else if (state.view === "mail") page = renderMailOutbox();
    else if (state.view === "learn") page = renderLearnView();

    app.innerHTML = `
      ${renderTopHeader()}
      <div class="flex-1 flex min-w-0">
        ${renderSidebar()}
        <main class="flex-1 min-w-0 p-5 sm:p-8 max-w-6xl mx-auto w-full">${page}</main>
      </div>
      ${renderModals()}
      ${state.loading ? `<div class="fixed top-4 right-4 z-50 px-4 py-2 rounded-full bg-[var(--bg-card)] border border-[var(--border-ui)] text-xs font-semibold shadow-md">Syncing...</div>` : ""}
      ${state.toast ? `
        <div class="fixed bottom-5 right-5 z-50 max-w-md px-5 py-3 rounded-xl border text-sm font-medium shadow-lg bg-[var(--bg-card)] ${state.toast.tone === 'error' ? 'border-[#EF4444] text-[#EF4444]' : 'border-[#19C39C] text-[#10B981]'}">
          ${escapeHtml(state.toast.msg)}
        </div>
      ` : ""}
    `;
  }

  window.VC = {
    setView(v) { state.view = v; state.mobileMenu = false; render(); },
    setLearnTab(t) { state.learnTab = t; render(); },
    toggleMobileMenu() { state.mobileMenu = !state.mobileMenu; render(); },
    toggleTheme,
    switchRole,
    signOut,
    toggleDisplayMode,
    toggleBrowserFullscreen,
    selectDate(d) { state.selectedDate = d; render(); },
    backToToday() { state.selectedDate = TODAY; state.calYear = todayY; state.calMonth = todayM - 1; render(); },
    prevMonth() { state.calMonth = state.calMonth === 0 ? 11 : state.calMonth - 1; if (state.calMonth === 11) state.calYear--; render(); },
    nextMonth() { state.calMonth = state.calMonth === 11 ? 0 : state.calMonth + 1; if (state.calMonth === 0) state.calYear++; render(); },
    jumpToBookSlot,
    toggleBookSlot,
    onBookDateChange,
    setBookField(k, v, enforce = false) { state.bookForm[k] = v; if (enforce) enforceBookingConstraints(state.bookForm); render(); },
    setBookFieldSilent(k, v) { state.bookForm[k] = v; },
    appendBookCc(email) { appendCcEmail(email, state.bookForm); },
    submitBookingRequest,
    confirmPendingSlotBooking() { submitBookingRequest(null, true); },
    openApproveModal,
    setApproveField(k, v, enforce = false) { state.approveModal[k] = v; if (enforce) enforceBookingConstraints(state.approveModal); render(); },
    setApproveSilent(k, v) { state.approveModal[k] = v; },
    confirmApproval,
    openRejectModal,
    setRejectSilent(k, v) { state.rejectModal[k] = v; },
    confirmReject,
    adminCancelBooking,
    userCancelOwnBooking,
    openExtendModal,
    setExtendMins(m) { state.extendModal.extraMins = m; render(); },
    confirmExtend,
    toggleAvReady,
    onboardUser,
    setBulkUsersText(v) { state.bulkUsersText = v; },
    bulkOnboardUsers,
    openEditUserModal,
    setEditUserSilent(k, v) { state.editUserModal[k] = v; },
    saveEditUser,
    toggleUserStatus,
    openDeleteUserModal,
    confirmDeleteUser,
    setHistorySearch(v) { state.historySearch = v; render(); },
    setHistoryFilter(v) { state.historyFilter = v; render(); },
    exportHistoryCsv,
    copyInviteMessage,
    openLinkModal,
    setLinkModalVal(v) { if (state.linkModal) state.linkModal.meetLink = v; },
    saveClientLink,
    openOtpModal(mode = "login") { state.otpMode = mode; state.otpModal = true; state.otpStep = "email"; state.otpError = ""; render(); },
    setLoginRole(r) { state.loginRole = r; render(); },
    backToEmail() { state.otpStep = "email"; state.otpError = ""; render(); },
    sendOtp,
    verifyOtp,
    verifyPassword,
    closeModals() {
      state.approveModal = null;
      state.rejectModal = null;
      state.extendModal = null;
      state.editUserModal = null;
      state.deleteUserModal = null;
      state.linkModal = null;
      state.pendingSlotConfirmModal = null;
      state.otpModal = false;
      render();
    }
  };

  render();
  if (IS_LIVE_API) {
    if (state.displayMode || !state.token) {
      loadPublicDisplay().then(() => {
        if (!state.token && state.displayBookings.length > 0) {
          state.bookings = state.displayBookings;
          render();
        }
      });
    } else if (state.token) {
      loadBootstrap();
    }
  }
})();
