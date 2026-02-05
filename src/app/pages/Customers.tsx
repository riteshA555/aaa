import { useState } from 'react';
import { Plus, Search, User, Phone, MapPin, ShoppingBag } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  totalOrders: number;
  totalSpent: number;
  lastOrderDate: string;
  status: 'active' | 'inactive';
}

export function Customers() {
  const [searchQuery, setSearchQuery] = useState('');

  const customers: Customer[] = [
    {
      id: '1',
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      email: 'rajesh@example.com',
      address: 'Connaught Place, Delhi',
      totalOrders: 12,
      totalSpent: 485000,
      lastOrderDate: '5 Feb 2026',
      status: 'active',
    },
    {
      id: '2',
      name: 'Priya Sharma',
      phone: '+91 98765 43211',
      email: 'priya@example.com',
      address: 'South Extension, Delhi',
      totalOrders: 8,
      totalSpent: 325000,
      lastOrderDate: '5 Feb 2026',
      status: 'active',
    },
    {
      id: '3',
      name: 'Amit Patel',
      phone: '+91 98765 43212',
      email: 'amit@example.com',
      address: 'Vasant Kunj, Delhi',
      totalOrders: 5,
      totalSpent: 620000,
      lastOrderDate: '4 Feb 2026',
      status: 'active',
    },
    {
      id: '4',
      name: 'Sneha Reddy',
      phone: '+91 98765 43213',
      email: 'sneha@example.com',
      address: 'Greater Kailash, Delhi',
      totalOrders: 15,
      totalSpent: 890000,
      lastOrderDate: '4 Feb 2026',
      status: 'active',
    },
    {
      id: '5',
      name: 'Vikram Singh',
      phone: '+91 98765 43214',
      email: 'vikram@example.com',
      address: 'Dwarka, Delhi',
      totalOrders: 3,
      totalSpent: 185000,
      lastOrderDate: '15 Jan 2026',
      status: 'inactive',
    },
  ];

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery)
  );

  const totalCustomers = customers.length;
  const activeCustomers = customers.filter((c) => c.status === 'active').length;
  const totalRevenue = customers.reduce((sum, c) => sum + c.totalSpent, 0);

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Customers</h2>
        <p className="text-sm text-gray-600 mt-1">
          Manage your customer database
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Customers</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {totalCustomers}
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg">
              <User className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Customers</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {activeCustomers}
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <User className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Revenue</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{(totalRevenue / 100000).toFixed(1)}L
              </p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <ShoppingBag className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or phone number..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      {/* Customers List */}
      <div className="space-y-3">
        {filteredCustomers.map((customer) => (
          <div
            key={customer.id}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                <User className="w-6 h-6 text-indigo-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">
                    {customer.name}
                  </h3>
                  <span
                    className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                      customer.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {customer.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{customer.email}</p>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>{customer.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>{customer.address}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 p-3 bg-gray-50 rounded-lg mb-3">
              <div>
                <p className="text-xs text-gray-600 mb-1">Orders</p>
                <p className="text-lg font-bold text-gray-900">
                  {customer.totalOrders}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Total Spent</p>
                <p className="text-lg font-bold text-gray-900">
                  ₹{(customer.totalSpent / 1000).toFixed(0)}k
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Last Order</p>
                <p className="text-sm font-medium text-gray-900">
                  {customer.lastOrderDate}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                View Profile
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
                Orders
              </button>
            </div>
          </div>
        ))}

        {filteredCustomers.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No customers found</p>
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
