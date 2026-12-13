/**
 * Budget Manager — Google Apps Script Backend (Code.gs)
 *
 * Setup:
 * 1. Open your Google Sheet -> Extensions -> Apps Script.
 * 2. Paste this entire file into Code.gs and save.
 * 3. Click Deploy -> New deployment -> Web app.
 *    - Execute as: Me
 *    - Who has access: Anyone
 * 4. Copy the Web App URL and paste it into the Budget Manager app Settings.
 */

const SHEETS = {
  CONFIG: 'Config',
  INCOME: 'Master_Income',
  ACCOUNTS: 'Master_Accounts',
  CARDS: 'Master_Cards',
  EXPENSES: 'Master_Expenses',
  TRACKER: 'Monthly_Tracker'
};

function doGet(e) {
  try {
    const data = loadAllData();
    return jsonResponse({ ok: true, data });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function doPost(e) {
  try {
    const payload = JSON.parse(e.postData.contents);
    if (payload.action === 'syncAll' && payload.data) {
      saveAllData(payload.data);
      return jsonResponse({ ok: true, savedAt: new Date().toISOString() });
    }
    return jsonResponse({ ok: false, error: 'Unknown action' });
  } catch (err) {
    return jsonResponse({ ok: false, error: err.message });
  }
}

function jsonResponse(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getOrCreateSheet(ss, name, headers) {
  let sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    if (headers && headers.length) {
      sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
      sheet.setFrozenRows(1);
    }
  }
  return sheet;
}

function readTable(sheet) {
  const rows = sheet.getDataRange().getValues();
  if (rows.length < 2) return [];
  const headers = rows[0];
  return rows.slice(1).filter(r => r.some(c => c !== '')).map(r => {
    const obj = {};
    headers.forEach((h, i) => { obj[h] = r[i]; });
    return obj;
  });
}

function writeTable(sheet, headers, rows) {
  sheet.clearContents();
  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.setFrozenRows(1);
  if (rows.length > 0) {
    const values = rows.map(row => headers.map(h => row[h] !== undefined ? row[h] : ''));
    sheet.getRange(2, 1, values.length, headers.length).setValues(values);
  }
}

function loadAllData() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const incomeSheet = getOrCreateSheet(ss, SHEETS.INCOME, ['id', 'name', 'amount']);
  const accountSheet = getOrCreateSheet(ss, SHEETS.ACCOUNTS, ['id', 'name', 'balance', 'isPrimary']);
  const cardSheet = getOrCreateSheet(ss, SHEETS.CARDS, ['id', 'name', 'billDay', 'dueDay', 'dueAmount', 'paid']);
  const expenseSheet = getOrCreateSheet(ss, SHEETS.EXPENSES, ['id', 'name', 'type', 'source', 'ccId', 'defaultAmount']);
  const trackerSheet = getOrCreateSheet(ss, SHEETS.TRACKER, ['expenseId', 'monthKey', 'amount', 'status']);

  const incomes = readTable(incomeSheet).map(r => ({
    id: String(r.id),
    name: String(r.name),
    amount: Number(r.amount) || 0
  }));

  const savingsAccounts = readTable(accountSheet).map(r => ({
    id: String(r.id),
    name: String(r.name),
    balance: Number(r.balance) || 0,
    isPrimary: r.isPrimary === true || r.isPrimary === 'TRUE' || r.isPrimary === 'true'
  }));

  const creditCards = readTable(cardSheet).map(r => ({
    id: String(r.id),
    name: String(r.name),
    billDay: Number(r.billDay) || 1,
    dueDay: Number(r.dueDay) || 1,
    dueAmount: Number(r.dueAmount) || 0,
    paid: r.paid === true || r.paid === 'TRUE' || r.paid === 'true'
  }));

  const trackerRows = readTable(trackerSheet);
  const trackerMap = {};
  trackerRows.forEach(tr => {
    const eid = String(tr.expenseId);
    if (!trackerMap[eid]) trackerMap[eid] = { amounts: {}, status: {} };
    trackerMap[eid].amounts[String(tr.monthKey)] = Number(tr.amount) || 0;
    trackerMap[eid].status[String(tr.monthKey)] = String(tr.status || 'proposed');
  });

  const expenses = readTable(expenseSheet).map(r => {
    const eid = String(r.id);
    const t = trackerMap[eid] || { amounts: {}, status: {} };
    return {
      id: eid,
      name: String(r.name),
      type: String(r.type || 'Bill'),
      source: String(r.source || ''),
      ccId: r.ccId ? String(r.ccId) : '',
      defaultAmount: Number(r.defaultAmount) || 0,
      amounts: t.amounts,
      status: t.status
    };
  });

  return { incomes, savingsAccounts, creditCards, expenses };
}

function saveAllData(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const incomeSheet = getOrCreateSheet(ss, SHEETS.INCOME, ['id', 'name', 'amount']);
  const accountSheet = getOrCreateSheet(ss, SHEETS.ACCOUNTS, ['id', 'name', 'balance', 'isPrimary']);
  const cardSheet = getOrCreateSheet(ss, SHEETS.CARDS, ['id', 'name', 'billDay', 'dueDay', 'dueAmount', 'paid']);
  const expenseSheet = getOrCreateSheet(ss, SHEETS.EXPENSES, ['id', 'name', 'type', 'source', 'ccId', 'defaultAmount']);
  const trackerSheet = getOrCreateSheet(ss, SHEETS.TRACKER, ['expenseId', 'monthKey', 'amount', 'status']);

  writeTable(incomeSheet, ['id', 'name', 'amount'], data.incomes || []);
  writeTable(accountSheet, ['id', 'name', 'balance', 'isPrimary'], data.savingsAccounts || []);
  writeTable(cardSheet, ['id', 'name', 'billDay', 'dueDay', 'dueAmount', 'paid'], data.creditCards || []);

  const expenseRows = (data.expenses || []).map(e => ({
    id: e.id,
    name: e.name,
    type: e.type,
    source: e.source,
    ccId: e.ccId || '',
    defaultAmount: e.defaultAmount || 0
  }));
  writeTable(expenseSheet, ['id', 'name', 'type', 'source', 'ccId', 'defaultAmount'], expenseRows);

  const trackerRows = [];
  (data.expenses || []).forEach(e => {
    const months = new Set([
      ...Object.keys(e.amounts || {}),
      ...Object.keys(e.status || {})
    ]);
    months.forEach(m => {
      trackerRows.push({
        expenseId: e.id,
        monthKey: m,
        amount: (e.amounts && e.amounts[m] !== undefined) ? e.amounts[m] : 0,
        status: (e.status && e.status[m]) ? e.status[m] : 'proposed'
      });
    });
  });
  writeTable(trackerSheet, ['expenseId', 'monthKey', 'amount', 'status'], trackerRows);
}
