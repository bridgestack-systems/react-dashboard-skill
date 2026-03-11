import { TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart } from 'lucide-react';
import type { KPIData } from '../data/mockData';

interface KPICardProps {
  data: KPIData;
}

const iconMap: Record<string, React.ElementType> = {
  DollarSign,
  Users,
  ShoppingCart,
  TrendingUp,
};

const colorMap: Record<string, string> = {
  indigo: 'bg-indigo-500/10 text-indigo-500 dark:bg-indigo-500/20',
  violet: 'bg-violet-500/10 text-violet-500 dark:bg-violet-500/20',
  purple: 'bg-purple-500/10 text-purple-500 dark:bg-purple-500/20',
  fuchsia: 'bg-fuchsia-500/10 text-fuchsia-500 dark:bg-fuchsia-500/20',
};

export default function KPICard({ data }: KPICardProps) {
  const Icon = iconMap[data.icon] ?? TrendingUp;
  const iconColorClass = colorMap[data.color] ?? colorMap.indigo;
  const isIncrease = data.changeType === 'increase';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-gray-500 dark:text-gray-400">{data.title}</p>
          <p className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">{data.value}</p>
        </div>
        <div className={`p-2.5 rounded-lg ${iconColorClass}`}>
          <Icon size={20} />
        </div>
      </div>
      <div className="mt-4 flex items-center gap-1.5">
        {isIncrease ? (
          <TrendingUp size={14} className="text-emerald-500" />
        ) : (
          <TrendingDown size={14} className="text-rose-500" />
        )}
        <span className={`text-sm font-semibold ${isIncrease ? 'text-emerald-500' : 'text-rose-500'}`}>
          {isIncrease ? '+' : '-'}{data.change}%
        </span>
        <span className="text-sm text-gray-400 dark:text-gray-500">vs last month</span>
      </div>
    </div>
  );
}
