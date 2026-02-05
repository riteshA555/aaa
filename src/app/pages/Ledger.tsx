import { useState } from 'react';
import { Search, Filter, Calendar, TrendingUp, TrendingDown } from 'lucide-react';

interface Transaction {
  id: string;
  date: string;
  description: string;
  type: 'debit' | 'credit';
  amount: number;
  balance: number;
  category: string;
  reference: string;
}

export function Ledger() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<string>('all');

  const transactions: Transaction[] = [
    {
      id: '1',
      date: '5 Feb 2026',
      description: 'Order Payment Received - Rajesh Kumar',
      type: 'credit',
      amount: 45000,
      balance: 2595000,
      category: 'Sales',
      reference: 'ORD-2026-0143',
    },
    {
      id: '2',
      date: '5 Feb 2026',
      description: 'Shop Rent Payment',
      type: 'debit',
      amount: 35000,
      balance: 2550000,
      category: 'Operating Expense',
      reference: 'RENT-FEB-2026',
    },
    {
      id: '3',
      date: '5 Feb 2026',
      description: 'Order Payment Received - Priya Sharma',
      type: 'credit',
      amount: 12500,
      balance: 2585000,
      category: 'Sales',
      reference: 'ORD-2026-0142',
    },
    {
      id: '4',
      date: '4 Feb 2026',
      description: 'Gold Purchase - 50 grams',
      type: 'debit',
      amount: 314000,
      balance: 2572500,
      category: 'Inventory',
      reference: 'PO-2026-045',
    },
    {
      id: '5',
      date: '4 Feb 2026',
      description: 'Karigar Payment - Ramesh',
      type: 'debit',
      amount: 8500,
      balance: 2886500,
      category: 'Labor Cost',
      reference: 'KAR-PAY-045',
    },
    {
      id: '6',
      date: '4 Feb 2026',
      description: 'Order Payment Received - Amit Patel',
      type: 'credit',
      amount: 125000,
      balance: 2895000,
      category: 'Sales',
      reference: 'ORD-2026-0141',
    },
    {
      id: '7',
      date: '3 Feb 2026',
      description: 'Electricity Bill',
      type: 'debit',
      amount: 4500,
      balance: 2770000,
      category: 'Utilities',
      reference: 'ELEC-FEB-2026',
    },
    {
      id: '8',
      date: '3 Feb 2026',
      description: 'Order Payment Received - Sneha Reddy',
      type: 'credit',
      amount: 85000,
      balance: 2774500,
      category: 'Sales',
      reference: 'ORD-2026-0140',
    },
  ];

  const filteredTransactions = transactions.filter((transaction) => {
    const matchesSearch =
      transaction.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      transaction.reference.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'all' || transaction.type === filterType;
    return matchesSearch && matchesType;
  });

  const summary = {
    totalCredits: transactions
      .filter((t) => t.type === 'credit')
      .reduce((sum, t) => sum + t.amount, 0),
    totalDebits: transactions
      .filter((t) => t.type === 'debit')
      .reduce((sum, t) => sum + t.amount, 0),
    currentBalance: transactions[0]?.balance || 0,
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Ledger</h2>
        <p className="text-sm text-gray-600 mt-1">
          Complete transaction history
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Current Balance</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{(summary.currentBalance / 100000).toFixed(2)}L
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Total Credits</p>
              <p className="text-2xl font-bold text-green-600 mt-1">
                ₹{(summary.totalCredits / 100000).toFixed(2)}L
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">This period</p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Total Debits</p>
              <p className="text-2xl font-bold text-red-600 mt-1">
                ₹{(summary.totalDebits / 100000).toFixed(2)}L
              </p>
            </div>
            <div className="bg-red-50 p-3 rounded-lg">
              <TrendingDown className="w-6 h-6 text-red-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">This period</p>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search transactions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
        <button className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          <span className="hidden sm:inline">Date Range</span>
        </button>
      </div>

      {/* Type Filter */}
      <div className="flex gap-2">
        {['all', 'credit', 'debit'].map((type) => (
          <button
            key={type}
            onClick={() => setFilterType(type)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              filterType === type
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {type === 'all'
              ? 'All Transactions'
              : type === 'credit'
              ? 'Credits Only'
              : 'Debits Only'}
          </button>
        ))}
      </div>

      {/* Transactions List */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Description
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Debit
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Credit
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Balance
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm text-gray-600 whitespace-nowrap">
                    {transaction.date}
                  </td>
                  <td className="px-4 py-3">
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {transaction.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-gray-500">
                          {transaction.reference}
                        </span>
                        <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-600">
                          {transaction.category}
                        </span>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-red-600 whitespace-nowrap">
                    {transaction.type === 'debit'
                      ? `₹${transaction.amount.toLocaleString('en-IN')}`
                      : '-'}
                  </td>
                  <td className="px-4 py-3 text-sm text-right font-medium text-green-600 whitespace-nowrap">
                    {transaction.type === 'credit'
                      ? `₹${transaction.amount.toLocaleString('en-IN')}`
                      : '-'}
                  </td>
                  <td className="px-4 py-3 text-sm text-right font-semibold text-gray-900 whitespace-nowrap">
                    ₹{transaction.balance.toLocaleString('en-IN')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredTransactions.length === 0 && (
          <div className="p-8 text-center">
            <p className="text-gray-600">No transactions found</p>
          </div>
        )}
      </div>
    </div>
  );
}
