/**
 * VC Hall booking Portal — Google Apps Script Backend
 * Bound to a Google Sheet with tabs: Users, Bookings, OTP_Codes, Settings, Audit_Logs
 * Enable Advanced Google Service: Google Calendar API (v3) as "Calendar"
 */

const SHEETS = {
  USERS: "Users",
  BOOKINGS: "Bookings",
  OTP: "OTP_Codes",
  SETTINGS: "Settings",
  AUDIT: "Audit_Logs"
};

const HEADERS = {
  Users: ["user_id", "name", "email", "department", "role", "status", "onboarded_by", "created_at"],
  Bookings: [
    "booking_id", "date", "start_time", "end_time", "title", "category",
    "meet_link", "calendar_event_id", "vc_option", "participants", "cc_emails",
    "booked_by_name", "booked_by_email", "status", "notes", "av_ready", "shifted_mins", "updated_at"
  ],
  OTP_Codes: ["email", "otp_hash", "expires_at", "attempts", "used"],
  Settings: ["key", "value"],
  Audit_Logs: ["timestamp", "actor_email", "actor_role", "action", "target_id", "detail"]
};

const SESSION_TTL_SECONDS = 21600; // 6 hours
const OTP_TTL_MINUTES = 10;

/**
 * Run this once from the Apps Script editor to initialize all sheets & seed the initial SuperAdmin.
 */
function setupDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(HEADERS).forEach((name) => {
    let sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS[name]);
      sheet.getRange(1, 1, 1, HEADERS[name].length).setFontWeight("bold");
    }
  });

  const usersSheet = ss.getSheetByName(SHEETS.USERS);
  if (usersSheet.getLastRow() === 1) {
    const ownerEmail = (Session.getActiveUser().getEmail() || "admin@enterprise.org").toLowerCase();
    usersSheet.appendRow([
      "U-01", "Portal SuperAdmin", ownerEmail, "IT / Admin", "SuperAdmin", "Active", "SYSTEM", nowIso_()
    ]);
  }
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "";
  if (action === "publicDisplay") {
    return jsonResponse_(getPublicDisplayData_());
  }
  return jsonResponse_({ ok: true, service: "VC Hall booking Portal API", status: "ready" });
}

function doPost(e) {
  try {
    const body = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const action = body.action;

    if (action === "getPublicDisplayData") return jsonResponse_(getPublicDisplayData_());
    if (action === "requestOtp") return jsonResponse_(requestOtp_(body));
    if (action === "verifyOtp") return jsonResponse_(verifyOtp_(body));

    const session = requireSession_(body.token);

    switch (action) {
      case "getBootstrapData":
        return jsonResponse_(getBootstrapData_(session));
      case "createBooking":
        return jsonResponse_(withLock_(() => createBooking_(session, body)));
      case "approveBooking":
        requireAdmin_(session);
        return jsonResponse_(withLock_(() => approveBooking_(session, body)));
      case "rejectBooking":
        requireAdmin_(session);
        return jsonResponse_(withLock_(() => rejectBooking_(session, body)));
      case "cancelBooking":
        return jsonResponse_(withLock_(() => cancelBooking_(session, body)));
      case "extendMeeting":
        requireAdmin_(session);
        return jsonResponse_(withLock_(() => extendMeeting_(session, body)));
      case "toggleAvReady":
        requireStaff_(session);
        return jsonResponse_(withLock_(() => toggleAvReady_(session, body)));
      case "onboardUser":
        requireAdmin_(session);
        return jsonResponse_(withLock_(() => onboardUser_(session, body)));
      case "bulkOnboardUsers":
        requireAdmin_(session);
        return jsonResponse_(withLock_(() => bulkOnboardUsers_(session, body)));
      case "editUser":
        requireAdmin_(session);
        return jsonResponse_(withLock_(() => editUser_(session, body)));
      case "deleteUser":
        requireAdmin_(session);
        return jsonResponse_(withLock_(() => deleteUser_(session, body)));
      default:
        return jsonResponse_({ ok: false, error: "Unknown action: " + action });
    }
  } catch (err) {
    return jsonResponse_({
      ok: false,
      code: err.code || "ERROR",
      error: err.message || String(err)
    });
  }
}

