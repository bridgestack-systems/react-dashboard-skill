import { useState } from 'react';
import { kpiData } from '../data/mockData';
import KPICard from './KPICard';
import RevenueLineChart from './Charts/RevenueLineChart';
import CategoryBarChart from './Charts/CategoryBarChart';
import TrafficPieChart from './Charts/TrafficPieChart';
import TransactionsTable from './TransactionsTable';
import Header from './Header';
import Sidebar from './Sidebar';
import { useTheme } from '../hooks/useTheme';

export default function Dashboard() {
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeNav, setActiveNav] = useState('Dashboard');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex">
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeNav={activeNav}
        onNavChange={(nav) => {
          setActiveNav(nav);
          setSidebarOpen(false);
        }}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          theme={theme}
          onToggleTheme={toggleTheme}
          onMenuToggle={() => setSidebarOpen((o) => !o)}
        />

        <main className="flex-1 p-4 sm:p-6 space-y-6 overflow-auto">
          {/* Page title */}
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white">{activeNav}</h1>
            <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">
              Welcome back, Alex — here's what's happening today.
            </p>
          </div>

          {/* KPI Cards */}
          <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {kpiData.map((kpi) => (
              <KPICard key={kpi.title} data={kpi} />
            ))}
          </section>

          {/* Revenue Chart (full width) */}
          <section>
            <RevenueLineChart />
          </section>

          {/* Bar + Pie side by side */}
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CategoryBarChart />
            <TrafficPieChart />
          </section>

          {/* Transactions */}
          <section>
            <TransactionsTable />
          </section>
        </main>
      </div>
    </div>
  );
}
