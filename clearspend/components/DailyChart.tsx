'use client';

import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getDailyTotals, formatCurrency } from '@/lib/utils';
import { Expense } from '@/lib/types';
import { getDaysInMonth } from 'date-fns';

interface DailyChartProps {
  expenses: Expense[];
  currentMonth: Date;
}

export default function DailyChart({ expenses, currentMonth }: DailyChartProps) {
  const dailyTotals = getDailyTotals(expenses, currentMonth);
  const daysInMonth = getDaysInMonth(currentMonth);

  const data = Array.from({ length: daysInMonth }, (_, i) => {
    const day = (i + 1).toString();
    return {
      day,
      amount: dailyTotals[day] || 0
    };
  });

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4">Daily Spending This Month</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            dataKey="day"
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
          />
          <YAxis
            stroke="#6b7280"
            fontSize={12}
            tickLine={false}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip
            formatter={(value) => formatCurrency(value as number)}
            contentStyle={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
              padding: '8px 12px'
            }}
          />
          <Bar dataKey="amount" fill="#3b82f6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
