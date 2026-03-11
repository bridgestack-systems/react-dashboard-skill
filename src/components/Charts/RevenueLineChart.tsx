import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { revenueData } from '../../data/mockData';

const formatCurrency = (value: number) =>
  `$${(value / 1000).toFixed(0)}k`;

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl p-3 shadow-xl text-sm">
      <p className="font-semibold text-gray-700 dark:text-gray-200 mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
          <span className="text-gray-500 dark:text-gray-400 capitalize">{entry.name}:</span>
          <span className="font-medium text-gray-900 dark:text-white">${entry.value.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}

export default function RevenueLineChart() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700">
      <div className="mb-5">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white">Revenue Overview</h3>
        <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">Monthly revenue vs target — last 12 months</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={revenueData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="currentColor" className="text-gray-100 dark:text-gray-700/50" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 12, fill: 'currentColor' }}
            className="text-gray-400"
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={formatCurrency}
            tick={{ fontSize: 12, fill: 'currentColor' }}
            className="text-gray-400"
            axisLine={false}
            tickLine={false}
            width={40}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: '12px', paddingTop: '12px' }}
            formatter={(value) => (
              <span className="text-gray-600 dark:text-gray-400 capitalize">{value}</span>
            )}
          />
          <Line
            type="monotone"
            dataKey="revenue"
            stroke="#6366f1"
            strokeWidth={2.5}
            dot={{ fill: '#6366f1', r: 3 }}
            activeDot={{ r: 5, fill: '#6366f1' }}
          />
          <Line
            type="monotone"
            dataKey="target"
            stroke="#a78bfa"
            strokeWidth={2}
            strokeDasharray="5 4"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
