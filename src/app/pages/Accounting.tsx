import { TrendingUp, TrendingDown, DollarSign, CreditCard, Wallet, PiggyBank } from 'lucide-react';

export function Accounting() {
  const financialSummary = {
    totalRevenue: 3245000,
    totalExpenses: 1842000,
    netProfit: 1403000,
    cashInHand: 450000,
    bankBalance: 2100000,
    pendingReceivables: 825000,
  };

  const recentTransactions = [
    {
      id: '1',
      type: 'income',
      description: 'Order Payment - ORD-2026-0143',
      amount: 45000,
      date: '5 Feb 2026',
      category: 'Sales',
    },
    {
      id: '2',
      type: 'expense',
      description: 'Gold Purchase - 50g',
      amount: 314000,
      date: '5 Feb 2026',
      category: 'Inventory',
    },
    {
      id: '3',
      type: 'income',
      description: 'Order Payment - ORD-2026-0142',
      amount: 12500,
      date: '5 Feb 2026',
      category: 'Sales',
    },
    {
      id: '4',
      type: 'expense',
      description: 'Karigar Payment - Ramesh',
      amount: 8500,
      date: '4 Feb 2026',
      category: 'Labor',
    },
    {
      id: '5',
      type: 'expense',
      description: 'Shop Rent',
      amount: 35000,
      date: '4 Feb 2026',
      category: 'Operating',
    },
  ];

  const monthlyData = [
    { month: 'Jan', revenue: 2850000, expenses: 1650000 },
    { month: 'Feb', revenue: 3245000, expenses: 1842000 },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Accounting Dashboard</h2>
        <p className="text-sm text-gray-600 mt-1">
          Financial overview and transactions
        </p>
      </div>

      {/* Financial Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{(financialSummary.totalRevenue / 100000).toFixed(2)}L
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">This month</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Total Expenses</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{(financialSummary.totalExpenses / 100000).toFixed(2)}L
              </p>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">This month</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Net Profit</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                ₹{(financialSummary.netProfit / 100000).toFixed(2)}L
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg">
              <DollarSign className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">This month</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Cash in Hand</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{(financialSummary.cashInHand / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <Wallet className="w-6 h-6 text-purple-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">Available balance</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Bank Balance</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{(financialSummary.bankBalance / 100000).toFixed(2)}L
              </p>
            </div>
            <div className="bg-blue-50 p-3 rounded-lg">
              <CreditCard className="w-6 h-6 text-blue-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">Current account</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Pending Receivables</p>
              <p className="text-2xl font-bold text-orange-600 mt-1">
                ₹{(financialSummary.pendingReceivables / 1000).toFixed(0)}k
              </p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <PiggyBank className="w-6 h-6 text-orange-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">To be collected</p>
        </div>
      </div>

      {/* Monthly Comparison */}
      <div className="bg-white rounded-lg border border-gray-200 p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Monthly Comparison
        </h3>
        <div className="space-y-4">
          {monthlyData.map((data) => {
            const profit = data.revenue - data.expenses;
            const profitMargin = ((profit / data.revenue) * 100).toFixed(1);

            return (
              <div key={data.month}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-900">
                    {data.month} 2026
                  </span>
                  <span className="text-sm font-semibold text-gray-900">
                    ₹{(profit / 100000).toFixed(2)}L ({profitMargin}% margin)
                  </span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-600 w-20">Revenue</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{ width: '100%' }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-900 w-24 text-right">
                      ₹{(data.revenue / 100000).toFixed(2)}L
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-600 w-20">Expenses</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-red-500 h-2 rounded-full"
                        style={{
                          width: `${(data.expenses / data.revenue) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs font-medium text-gray-900 w-24 text-right">
                      ₹{(data.expenses / 100000).toFixed(2)}L
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Transactions
          </h3>
          <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
            View All
          </button>
        </div>
        <div className="divide-y divide-gray-200">
          {recentTransactions.map((transaction) => (
            <div key={transaction.id} className="p-4 flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transaction.type === 'income'
                    ? 'bg-green-100'
                    : 'bg-red-100'
                }`}
              >
                {transaction.type === 'income' ? (
                  <TrendingUp className="w-5 h-5 text-green-600" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 truncate">
                  {transaction.description}
                </p>
                <p className="text-sm text-gray-600">{transaction.category}</p>
              </div>
              <div className="text-right">
                <p
                  className={`text-lg font-bold ${
                    transaction.type === 'income'
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {transaction.type === 'income' ? '+' : '-'}₹
                  {transaction.amount.toLocaleString('en-IN')}
                </p>
                <p className="text-xs text-gray-500">{transaction.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