// --- Auth & Session ---

function requestOtp_(body) {
  const email = String(body.email || "").trim().toLowerCase();
  if (!email || email.indexOf("@") === -1) throw new Error("Valid work email is required.");

  const users = readObjects_(SHEETS.USERS);
  const user = users.find((u) => String(u.email).toLowerCase() === email);
  if (!user) throw new Error("Email not onboarded by Admin.");
  if (user.status !== "Active") throw new Error("Account is Suspended.");

  const otp = String(Math.floor(100000 + Math.random() * 900000));
  const hash = sha256_(email + ":" + otp);
  const expiresAt = new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000).toISOString();

  const sheet = getSheet_(SHEETS.OTP);
  sheet.appendRow([email, hash, expiresAt, 0, false]);

  MailApp.sendEmail({
    to: email,
    subject: "Login OTP: " + otp + " — VC Hall booking Portal",
    body: "Hello " + user.name + ",\n\nYour 6-digit one-time login code is: " + otp + "\nThis code expires in " + OTP_TTL_MINUTES + " minutes."
  });

  return { ok: true, message: "OTP sent to " + email };
}

function verifyOtp_(body) {
  const email = String(body.email || "").trim().toLowerCase();
  const otp = String(body.otp || "").trim();
  if (!email || !otp) throw new Error("Email and OTP are required.");

  const sheet = getSheet_(SHEETS.OTP);
  const rows = sheet.getDataRange().getValues();
  let matchRow = -1;
  for (let i = rows.length - 1; i >= 1; i--) {
    if (String(rows[i][0]).toLowerCase() === email && rows[i][4] !== true && rows[i][4] !== "TRUE") {
      matchRow = i + 1; // 1-indexed
      break;
    }
  }
  if (matchRow === -1) throw new Error("No active OTP found. Please request a new code.");

  const rowVals = rows[matchRow - 1];
  const expiresAt = new Date(rowVals[2]).getTime();
  const attempts = Number(rowVals[3]) || 0;
  if (Date.now() > expiresAt) throw new Error("OTP expired. Please request a new code.");
  if (attempts >= 5) throw new Error("Too many failed attempts. Request a new OTP.");

  const expectedHash = rowVals[1];
  if (sha256_(email + ":" + otp) !== expectedHash) {
    sheet.getRange(matchRow, 4).setValue(attempts + 1);
    throw new Error("Incorrect OTP. Please retry.");
  }

  sheet.getRange(matchRow, 5).setValue(true);

  const users = readObjects_(SHEETS.USERS);
  const user = users.find((u) => String(u.email).toLowerCase() === email && u.status === "Active");
  if (!user) throw new Error("User account is not active.");

  const token = Utilities.getUuid();
  const sessionObj = { email: user.email, name: user.name, role: user.role };
  CacheService.getScriptCache().put("sess_" + token, JSON.stringify(sessionObj), SESSION_TTL_SECONDS);

  return { ok: true, token: token, user: sessionObj };
}

function requireSession_(token) {
  if (!token) {
    const e = new Error("Session expired. Please sign in.");
    e.code = "UNAUTHORIZED";
    throw e;
  }
  const raw = CacheService.getScriptCache().get("sess_" + token);
  if (!raw) {
    const e = new Error("Session expired. Please sign in.");
    e.code = "UNAUTHORIZED";
    throw e;
  }
  return JSON.parse(raw);
}

function isAdminRole_(role) {
  return role === "VC Admin" || role === "SuperAdmin";
}

