import { useState } from 'react';
import { Plus, TrendingUp, TrendingDown, Package, Search } from 'lucide-react';

interface StockItem {
  id: string;
  metal: string;
  purity: string;
  weight: number;
  unit: string;
  value: number;
  location: string;
  lastUpdated: string;
}

export function Stock() {
  const [searchQuery, setSearchQuery] = useState('');

  const stockItems: StockItem[] = [
    {
      id: '1',
      metal: 'Gold',
      purity: '24K (999)',
      weight: 245.5,
      unit: 'grams',
      value: 1681425,
      location: 'Main Vault',
      lastUpdated: '5 Feb 2026',
    },
    {
      id: '2',
      metal: 'Gold',
      purity: '22K (916)',
      weight: 520.8,
      unit: 'grams',
      value: 3270624,
      location: 'Main Vault',
      lastUpdated: '5 Feb 2026',
    },
    {
      id: '3',
      metal: 'Gold',
      purity: '18K (750)',
      weight: 180.2,
      unit: 'grams',
      value: 1081200,
      location: 'Workshop',
      lastUpdated: '4 Feb 2026',
    },
    {
      id: '4',
      metal: 'Silver',
      purity: '925',
      weight: 1250,
      unit: 'grams',
      value: 106250,
      location: 'Main Vault',
      lastUpdated: '5 Feb 2026',
    },
    {
      id: '5',
      metal: 'Silver',
      purity: '999',
      weight: 850,
      unit: 'grams',
      value: 72250,
      location: 'Workshop',
      lastUpdated: '3 Feb 2026',
    },
  ];

  const transactions = [
    {
      id: '1',
      type: 'in',
      metal: 'Gold 22K',
      weight: 50,
      date: '5 Feb 2026',
      reference: 'PO-2026-045',
    },
    {
      id: '2',
      type: 'out',
      metal: 'Gold 22K',
      weight: 25,
      date: '5 Feb 2026',
      reference: 'ORD-2026-143',
    },
    {
      id: '3',
      type: 'in',
      metal: 'Silver 925',
      weight: 200,
      date: '4 Feb 2026',
      reference: 'PO-2026-044',
    },
  ];

  const summary = {
    totalValue: stockItems.reduce((sum, item) => sum + item.value, 0),
    goldWeight: stockItems
      .filter((item) => item.metal === 'Gold')
      .reduce((sum, item) => sum + item.weight, 0),
    silverWeight: stockItems
      .filter((item) => item.metal === 'Silver')
      .reduce((sum, item) => sum + item.weight, 0),
  };

  const filteredItems = stockItems.filter(
    (item) =>
      item.metal.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.purity.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Stock Management</h2>
        <p className="text-sm text-gray-600 mt-1">
          Monitor and manage metal inventory
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Total Stock Value</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{summary.totalValue.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg">
              <Package className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Gold Stock</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {summary.goldWeight.toFixed(2)}g
              </p>
            </div>
            <div className="bg-yellow-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">
            Across multiple purities
          </p>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm text-gray-600">Silver Stock</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {summary.silverWeight.toFixed(2)}g
              </p>
            </div>
            <div className="bg-gray-50 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-gray-600" />
            </div>
          </div>
          <p className="text-xs text-gray-600">
            925 & 999 purity
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search by metal or purity..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      {/* Stock Items */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-gray-900">Current Stock</h3>
          <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
            <Plus className="w-4 h-4" />
            Add Stock
          </button>
        </div>

        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4 className="font-semibold text-gray-900">
                  {item.metal} - {item.purity}
                </h4>
                <p className="text-sm text-gray-600 mt-1">{item.location}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">
                  {item.weight} {item.unit}
                </p>
                <p className="text-sm text-gray-600">
                  ₹{item.value.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-gray-500">
                Last updated: {item.lastUpdated}
              </span>
              <button className="text-indigo-600 font-medium hover:text-indigo-700">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Recent Transactions
          </h3>
        </div>
        <div className="divide-y divide-gray-200">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="p-4 flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  transaction.type === 'in'
                    ? 'bg-green-100'
                    : 'bg-red-100'
                }`}
              >
                {transaction.type === 'in' ? (
                  <TrendingDown className="w-5 h-5 text-green-600 rotate-180" />
                ) : (
                  <TrendingDown className="w-5 h-5 text-red-600" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900">
                  {transaction.type === 'in' ? 'Stock In' : 'Stock Out'}
                </p>
                <p className="text-sm text-gray-600">
                  {transaction.metal} • {transaction.weight}g
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-900">{transaction.date}</p>
                <p className="text-xs text-gray-500">{transaction.reference}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
