// src/components/ActivityTable.jsx
import { Trash2 } from 'lucide-react';

// eslint-disable-next-line no-unused-vars
export default function ActivityTable({ entries = [], limitView }) {
  if (entries.length === 0) {
    return (
      <div className="text-center py-6 text-gray-500">
        <img
          src="https://tailwindui.com/img/empty-state/empty-illustration.svg"
          alt="No data"
          className="w-16 h-16 mx-auto mb-2 opacity-50"
        />
        <p className="text-sm">No transactions yet</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200">
            <th className="text-left py-2 font-medium">Title</th>
            <th className="text-right py-2 font-medium">Amount</th>
            <th className="text-center py-2 font-medium">Type</th>
            <th className="text-left py-2 font-medium">Tags</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((item) => (
            <tr key={item.id} className="border-b border-gray-100 last:border-b-0">
              <td className="py-2 max-w-16 truncate">
                {item.title}
              </td>
              <td
                className={`py-2 text-right font-medium ${
                  item.type === 'income' ? 'text-success' : 'text-danger'
                }`}
              >
                ₹{item.amount.toLocaleString()}
              </td>
              <td className="py-2 text-center">
                <span
                  className={`inline-block px-2 py-0.5 text-xs rounded-full ${
                    item.type === 'income'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-red-100 text-red-700'
                  }`}
                >
                  {item.type === 'income' ? 'Income' : 'Expense'}
                </span>
              </td>
              <td className="py-2 text-gray-600 max-w-20 truncate">
                {item.tags || '–'}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}