function requireAdmin_(session) {
  if (!isAdminRole_(session.role)) throw new Error("Admin privileges required.");
}

function requireStaff_(session) {
  if (session.role === "User") throw new Error("Staff privileges required.");
}

// --- Read Endpoints ---

function getPublicDisplayData_() {
  const today = todayIso_();
  const bookings = readObjects_(SHEETS.BOOKINGS)
    .filter((b) => String(b.date) >= today && (b.status === "Active" || b.status === "Pending"))
    .map((b) => ({
      id: b.booking_id,
      date: b.date,
      startTime: b.start_time,
      endTime: b.end_time,
      title: b.title,
      category: b.category,
      vcOption: b.vc_option,
      participants: Number(b.participants) || 0,
      bookedBy: b.booked_by_name,
      status: b.status,
      avReady: b.av_ready === true || b.av_ready === "TRUE",
      shiftedMins: Number(b.shifted_mins) || 0
    }));
  return { ok: true, bookings: bookings };
}

function getBootstrapData_(session) {
  const isUser = session.role === "User";
  const me = session.email.toLowerCase();

  const bookings = readObjects_(SHEETS.BOOKINGS).map((b) => {
    const isOwner = String(b.booked_by_email).toLowerCase() === me;
    return {
      id: b.booking_id,
      date: b.date,
      startTime: b.start_time,
      endTime: b.end_time,
      title: b.title,
      category: b.category,
      meetLink: !isUser || isOwner ? b.meet_link : "",
      vcOption: b.vc_option,
      participants: Number(b.participants) || 0,
      ccEmails: b.cc_emails || "",
      bookedBy: b.booked_by_name,
      email: b.booked_by_email,
      status: b.status,
      notes: b.notes || "",
      avReady: b.av_ready === true || b.av_ready === "TRUE",
      shiftedMins: Number(b.shifted_mins) || 0
    };
  }).reverse();

  const users = readObjects_(SHEETS.USERS).map((u) => ({
    id: u.user_id,
    name: u.name,
    email: u.email,
    dept: u.department,
    role: isUser ? "User" : u.role,
    status: u.status
  }));

  const auditLogs = session.role === "SuperAdmin"
    ? readObjects_(SHEETS.AUDIT).map((a) => ({
        ts: a.timestamp,
        actor: a.actor_email,
        role: a.actor_role,
        action: a.action,
        target: a.target_id,
        detail: a.detail
      })).reverse()
    : [];

  return { ok: true, user: session, bookings: bookings, users: users, auditLogs: auditLogs, emails: [] };
}

// --- Booking Mutations ---

function validateBookingRules_(dateStr, vcOption, category, participants) {
  const today = todayIso_();
  if (!dateStr || dateStr < today) throw new Error("Past dates cannot be booked.");
  const p = Number(participants) || 0;
  if (p < 1 || p > 250) throw new Error("Participants must be between 1 and 250.");
  if (category === "Physical meeting" && p > 50) throw new Error("Physical meeting limit is 50 participants.");
  if (p > 100 && category !== "Zoho meet") throw new Error("For 101–250 participants, only Zoho meet is available.");
  if (vcOption === "Link Only" && category === "Physical meeting") throw new Error("Link Only cannot be used with Physical meeting.");
}

