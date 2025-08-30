// eslint-disable-next-line no-unused-vars
import { getActiveData, getThisMonthKey, getCurrentMonth, setCurrentMonth, archiveCurrentMonth, markMonthAsExported } from './storage';
// eslint-disable-next-line no-unused-vars
import { calculateBalances } from './calculate';

// Call this on app load
export function archiveCurrentMonthIfNeeded(setDataInState) {
  const today = new Date();
  const currentMonthStr = `${today.getFullYear()}_${String(today.getMonth() + 1).padStart(2, '0')}`;
  const lastActiveMonth = getCurrentMonth();

  if (lastActiveMonth && lastActiveMonth !== currentMonthStr) {
    const oldDataKey = `financeData_${lastActiveMonth}`;
    const oldData = localStorage.getItem(oldDataKey);

    if (oldData && !localStorage.getItem(`archive_${lastActiveMonth}`)) {
      // Archive
      archiveCurrentMonth(JSON.parse(oldData), ...lastActiveMonth.split('_'));
      
      // Mark as exported
      markMonthAsExported(...lastActiveMonth.split('_'));

      // Clear current month data
      localStorage.removeItem(oldDataKey);
      
      // Show toast later (we'll trigger via callback or global event)
    }

    // Reset for new month
    localStorage.setItem('currentMonth', currentMonthStr);
    if (setDataInState) setDataInState([]); // clear UI
  } else if (!lastActiveMonth) {
    localStorage.setItem('currentMonth', currentMonthStr);
  }
}