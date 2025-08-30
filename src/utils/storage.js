const CURRENT_MONTH_KEY = 'currentMonth';
const EXPORTED_FLAG_PREFIX = 'exported_';
const MANUAL_EXPORT_FLAG_PREFIX = 'manualExport_';

// Get current month string: "2025_03" example
function getThisMonthKey() {
  const d = new Date();
  return `${d.getFullYear()}_${String(d.getMonth() + 1).padStart(2, '0')}`;
}

// Get active data key
function getActiveDataKey() {
  return `financeData_${getThisMonthKey()}`;
}

// Read current month data
function getActiveData() {
  const key = getActiveDataKey();
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
}

// Save current month data
function saveActiveData(entries) {
  const key = getActiveDataKey();
  localStorage.setItem(key, JSON.stringify(entries));
}

// Check if month was exported (auto)
function wasMonthExported(year, month) {
  const key = `${EXPORTED_FLAG_PREFIX}${year}_${String(month).padStart(2, '0')}`;
  return localStorage.getItem(key) === 'true';
}

// Mark month as exported (auto)
function markMonthAsExported(year, month) {
  const key = `${EXPORTED_FLAG_PREFIX}${year}_${String(month).padStart(2, '0')}`;
  localStorage.setItem(key, 'true');
}

// Check if month was manually exported
function wasMonthManuallyExported(year, month) {
  const key = `${MANUAL_EXPORT_FLAG_PREFIX}${year}_${String(month).padStart(2, '0')}`;
  return localStorage.getItem(key) === 'true';
}

// Mark month as manually exported
function markMonthAsManuallyExported(year, month) {
  const key = `${MANUAL_EXPORT_FLAG_PREFIX}${year}_${String(month).padStart(2, '0')}`;
  localStorage.setItem(key, 'true');
}

// Get current month string
function getCurrentMonth() {
  return localStorage.getItem(CURRENT_MONTH_KEY);
}

// Set current month
function setCurrentMonth(monthStr) {
  localStorage.setItem(CURRENT_MONTH_KEY, monthStr);
}

// Archive current month (called when switching)
function archiveCurrentMonth(data, year, month) {
  const key = `archive_${year}_${String(month).padStart(2, '0')}`;
  localStorage.setItem(key, JSON.stringify(data));
}

export {
  getActiveData,
  saveActiveData,
  getThisMonthKey,
  getActiveDataKey,
  getCurrentMonth,
  setCurrentMonth,
  wasMonthExported,
  markMonthAsExported,
  archiveCurrentMonth,
  wasMonthManuallyExported,
  markMonthAsManuallyExported
};