function createBooking_(session, body) {
  const dateStr = String(body.date || "");
  const slots = Array.isArray(body.slots) ? body.slots : [];
  const repeatWeeks = Math.max(1, Math.min(4, Number(body.repeatWeeks) || 1));
  const vcOption = String(body.vcOption || "Hall VC");
  const category = String(body.category || "Gmeet");
  const participants = Number(body.participants) || 0;
  const ccEmails = parseCc_(body.ccEmails).join(", ");
  const title = String(body.title || "").trim();
  const notes = String(body.notes || "").trim();

  if (!title) throw new Error("Meeting subject is required.");
  if (slots.length === 0) throw new Error("Select at least one 1-hour slot.");
  validateBookingRules_(dateStr, vcOption, category, participants);

  const sheet = getSheet_(SHEETS.BOOKINGS);
  const existing = readObjects_(SHEETS.BOOKINGS);
  const createdIds = [];
  let skipped = 0;

  for (let w = 0; w < repeatWeeks; w++) {
    const dStr = addDaysIso_(dateStr, w * 7);
    slots.forEach((slot) => {
      const endTime = addMins_(slot, 60);
      if (findOverlap_(existing, dStr, slot, endTime, null)) {
        skipped++;
        return;
      }

      const id = "#VC" + dStr.replace(/-/g, "").slice(2) + String(existing.length + createdIds.length + 1).padStart(2, "0");
      const autoConfirm = isAdminRole_(session.role) && category !== "Zoho meet";
      let meetLink = "";
      let calEventId = "";

      if (autoConfirm && category === "Gmeet") {
        const cal = createGmeetEvent_(title, dStr, slot, endTime, session.email, ccEmails, vcOption, participants, notes);
        meetLink = cal.meetLink;
        calEventId = cal.eventId;
      }

      const status = autoConfirm ? "Active" : "Pending";
      sheet.appendRow([
        id, dStr, slot, endTime, title, category,
        meetLink, calEventId, vcOption, participants, ccEmails,
        session.name, session.email, status, notes, false, 0, nowIso_()
      ]);

      existing.push({ booking_id: id, date: dStr, start_time: slot, end_time: endTime, status: status });
      createdIds.push(id);

      if (autoConfirm) {
        sendMailWithCc_(
          session.email,
          ccEmails,
          "Confirmed: " + title + " [" + category + "]",
          "Booking " + id + " confirmed for " + dStr + " (" + slot + "–" + endTime + ").\nOption: " + vcOption + " | Participants: " + participants + (meetLink ? "\nGmeet Link: " + meetLink : "")
        );
        appendAudit_(session, "BOOK_CONFIRM", id, vcOption + " · " + category + " (" + dStr + " " + slot + ")");
      } else {
        appendAudit_(session, "BOOK_REQUEST", id, vcOption + " · " + category + " (" + dStr + " " + slot + ")");
      }
    });
  }

  if (createdIds.length === 0) throw new Error("All selected slots are already occupied.");

  return {
    ok: true,
    ids: createdIds,
    message: "Submitted " + createdIds.length + " booking(s)" + (skipped ? " (" + skipped + " skipped)" : "")
  };
}

function approveBooking_(session, body) {
  const id = String(body.id || "");
  const dateStr = String(body.date || "");
  const startTime = String(body.startTime || "");
  const endTime = addMins_(startTime, 60);
  const vcOption = String(body.vcOption || "");
  const participants = Number(body.participants) || 0;
  const category = String(body.category || "");
  const ccEmails = parseCc_(body.ccEmails).join(", ");
  const zohoLink = String(body.zohoLink || "").trim();
  const adminNote = String(body.adminNote || "").trim();

  validateBookingRules_(dateStr, vcOption, category, participants);
  if (category === "Zoho meet" && !zohoLink) throw new Error("Zoho Meet link is required.");

  const all = readObjects_(SHEETS.BOOKINGS);
  const conflict = findOverlap_(all, dateStr, startTime, endTime, id);
  if (conflict) throw new Error("Slot conflicts with " + conflict.title);

  const rowIdx = findRowIndexByCol_(SHEETS.BOOKINGS, 1, id);
  if (rowIdx === -1) throw new Error("Booking not found.");

  const sheet = getSheet_(SHEETS.BOOKINGS);
  const orig = all.find((b) => b.booking_id === id);
  let meetLink = "";
  let calEventId = orig.calendar_event_id || "";

  if (category === "Gmeet") {
    const cal = createGmeetEvent_(orig.title, dateStr, startTime, endTime, orig.booked_by_email, ccEmails, vcOption, participants, orig.notes);
    meetLink = cal.meetLink;
    calEventId = cal.eventId;
  } else if (category === "Zoho meet") {
    meetLink = zohoLink;
  }

  sheet.getRange(rowIdx, 2, 1, 10).setValues([[
    dateStr, startTime, endTime, orig.title, category, meetLink, calEventId, vcOption, participants, ccEmails
  ]]);
  sheet.getRange(rowIdx, 14).setValue("Active");
  sheet.getRange(rowIdx, 18).setValue(nowIso_());

  sendMailWithCc_(
    orig.booked_by_email,
    ccEmails,
    "Approved: " + orig.title + " [" + category + "]",
    "Your booking " + id + " is confirmed for " + dateStr + " (" + startTime + "–" + endTime + ").\nOption: " + vcOption + " | Participants: " + participants +
    (meetLink ? "\nMeeting Link: " + meetLink : "") +
    (adminNote ? "\nAdmin Note: " + adminNote : "")
  );
  appendAudit_(session, "BOOK_CONFIRM", id, category + " · " + vcOption + " (" + dateStr + " " + startTime + ")");
  return { ok: true, message: "Approved " + id + " and notified user." };
}

