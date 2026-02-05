import { useState } from 'react';
import { Plus, Search, Calendar, Tag, Receipt } from 'lucide-react';

interface Expense {
  id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
  paymentMode: string;
  reference?: string;
}

export function Expenses() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const expenses: Expense[] = [
    {
      id: '1',
      description: 'Shop Rent - February 2026',
      category: 'Operating',
      amount: 35000,
      date: '5 Feb 2026',
      paymentMode: 'Bank Transfer',
      reference: 'RENT-FEB-2026',
    },
    {
      id: '2',
      description: 'Electricity Bill',
      category: 'Utilities',
      amount: 4500,
      date: '5 Feb 2026',
      paymentMode: 'UPI',
    },
    {
      id: '3',
      description: 'Karigar Payment - Ramesh',
      category: 'Labor',
      amount: 8500,
      date: '4 Feb 2026',
      paymentMode: 'Cash',
    },
    {
      id: '4',
      description: 'Gold Purchase - 50g',
      category: 'Inventory',
      amount: 314000,
      date: '4 Feb 2026',
      paymentMode: 'Bank Transfer',
      reference: 'PO-2026-045',
    },
    {
      id: '5',
      description: 'Office Supplies',
      category: 'Operating',
      amount: 2800,
      date: '3 Feb 2026',
      paymentMode: 'Cash',
    },
    {
      id: '6',
      description: 'Internet & Phone',
      category: 'Utilities',
      amount: 3200,
      date: '3 Feb 2026',
      paymentMode: 'UPI',
    },
  ];

  const categories = [
    'all',
    'Inventory',
    'Labor',
    'Operating',
    'Utilities',
    'Marketing',
    'Other',
  ];

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch = expense.description
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === 'all' || expense.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const totalExpenses = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const expensesByCategory = categories
    .filter((cat) => cat !== 'all')
    .map((category) => {
      const categoryExpenses = expenses.filter((e) => e.category === category);
      const total = categoryExpenses.reduce((sum, e) => sum + e.amount, 0);
      return { category, total, count: categoryExpenses.length };
    })
    .filter((item) => item.count > 0)
    .sort((a, b) => b.total - a.total);

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Expense Manager</h2>
          <p className="text-sm text-gray-600 mt-1">Track and manage expenses</p>
        </div>
      </div>

      {/* Total Expenses Card */}
      <div className="bg-gradient-to-r from-red-50 to-orange-50 rounded-lg border border-red-200 p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-red-700 mb-1">
              Total Expenses{' '}
              {filterCategory !== 'all' && `(${filterCategory})`}
            </p>
            <p className="text-3xl font-bold text-red-900">
              ₹{totalExpenses.toLocaleString('en-IN')}
            </p>
            <p className="text-xs text-red-600 mt-1">
              {filteredExpenses.length} transactions
            </p>
          </div>
          <div className="bg-red-100 p-3 rounded-lg">
            <Receipt className="w-6 h-6 text-red-600" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search expenses..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      {/* Category Filters */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setFilterCategory(category)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filterCategory === category
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {category === 'all' ? 'All Categories' : category}
          </button>
        ))}
      </div>

      {/* Category Summary */}
      {filterCategory === 'all' && expensesByCategory.length > 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <h3 className="text-sm font-semibold text-gray-900 mb-3">
            Expenses by Category
          </h3>
          <div className="space-y-2">
            {expensesByCategory.map((item) => (
              <div key={item.category} className="flex items-center gap-3">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-gray-700">
                      {item.category}
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      ₹{item.total.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className="bg-indigo-600 h-1.5 rounded-full"
                      style={{
                        width: `${
                          (item.total /
                            expenses.reduce((sum, e) => sum + e.amount, 0)) *
                          100
                        }%`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Expenses List */}
      <div className="space-y-3">
        {filteredExpenses.map((expense) => (
          <div
            key={expense.id}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-gray-900 truncate">
                  {expense.description}
                </h3>
                <div className="flex items-center gap-2 mt-1">
                  <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-gray-100 text-gray-700">
                    {expense.category}
                  </span>
                  {expense.reference && (
                    <span className="text-xs text-gray-500">
                      {expense.reference}
                    </span>
                  )}
                </div>
              </div>
              <div className="text-right ml-4">
                <p className="text-lg font-bold text-red-600">
                  ₹{expense.amount.toLocaleString('en-IN')}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-4 text-gray-600">
                <div className="flex items-center gap-1">
                  <Calendar className="w-4 h-4" />
                  <span>{expense.date}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Tag className="w-4 h-4" />
                  <span>{expense.paymentMode}</span>
                </div>
              </div>
              <button className="text-indigo-600 font-medium hover:text-indigo-700">
                Edit
              </button>
            </div>
          </div>
        ))}

        {filteredExpenses.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <Receipt className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No expenses found</p>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 lg:bottom-8 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 flex items-center justify-center z-20">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
