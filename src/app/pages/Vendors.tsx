import { useState } from 'react';
import { Plus, Search, Building2, Phone, MapPin, Package } from 'lucide-react';

interface Vendor {
  id: string;
  name: string;
  companyName: string;
  phone: string;
  email: string;
  address: string;
  category: string;
  totalPurchases: number;
  totalAmount: number;
  lastPurchaseDate: string;
  status: 'active' | 'inactive';
}

export function Vendors() {
  const [searchQuery, setSearchQuery] = useState('');

  const vendors: Vendor[] = [
    {
      id: '1',
      name: 'Suresh Gold Trading',
      companyName: 'Suresh Gold Trading Pvt. Ltd.',
      phone: '+91 98765 11111',
      email: 'suresh@goldtrading.com',
      address: 'Zaveri Bazaar, Mumbai',
      category: 'Gold Supplier',
      totalPurchases: 25,
      totalAmount: 7850000,
      lastPurchaseDate: '4 Feb 2026',
      status: 'active',
    },
    {
      id: '2',
      name: 'Ramesh Silver House',
      companyName: 'Ramesh Silver House',
      phone: '+91 98765 22222',
      email: 'ramesh@silverhouse.com',
      address: 'Chandni Chowk, Delhi',
      category: 'Silver Supplier',
      totalPurchases: 18,
      totalAmount: 980000,
      lastPurchaseDate: '3 Feb 2026',
      status: 'active',
    },
    {
      id: '3',
      name: 'Diamond Gems International',
      companyName: 'Diamond Gems International Ltd.',
      phone: '+91 98765 33333',
      email: 'info@diamondgems.com',
      address: 'Surat, Gujarat',
      category: 'Diamond Supplier',
      totalPurchases: 12,
      totalAmount: 3250000,
      lastPurchaseDate: '1 Feb 2026',
      status: 'active',
    },
    {
      id: '4',
      name: 'Premium Packaging Co.',
      companyName: 'Premium Packaging Co.',
      phone: '+91 98765 44444',
      email: 'sales@premiumpack.com',
      address: 'Noida, UP',
      category: 'Packaging',
      totalPurchases: 45,
      totalAmount: 125000,
      lastPurchaseDate: '28 Jan 2026',
      status: 'active',
    },
    {
      id: '5',
      name: 'Tools & Equipment Mart',
      companyName: 'Tools & Equipment Mart',
      phone: '+91 98765 55555',
      email: 'tools@equipment.com',
      address: 'Paharganj, Delhi',
      category: 'Tools & Equipment',
      totalPurchases: 8,
      totalAmount: 85000,
      lastPurchaseDate: '15 Dec 2025',
      status: 'inactive',
    },
  ];

  const filteredVendors = vendors.filter(
    (vendor) =>
      vendor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vendor.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalVendors = vendors.length;
  const activeVendors = vendors.filter((v) => v.status === 'active').length;
  const totalPurchases = vendors.reduce((sum, v) => sum + v.totalAmount, 0);

  const categories = ['All', 'Gold Supplier', 'Silver Supplier', 'Diamond Supplier', 'Packaging', 'Tools & Equipment'];

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Vendors</h2>
        <p className="text-sm text-gray-600 mt-1">
          Manage your supplier relationships
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Vendors</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {totalVendors}
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg">
              <Building2 className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Active Vendors</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {activeVendors}
              </p>
            </div>
            <div className="bg-green-50 p-3 rounded-lg">
              <Building2 className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Purchases</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{(totalPurchases / 100000).toFixed(1)}L
              </p>
            </div>
            <div className="bg-purple-50 p-3 rounded-lg">
              <Package className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or category..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      {/* Vendors List */}
      <div className="space-y-3">
        {filteredVendors.map((vendor) => (
          <div
            key={vendor.id}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900">{vendor.name}</h3>
                  <span
                    className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                      vendor.status === 'active'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {vendor.status === 'active' ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{vendor.companyName}</p>
                <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium rounded-full bg-indigo-100 text-indigo-700">
                  {vendor.category}
                </span>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <Phone className="w-4 h-4 text-gray-400" />
                <span>{vendor.phone}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4 text-gray-400" />
                <span>{vendor.address}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 p-3 bg-gray-50 rounded-lg mb-3">
              <div>
                <p className="text-xs text-gray-600 mb-1">Purchases</p>
                <p className="text-lg font-bold text-gray-900">
                  {vendor.totalPurchases}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Total Amount</p>
                <p className="text-lg font-bold text-gray-900">
                  ₹{(vendor.totalAmount / 100000).toFixed(1)}L
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 mb-1">Last Purchase</p>
                <p className="text-sm font-medium text-gray-900">
                  {vendor.lastPurchaseDate}
                </p>
              </div>
            </div>

            <div className="flex gap-2">
              <button className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                View Details
              </button>
              <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
                History
              </button>
            </div>
          </div>
        ))}

        {filteredVendors.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <Building2 className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No vendors found</p>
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