function rejectBooking_(session, body) {
  const id = String(body.id || "");
  const reason = String(body.reason || "Requested slot unavailable.");
  const suggestedDate = String(body.suggestedDate || todayIso_());
  const suggestedTime = String(body.suggestedTime || "17:00");
  const ccEmails = parseCc_(body.ccEmails).join(", ");

  const rowIdx = findRowIndexByCol_(SHEETS.BOOKINGS, 1, id);
  if (rowIdx === -1) throw new Error("Booking not found.");
  const all = readObjects_(SHEETS.BOOKINGS);
  const orig = all.find((b) => b.booking_id === id);

  const sheet = getSheet_(SHEETS.BOOKINGS);
  sheet.getRange(rowIdx, 14).setValue("Rejected");
  sheet.getRange(rowIdx, 18).setValue(nowIso_());

  sendMailWithCc_(
    orig.booked_by_email,
    ccEmails,
    "Not Allotted — Revised Time Suggested: " + orig.title,
    "Your request " + id + " for " + orig.date + " (" + orig.start_time + "–" + orig.end_time + ") could not be allotted.\nReason: " + reason + "\nSuggested Revised Time: " + suggestedDate + " at " + suggestedTime
  );
  appendAudit_(session, "BOOK_REJECT", id, reason);
  return { ok: true, message: "Rejected " + id + " and emailed user." };
}

function cancelBooking_(session, body) {
  const id = String(body.id || "");
  const rowIdx = findRowIndexByCol_(SHEETS.BOOKINGS, 1, id);
  if (rowIdx === -1) throw new Error("Booking not found.");
  const orig = readObjects_(SHEETS.BOOKINGS).find((b) => b.booking_id === id);

  const isOwner = String(orig.booked_by_email).toLowerCase() === session.email.toLowerCase();
  if (!isAdminRole_(session.role) && !isOwner) throw new Error("Not authorized to cancel this booking.");

  const sheet = getSheet_(SHEETS.BOOKINGS);
  sheet.getRange(rowIdx, 14).setValue("Cancelled");
  sheet.getRange(rowIdx, 18).setValue(nowIso_());

  sendMailWithCc_(
    orig.booked_by_email,
    orig.cc_emails || "",
    "Cancelled: " + orig.title,
    "Booking " + id + " on " + orig.date + " (" + orig.start_time + ") was cancelled by " + session.email + ". Slot released."
  );
  appendAudit_(session, isAdminRole_(session.role) ? "BOOK_CANCEL" : "USER_SELF_CANCEL", id, "Cancelled by " + session.email);
  return { ok: true, message: "Cancelled " + id + ". Slot released." };
}

