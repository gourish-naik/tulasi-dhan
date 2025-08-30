// src/screens/AddScreen.jsx
import { useState } from 'react';
import { Plus, Save, X } from 'lucide-react';
import ActivityTable from '../components/ActivityTable';
import { calculateBalances } from '../utils/calculate';
import toast from 'react-hot-toast';
import { saveActiveData } from '../utils/storage';

export default function AddScreen({ data, setData }) {
  const { balance, income } = calculateBalances(data);

  // Form state
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [tags, setTags] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const numAmount = parseFloat(amount);

    if (!title || !amount || isNaN(numAmount) || numAmount <= 0) {
      toast.error('Please enter valid title and amount');
      return;
    }

    if (tags.length > 50) {
      toast.error('Tags cannot exceed 50 characters');
      return;
    }

    const newEntry = {
      id: crypto.randomUUID(),
      title,
      amount: numAmount,
      type,
      tags: tags.trim() || null,
      date: new Date().toISOString().split('T')[0], // YYYY-MM-DD
    };

    const updatedData = [newEntry, ...data];
    setData(updatedData);
    saveActiveData(updatedData);

    // Reset form
    setTitle('');
    setAmount('');
    setTags('');
    setIsSubmitting(false);

    toast.success('Saved successfully!');
  };

  return (
    <div className="px-4 pt-4 pb-16 md:pt-8 md:px-6">
      <div className="grid md:grid-cols-2 md:gap-6">
        <div>
          {/* Summary Bar */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 mb-6 grid grid-cols-2 gap-4">
            <div>
              <p className="text-sm text-gray-600 flex items-center">
                <Plus size={16} className="mr-1" />
                Monthly Income
              </p>
              <p className="text-xl md:text-2xl font-bold text-primary">₹{income.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Available Balance</p>
              <p className={`text-xl md:text-2xl font-bold ${balance >= 0 ? 'text-success' : 'text-danger'}`}>
                ₹{balance.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Add Form */}
          <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 mb-6">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Add New Entry</h2>

            <div className="space-y-4">
              {/* Title */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Grocery, Salary"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              {/* Amount */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount</label>
                <input
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                  required
                />
              </div>

              {/* Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tags <span className="text-gray-500 text-xs">(optional, max 50 chars)</span>
                </label>
                <input
                  type="text"
                  value={tags}
                  onChange={(e) => setTags(e.target.value.slice(0, 50))}
                  placeholder="e.g., food, weekly"
                  maxLength="50"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary"
                />
                <p className="text-xs text-gray-500 mt-1">{tags.length}/50</p>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white py-2 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-primary-dark transition disabled:opacity-70"
              >
                <Save size={18} />
                {isSubmitting ? 'Saving...' : 'Save Entry'}
              </button>
            </div>
          </form>
        </div>

        {/* Full Activity List */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
          <h2 className="text-lg md:text-xl font-semibold mb-3">All This Month</h2>
          <ActivityTable entries={data} />
        </div>
      </div>
    </div>
  );
}