"use client";

import React from "react";
import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  Line,
} from "recharts";

type Item = { month: string; income?: number; expense?: number; saving?: number; value?: number };

type Props = {
  data: Item[];
  chartType?: "all" | "income" | "expense" | "saving" | "value";
};

export default function ValueLineBarChart({ data, chartType = "all" }: Props) {
  console.log("Chart props:", { data, chartType });

  if (!data || !Array.isArray(data) || data.length === 0) {
    return <div className="text-center text-gray-400">No data available</div>;
  }

  // Normalize: ensure numeric values
  const clean = data.map((d) => ({
    month: d.month,
    income: Number(d.income || 0),
    expense: Number(d.expense || 0),
    saving: Number(d.saving || 0),
    value: Number(d.value || 0),
  }));

  console.log("Cleaned chart data:", clean);

  return (
    <div className="w-full h-[400px] min-w-[420px] bg-white rounded-lg p-4 border border-gray-200">
      <ResponsiveContainer width="100%" height="100%">
        <ComposedChart data={clean} margin={{ top: 20, right: 20, left: 20, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis 
            dataKey="month" 
            stroke="#666"
            fontSize={12}
          />
          <YAxis 
            stroke="#666"
            fontSize={12}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'white', 
              border: '1px solid #e5e7eb',
              borderRadius: '6px'
            }}
          />
          <Legend />
          
          {chartType === "all" && (
            <>
              <Bar dataKey="income" fill="#4ade80" name="Income" barSize={20} />
              <Bar dataKey="expense" fill="#fb7185" name="Expense" barSize={20} />
              <Line type="monotone" dataKey="saving" stroke="#60a5fa" strokeWidth={3} name="Saving" />
            </>
          )}

          {chartType === "income" && (
            <>
              <Bar dataKey="income" fill="#4ade80" barSize={40} name="Income" />
              <Line type="monotone" dataKey="income" stroke="#16a34a" strokeWidth={2} name="Income Trend" />
            </>
          )}

          {chartType === "expense" && (
            <>
              <Bar dataKey="expense" fill="#fb7185" barSize={40} name="Expense" />
              <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} name="Expense Trend" />
            </>
          )}

          {chartType === "saving" && (
            <>
              <Bar dataKey="saving" fill="#60a5fa" barSize={40} name="Saving" />
              <Line type="monotone" dataKey="saving" stroke="#3b82f6" strokeWidth={2} name="Saving Trend" />
            </>
          )}

          {chartType === "value" && (
            <>
              <Bar dataKey="value" fill="#fbbf24" barSize={40} name="Value" />
              <Line type="monotone" dataKey="value" stroke="#f59e0b" strokeWidth={2} name="Value Trend" />
            </>
          )}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}