function extendMeeting_(session, body) {
  const id = String(body.id || "");
  const delta = Number(body.extraMins) || 30;
  const all = readObjects_(SHEETS.BOOKINGS);
  const target = all.find((b) => b.booking_id === id);
  if (!target) throw new Error("Booking not found.");

  const oldEndMins = timeToMins_(target.end_time);
  const sheet = getSheet_(SHEETS.BOOKINGS);

  const targetRow = findRowIndexByCol_(SHEETS.BOOKINGS, 1, id);
  const newTargetEnd = addMins_(target.end_time, delta);
  sheet.getRange(targetRow, 4).setValue(newTargetEnd);
  sheet.getRange(targetRow, 17).setValue((Number(target.shifted_mins) || 0) + delta);
  sheet.getRange(targetRow, 18).setValue(nowIso_());

  let shiftedCount = 0;
  all.forEach((b) => {
    if (b.booking_id !== id && b.date === target.date && (b.status === "Active" || b.status === "Pending") && timeToMins_(b.start_time) >= oldEndMins) {
      const rIdx = findRowIndexByCol_(SHEETS.BOOKINGS, 1, b.booking_id);
      const ns = addMins_(b.start_time, delta);
      const ne = addMins_(b.end_time, delta);
      sheet.getRange(rIdx, 3, 1, 2).setValues([[ns, ne]]);
      sheet.getRange(rIdx, 17).setValue((Number(b.shifted_mins) || 0) + delta);
      sheet.getRange(rIdx, 18).setValue(nowIso_());
      shiftedCount++;

      sendMailWithCc_(
        b.booked_by_email,
        b.cc_emails || "",
        "Schedule Extended (+" + delta + " min): " + b.title,
        "Live meeting extended by Admin. Your slot shifted from " + b.start_time + "–" + b.end_time + " to " + ns + "–" + ne + "."
      );
    }
  });

  sendMailWithCc_(target.booked_by_email, target.cc_emails || "", "Live Meeting Extended (+" + delta + " min): " + target.title, "New end time: " + newTargetEnd);
  appendAudit_(session, "EXTEND_LIVE", id, "+" + delta + "m (" + shiftedCount + " shifted)");
  return { ok: true, message: "Extended " + id + " +" + delta + "m. Shifted " + shiftedCount + " booking(s)." };
}

function toggleAvReady_(session, body) {
  const id = String(body.id || "");
  const rowIdx = findRowIndexByCol_(SHEETS.BOOKINGS, 1, id);
  if (rowIdx === -1) throw new Error("Booking not found.");
  const sheet = getSheet_(SHEETS.BOOKINGS);
  const current = sheet.getRange(rowIdx, 16).getValue();
  const nextVal = !(current === true || current === "TRUE");
  sheet.getRange(rowIdx, 16).setValue(nextVal);
  sheet.getRange(rowIdx, 18).setValue(nowIso_());
  appendAudit_(session, "AV_READY_TOGGLE", id, nextVal ? "AV Ready" : "Pending");
  return { ok: true, message: id + " marked " + (nextVal ? "AV Ready" : "AV Pending") };
}

// --- User Management ---

function onboardUser_(session, body) {
  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim().toLowerCase();
  const dept = String(body.dept || "General").trim();
  const role = session.role === "SuperAdmin" ? String(body.role || "User") : "User";
  if (!name || !email) throw new Error("Name and email are required.");

  const users = readObjects_(SHEETS.USERS);
  if (users.some((u) => String(u.email).toLowerCase() === email)) throw new Error("Email already onboarded.");

  const nextNum = users.reduce((m, u) => Math.max(m, parseInt(String(u.user_id).replace(/\D/g, ""), 10) || 0), 0) + 1;
  const id = "U-" + String(nextNum).padStart(2, "0");
  getSheet_(SHEETS.USERS).appendRow([id, name, email, dept, role, "Active", session.email, nowIso_()]);
  appendAudit_(session, "USER_ONBOARD", id, name + " (" + email + ", " + role + ")");
  return { ok: true, message: "Onboarded " + name + " (" + role + ")." };
}

