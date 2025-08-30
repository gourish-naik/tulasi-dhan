// src/screens/HomeScreen.jsx
import { useEffect, useState } from 'react';
import { Home, Wallet, TrendingUp, X } from 'lucide-react';
import { calculateBalances } from '../utils/calculate';
import ActivityTable from '../components/ActivityTable';
// eslint-disable-next-line no-unused-vars
import { getActiveData, wasMonthExported } from '../utils/storage';

// eslint-disable-next-line no-unused-vars
import NoDataChart from '../assets/illustrations/no-data-chart.svg';

// eslint-disable-next-line no-unused-vars
export default function HomeScreen({ data, setData }) {
  const [showToast, setShowToast] = useState(false);

  const { balance, income } = calculateBalances(data);

  // Check if we should show "last month exported" toast
  useEffect(() => {
    const today = new Date();
    const isFirstWeek = today.getDate() <= 7;
    const lastMonth = today.getMonth() === 0 
      ? 12 
      : today.getMonth(); // Jan = 0
    const lastYear = today.getMonth() === 0 
      ? today.getFullYear() - 1 
      : today.getFullYear();

    if (isFirstWeek) {
      const exported = wasMonthExported(lastYear, lastMonth);
      if (!exported) {
        // Mark as seen (we don’t block UI, just show once)
        const toastShown = localStorage.getItem('toast_lastMonthExported');
        if (!toastShown) {
          setShowToast(true);
          localStorage.setItem('toast_lastMonthExported', 'true');
        }
      }
    }
  }, []);

  return (
    <div className="px-4 pt-4 pb-16 md:pt-8 md:px-6">
      {/* Sticky Header */}
      <div className="md:static sticky top-0 bg-white/80 backdrop-blur-md border border-gray-200 rounded-xl shadow-sm p-4 mb-6 grid grid-cols-2 gap-4 z-10">
        <div>
          <p className="text-sm text-gray-600 flex items-center">
            <Wallet size={16} className="mr-1" />
            Available Balance
          </p>
          <p className={`text-xl md:text-2xl font-bold ${balance >= 0 ? 'text-success' : 'text-danger'}`}>
            ₹{balance.toLocaleString()}
          </p>
        </div>
        <div>
          <p className="text-sm text-gray-600 flex items-center">
            <TrendingUp size={16} className="mr-1" />
            Monthly Income
          </p>
          <p className="text-xl md:text-2xl font-bold text-primary">
            ₹{income.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Chart Placeholder (we'll enhance later) */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 mb-6">
        <h2 className="text-lg md:text-xl font-semibold mb-4">Monthly Overview</h2>
        {data.length > 0 ? (
          <div className="w-full h-40 md:h-64 bg-gray-100 rounded-lg flex items-center justify-center text-gray-500">
            [Chart: Income vs Expense]
          </div>
        ) : (
          <div className="text-center py-6 text-gray-500">
            <img
              src={NoDataChart}
              alt="No data"
              className="w-16 h-16 mx-auto mb-2 opacity-50"
            />
            <p className="text-sm">No data for chart</p>
          </div>
        )}
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <h2 className="text-lg md:text-xl font-semibold mb-3">Recent Activities</h2>
        <ActivityTable entries={data.slice(0, 5)} limitView />
      </div>

      {/* Dismissible Toast */}
      {showToast && (
        <div
            className={`fixed bottom-20 left-4 right-4 bg-primary text-white p-3 rounded-lg shadow-lg flex items-center justify-between text-sm z-50 transform transition-all duration-300 ease-out ${
                showToast ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
        >
            <span>Last month’s data saved in Downloads</span>
            <button
            onClick={() => setShowToast(false)}
            className="flex items-center justify-center w-6 h-6 hover:bg-white/20 rounded-full transition"
            >
            <X size={16} />
            </button>
        </div>
        )}


      <style>{`
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(1rem); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}