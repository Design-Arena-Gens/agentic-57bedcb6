'use client';

import { Expense } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';
import { format, parseISO } from 'date-fns';
import { Trash2 } from 'lucide-react';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
}

export default function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  const sortedExpenses = [...expenses].sort((a, b) =>
    new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  if (sortedExpenses.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4">Transactions</h3>
        <div className="text-center text-gray-500 py-8">
          No expenses recorded yet. Add your first expense to get started!
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">
        Transactions ({sortedExpenses.length})
      </h3>
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {sortedExpenses.map(expense => (
          <div
            key={expense.id}
            className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition group"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-900">
                  {formatCurrency(expense.amount)}
                </span>
                <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 text-blue-800 rounded">
                  {expense.category}
                </span>
              </div>
              <div className="text-sm text-gray-600 mt-1">
                {format(parseISO(expense.date), 'MMM d, yyyy')}
                {expense.description && (
                  <span className="ml-2">• {expense.description}</span>
                )}
              </div>
            </div>
            <button
              onClick={() => onDelete(expense.id)}
              className="p-2 text-gray-400 hover:text-red-600 transition opacity-0 group-hover:opacity-100"
              aria-label="Delete expense"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
