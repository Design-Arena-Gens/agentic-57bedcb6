'use client';

import { useState, useEffect } from 'react';
import { Plus } from 'lucide-react';
import AddExpenseModal from '@/components/AddExpenseModal';
import DailyChart from '@/components/DailyChart';
import { storage } from '@/lib/storage';
import { Expense } from '@/lib/types';
import { getExpensesByDate, getExpensesByMonth, getTotalAmount, formatCurrency } from '@/lib/utils';
import Link from 'next/link';

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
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
    const newExpense = storage.addExpense(expenseData);
    setExpenses([...storage.getExpenses()]);
  };

  if (!mounted) {
    return null;
  }

  const today = new Date();
  const todayExpenses = getExpensesByDate(expenses, today);
  const monthExpenses = getExpensesByMonth(expenses, today);

  const todayTotal = getTotalAmount(todayExpenses);
  const monthTotal = getTotalAmount(monthExpenses);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">ClearSpend</h1>
            <p className="text-gray-600 mt-1">Track your expenses with clarity</p>
          </div>
          <Link
            href="/summary"
            className="px-4 py-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
          >
            View Summary
          </Link>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
            <p className="text-blue-100 text-sm font-medium mb-1">Today's Total</p>
            <p className="text-4xl font-bold">{formatCurrency(todayTotal)}</p>
            <p className="text-blue-100 text-sm mt-2">
              {todayExpenses.length} {todayExpenses.length === 1 ? 'expense' : 'expenses'}
            </p>
          </div>

          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
            <p className="text-purple-100 text-sm font-medium mb-1">Current Month Total</p>
            <p className="text-4xl font-bold">{formatCurrency(monthTotal)}</p>
            <p className="text-purple-100 text-sm mt-2">
              {monthExpenses.length} {monthExpenses.length === 1 ? 'expense' : 'expenses'}
            </p>
          </div>
        </div>

        {/* Chart */}
        <div className="mb-8">
          <DailyChart expenses={expenses} currentMonth={today} />
        </div>

        {/* Recent Expenses */}
        <div className="bg-white rounded-lg shadow p-6">
          <h2 className="text-xl font-semibold text-gray-800 mb-4">Recent Expenses</h2>
          {monthExpenses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-500 mb-4">No expenses yet. Start tracking your spending!</p>
              <button
                onClick={() => setIsModalOpen(true)}
                className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg"
              >
                <Plus size={20} />
                Add Your First Expense
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {monthExpenses
                .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                .slice(0, 5)
                .map(expense => (
                  <div
                    key={expense.id}
                    className="flex justify-between items-center p-3 hover:bg-gray-50 rounded-lg"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900">
                          {formatCurrency(expense.amount)}
                        </span>
                        <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                          {expense.category}
                        </span>
                      </div>
                      <div className="text-sm text-gray-600 mt-1">
                        {expense.date}
                        {expense.description && ` • ${expense.description}`}
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          )}
          {monthExpenses.length > 5 && (
            <div className="mt-4 text-center">
              <Link
                href="/summary"
                className="text-blue-600 hover:text-blue-700 font-medium"
              >
                View all expenses →
              </Link>
            </div>
          )}
        </div>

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
