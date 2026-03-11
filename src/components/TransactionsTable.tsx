import { transactions, type Transaction } from '../data/mockData';

const statusStyles: Record<Transaction['status'], string> = {
  completed: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400',
  pending:   'bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400',
  failed:    'bg-rose-50 text-rose-700 dark:bg-rose-500/10 dark:text-rose-400',
};

const statusDot: Record<Transaction['status'], string> = {
  completed: 'bg-emerald-500',
  pending:   'bg-amber-500',
  failed:    'bg-rose-500',
};

export default function TransactionsTable() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
      <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-gray-900 dark:text-white">Recent Transactions</h3>
          <p className="text-sm text-gray-400 dark:text-gray-500 mt-0.5">Latest 8 orders</p>
        </div>
        <button className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
          View all
        </button>
      </div>

      <div className="overflow-x-auto scrollbar-thin">
        <table className="w-full">
          <thead>
            <tr className="bg-gray-50/50 dark:bg-gray-700/30">
              {['Transaction', 'Customer', 'Product', 'Amount', 'Date', 'Status'].map((h) => (
                <th
                  key={h}
                  className="px-5 py-3 text-left text-xs font-semibold text-gray-400 dark:text-gray-500 uppercase tracking-wide whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50 dark:divide-gray-700/50">
            {transactions.map((txn) => (
              <tr key={txn.id} className="hover:bg-gray-50/50 dark:hover:bg-gray-700/20 transition-colors">
                <td className="px-5 py-3.5 text-sm font-mono text-indigo-600 dark:text-indigo-400 whitespace-nowrap">
                  {txn.id}
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-400 to-violet-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {txn.customer.split(' ').map((n) => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{txn.customer}</p>
                      <p className="text-xs text-gray-400">{txn.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-600 dark:text-gray-300 max-w-[180px] truncate">
                  {txn.product}
                </td>
                <td className="px-5 py-3.5 text-sm font-semibold text-gray-900 dark:text-white whitespace-nowrap">
                  ${txn.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-5 py-3.5 text-sm text-gray-500 dark:text-gray-400 whitespace-nowrap">
                  {new Date(txn.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${statusStyles[txn.status]}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${statusDot[txn.status]}`} />
                    {txn.status.charAt(0).toUpperCase() + txn.status.slice(1)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
