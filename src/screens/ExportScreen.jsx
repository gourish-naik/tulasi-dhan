import { useState } from 'react';
import { Download, FileText, Grid } from 'lucide-react';
import ActivityTable from '../components/ActivityTable';
import { calculateBalances } from '../utils/calculate';
import { getActiveDataKey, markMonthAsManuallyExported } from '../utils/storage';
import toast from 'react-hot-toast'

export default function ExportScreen({ data }) {
  const [isExportMenuOpen, setIsExportMenuOpen] = useState(false);

  const today = new Date();
  const monthYear = today.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' }); // e.g., "March 2025"

  const { income, expense, balance } = calculateBalances(data);

  const handleExport = async (format) => {
    try {
      if (format === 'pdf') {
        // Lazy load jspdf only when needed
        const { jsPDF } = await import('jspdf');
        await import('jspdf-autotable'); // for tables

        const doc = new jsPDF();
        doc.setFontSize(18);
        doc.text(`Finance Report - ${monthYear}`, 14, 20);

        // Add summary
        doc.setFontSize(12);
        doc.text(`Income: ₹${income.toLocaleString()}`, 14, 35);
        doc.text(`Spent: ₹${expense.toLocaleString()}`, 14, 45);
        doc.text(`Balance: ₹${balance.toLocaleString()}`, 14, 55);

        // Table
        const tableData = data.map(item => [
          item.title,
          `₹${item.amount.toLocaleString()}`,
          item.type === 'income' ? 'Income' : 'Expense',
          item.tags || ''
        ]);

        doc.autoTable({
          head: [['Title', 'Amount', 'Type', 'Tags']],
          body: tableData,
          startY: 70,
          theme: 'striped',
          styles: { fontSize: 10 },
          headStyles: { fillColor: [29, 78, 216] }, // primary
        });

        doc.save(`finance_${getActiveDataKey().replace('financeData_', '')}.pdf`);
      }

      if (format === 'xlsx') {
        const { utils, writeFile } = await import('xlsx');

        const worksheetData = [
          ['Title', 'Amount', 'Type', 'Tags', 'Date'],
          ...data.map(item => [
            item.title,
            item.amount,
            item.type === 'income' ? 'Income' : 'Expense',
            item.tags || '',
            item.date
          ])
        ];

        const ws = utils.aoa_to_sheet(worksheetData);
        const wb = utils.book_new();
        utils.book_append_sheet(wb, ws, 'Transactions');

        writeFile(wb, `finance_${getActiveDataKey().replace('financeData_', '')}.xlsx`);
      }

      // Mark as manually exported
      const currentYear = today.getFullYear();
      const currentMonth = today.getMonth() + 1;
      markMonthAsManuallyExported(currentYear, currentMonth);

      setIsExportMenuOpen(false);
      toast.success(`Exported as ${format.toUpperCase()}!`);
    } catch (err) {
      console.error('Export failed:', err);
      toast.error(`Failed to export as ${format}`);
    }
  };

  return (
    <div className="px-4 pt-4 pb-16 md:pt-8 md:px-6">
      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-gray-800">{monthYear}</h1>
        <p className="text-sm text-gray-500">Export your monthly data</p>
      </div>

      <div className="grid md:grid-cols-2 md:gap-6">
        {/* Full Activity Table */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 mb-6">
          <h2 className="text-lg md:text-xl font-semibold mb-3">All Transactions</h2>
          <ActivityTable entries={data} />
        </div>

        <div>
          {/* Summary */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4 mb-6">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Summary</h2>
            <div className="space-y-2 text-lg">
              <p>
                <span className="text-gray-600">Spent: </span>
                <span className="font-medium text-danger">₹{expense.toLocaleString()}</span>
              </p>
              <p>
                <span className="text-gray-600">Income: </span>
                <span className="font-medium text-success">₹{income.toLocaleString()}</span>
              </p>
              <p>
                <span className="text-gray-600">Available Balance: </span>
                <span className={`font-bold ${balance >= 0 ? 'text-success' : 'text-danger'}`}>
                  ₹{balance.toLocaleString()}
                </span>
              </p>
            </div>
          </div>

          {/* Export Options */}
          <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-4">
            <h2 className="text-lg md:text-xl font-semibold mb-4">Export Options</h2>
            <div className="flex flex-col space-y-3">
              <button
                onClick={() => handleExport('pdf')}
                className="flex items-center justify-center px-4 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                <FileText size={18} className="mr-2" />
                Export as PDF
              </button>
              <button
                onClick={() => handleExport('xlsx')}
                className="flex items-center justify-center px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                <Grid size={18} className="mr-2" />
                Export as XLSX
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Export Button (Mobile Only) */}
      <button
        onClick={() => setIsExportMenuOpen(!isExportMenuOpen)}
        className="fixed bottom-24 right-4 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary-dark transition z-30 md:hidden"
        aria-label="Export"
      >
        <Download size={24} />
      </button>

      {/* Export Menu (pops up) */}
      {isExportMenuOpen && (
        <div
            className="fixed bottom-36 right-4 bg-white border border-gray-200 rounded-lg shadow-xl overflow-hidden z-40
                    opacity-0 scale-95 animate-[fadeInGrow_0.2s_ease-out_forwards] md:hidden"
        >
            <button
            onClick={() => handleExport('pdf')}
            className="flex items-center px-4 py-3 hover:bg-gray-50 border-b border-gray-100 text-sm w-full text-left text-gray-700"
            >
            <FileText size={18} className="mr-2 text-red-600" />
            Export as PDF
            </button>
            <button
            onClick={() => handleExport('xlsx')}
            className="flex items-center px-4 py-3 hover:bg-gray-50 text-sm w-full text-left text-gray-700"
            >
            <Grid size={18} className="mr-2 text-green-600" />
            Export as XLSX
            </button>
        </div>
        )}
    </div>
  );
}