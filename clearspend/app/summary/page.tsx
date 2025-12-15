'use client';

import { useState, useEffect } from 'react';
import { ArrowLeft, Download, Plus } from 'lucide-react';
import Link from 'next/link';
import { storage } from '@/lib/storage';
import { Expense } from '@/lib/types';
import { getExpensesByMonth, getTotalAmount, formatCurrency, exportToCSV } from '@/lib/utils';
import CategoryChart from '@/components/CategoryChart';
import ExpenseList from '@/components/ExpenseList';
import AddExpenseModal from '@/components/AddExpenseModal';
import { format, subMonths, addMonths } from 'date-fns';

export default function SummaryPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setExpenses(storage.getExpenses());
  }, []);

  const handleAddExpense = (expenseData: {
    amount: number;
    category: string;
    date: string;
    description?: string;
  }) => {
    storage.addExpense(expenseData);
    setExpenses([...storage.getExpenses()]);
  };

  const handleDeleteExpense = (id: string) => {
    storage.deleteExpense(id);
    setExpenses([...storage.getExpenses()]);
  };

  const handleExport = () => {
    const monthExpenses = getExpensesByMonth(expenses, selectedMonth);
    exportToCSV(monthExpenses);
  };

  if (!mounted) {
    return null;
  }

  const monthExpenses = getExpensesByMonth(expenses, selectedMonth);
  const monthTotal = getTotalAmount(monthExpenses);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="p-2 hover:bg-gray-200 rounded-lg transition"
              aria-label="Back to dashboard"
            >
              <ArrowLeft size={24} />
            </Link>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Monthly Summary</h1>
              <p className="text-gray-600 mt-1">Detailed breakdown of your expenses</p>
            </div>
          </div>
        </div>

        {/* Month Selector */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setSelectedMonth(subMonths(selectedMonth, 1))}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              ← Previous
            </button>
            <h2 className="text-2xl font-bold text-gray-900">
              {format(selectedMonth, 'MMMM yyyy')}
            </h2>
            <button
              onClick={() => setSelectedMonth(addMonths(selectedMonth, 1))}
              className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
              Next →
            </button>
          </div>
        </div>

        {/* Total Spent */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-8 mb-8 text-white">
          <p className="text-green-100 text-sm font-medium mb-2">Total Spent</p>
          <p className="text-5xl font-bold mb-2">{formatCurrency(monthTotal)}</p>
          <p className="text-green-100">
            {monthExpenses.length} {monthExpenses.length === 1 ? 'transaction' : 'transactions'}
          </p>
          <button
            onClick={handleExport}
            disabled={monthExpenses.length === 0}
            className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-white text-green-600 rounded-lg hover:bg-green-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Download size={18} />
            Export to CSV
          </button>
        </div>

        {/* Category Chart */}
        <div className="mb-8">
          <CategoryChart expenses={monthExpenses} />
        </div>

        {/* Expense List */}
        <ExpenseList expenses={monthExpenses} onDelete={handleDeleteExpense} />

        {/* Floating Add Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="fixed bottom-8 right-8 w-14 h-14 bg-blue-600 text-white rounded-full shadow-lg hover:bg-blue-700 transition flex items-center justify-center hover:scale-110 transform"
          aria-label="Add expense"
        >
          <Plus size={24} />
        </button>

        {/* Add Expense Modal */}
        <AddExpenseModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddExpense}
        />
      </div>
    </div>
  );
}