function bulkOnboardUsers_(session, body) {
  const lines = Array.isArray(body.lines) ? body.lines : [];
  const sheet = getSheet_(SHEETS.USERS);
  const users = readObjects_(SHEETS.USERS);
  let nextNum = users.reduce((m, u) => Math.max(m, parseInt(String(u.user_id).replace(/\D/g, ""), 10) || 0), 0);
  let added = 0;

  lines.forEach((line) => {
    const parts = String(line).split(",").map((p) => p.trim());
    let name = "", email = "", dept = "General";
    if (parts.length === 1 && parts[0].indexOf("@") !== -1) {
      email = parts[0].toLowerCase();
      name = email.split("@")[0];
    } else if (parts.length >= 2) {
      name = parts[0];
      email = parts[1].toLowerCase();
      dept = parts[2] || "General";
    }
    if (!email || email.indexOf("@") === -1 || users.some((u) => String(u.email).toLowerCase() === email)) return;
    nextNum++;
    const id = "U-" + String(nextNum).padStart(2, "0");
    sheet.appendRow([id, name || email, email, dept, "User", "Active", session.email, nowIso_()]);
    users.push({ user_id: id, email: email });
    added++;
  });

  if (added > 0) appendAudit_(session, "USER_BULK_ONBOARD", added + " users", "Bulk onboard");
  return { ok: true, message: "Bulk onboarded " + added + " user(s)." };
}

function editUser_(session, body) {
  const id = String(body.id || "");
  const rowIdx = findRowIndexByCol_(SHEETS.USERS, 1, id);
  if (rowIdx === -1) throw new Error("User not found.");

  const users = readObjects_(SHEETS.USERS);
  const target = users.find((u) => u.user_id === id);
  if (session.role !== "SuperAdmin" && target.role !== "User") throw new Error("Only SuperAdmin can edit admin accounts.");

  const name = String(body.name || target.name).trim();
  const email = String(body.email || target.email).trim().toLowerCase();
  const dept = String(body.dept || target.department).trim();
  const role = session.role === "SuperAdmin" ? String(body.role || target.role) : target.role;
  const status = String(body.status || target.status);

  if (users.some((u) => u.user_id !== id && String(u.email).toLowerCase() === email)) {
    throw new Error("Another user already uses this email.");
  }

  getSheet_(SHEETS.USERS).getRange(rowIdx, 2, 1, 5).setValues([[name, email, dept, role, status]]);
  appendAudit_(session, "USER_EDIT", id, name + " (" + email + ", " + role + ", " + status + ")");
  return { ok: true, message: "Updated user " + name + "." };
}

function deleteUser_(session, body) {
  const id = String(body.id || "");
  const rowIdx = findRowIndexByCol_(SHEETS.USERS, 1, id);
  if (rowIdx === -1) throw new Error("User not found.");

  const target = readObjects_(SHEETS.USERS).find((u) => u.user_id === id);
  if (session.role !== "SuperAdmin" && target.role !== "User") throw new Error("Only SuperAdmin can delete admin accounts.");
  if (String(target.email).toLowerCase() === session.email.toLowerCase()) throw new Error("Cannot delete your own active account.");

  getSheet_(SHEETS.USERS).deleteRow(rowIdx);
  appendAudit_(session, "USER_DELETE", id, target.name + " (" + target.email + ")");
  return { ok: true, message: "Deleted user " + target.name + "." };
}

// --- Google Calendar + Helpers ---

function createGmeetEvent_(title, dateStr, startTime, endTime, hostEmail, ccEmails, vcOption, participants, notes) {
  const tz = Session.getScriptTimeZone() || "Asia/Kolkata";
  const startIso = dateStr + "T" + startTime + ":00";
  const endIso = dateStr + "T" + endTime + ":00";

  const attendees = [{ email: hostEmail }];
  parseCc_(ccEmails).forEach((e) => attendees.push({ email: e }));

  const event = {
    summary: title + " (" + vcOption + ")",
    description: "VC Option: " + vcOption + " | Participants: " + participants + (notes ? "\nNotes: " + notes : ""),
    start: { dateTime: startIso, timeZone: tz },
    end: { dateTime: endIso, timeZone: tz },
    attendees: attendees,
    conferenceData: {
      createRequest: {
        requestId: Utilities.getUuid(),
        conferenceSolutionKey: { type: "hangoutsMeet" }
      }
    }
  };

  const created = Calendar.Events.insert(event, "primary", { conferenceDataVersion: 1, sendUpdates: "all" });
  return {
    eventId: created.id || "",
    meetLink: created.hangoutLink || ""
  };
}

function sendMailWithCc_(to, ccStr, subject, body) {
  const ccList = parseCc_(ccStr).filter((e) => e !== String(to).toLowerCase());
  const opts = { to: to, subject: subject, body: body };
  if (ccList.length > 0) opts.cc = ccList.join(",");
  MailApp.sendEmail(opts);
}

function appendAudit_(session, action, targetId, detail) {
  getSheet_(SHEETS.AUDIT).appendRow([nowIso_(), session.email, session.role, action, targetId, detail]);
}

function withLock_(fn) {
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    return fn();
  } finally {
    lock.releaseLock();
  }
}

function getSheet_(name) {
  const s = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(name);
  if (!s) throw new Error("Missing sheet tab: " + name + ". Run setupDatabase() first.");
  return s;
}

function readObjects_(sheetName) {
  const sheet = getSheet_(sheetName);
  const values = sheet.getDataRange().getValues();
  if (values.length < 2) return [];
  const headers = values[0];
  return values.slice(1).map((row) => {
    const obj = {};
    headers.forEach((h, idx) => { obj[h] = row[idx]; });
    return obj;
  });
}

function findRowIndexByCol_(sheetName, colIndex, value) {
  const values = getSheet_(sheetName).getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][colIndex - 1]) === String(value)) return i + 1;
  }
  return -1;
}

function findOverlap_(bookings, dateStr, startStr, endStr, ignoreId) {
  const s1 = timeToMins_(startStr);
  const e1 = timeToMins_(endStr);
  return bookings.find((b) =>
    b.booking_id !== ignoreId &&
    String(b.date) === String(dateStr) &&
    (b.status === "Active" || b.status === "Completed") &&
    s1 < timeToMins_(b.end_time) &&
    e1 > timeToMins_(b.start_time)
  ) || null;
}

function parseCc_(str) {
  if (!str) return [];
  return Array.from(new Set(String(str).split(/[,;\s]+/).map((s) => s.trim().toLowerCase()).filter((s) => s && s.indexOf("@") !== -1)));
}

function timeToMins_(t) {
  const parts = String(t || "00:00").split(":").map(Number);
  return parts[0] * 60 + parts[1];
}

function addMins_(t, delta) {
  const m = timeToMins_(t) + delta;
  return String(Math.floor(m / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
}

function addDaysIso_(iso, days) {
  const p = iso.split("-").map(Number);
  const dt = new Date(Date.UTC(p[0], p[1] - 1, p[2] + days));
  return dt.toISOString().slice(0, 10);
}

function todayIso_() {
  return Utilities.formatDate(new Date(), Session.getScriptTimeZone() || "Asia/Kolkata", "yyyy-MM-dd");
}

function nowIso_() {
  return new Date().toISOString();
}

function sha256_(input) {
  const raw = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, input);
  return raw.map((b) => ((b < 0 ? b + 256 : b).toString(16).padStart(2, "0"))).join("");
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
