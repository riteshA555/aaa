import { useState } from 'react';
import { Plus, Search, User, Phone, MapPin, Briefcase, Clock } from 'lucide-react';

interface Karigar {
  id: string;
  name: string;
  phone: string;
  specialization: string;
  address: string;
  activeOrders: number;
  completedOrders: number;
  pendingSettlement: number;
  status: 'active' | 'idle' | 'on-leave';
  joinedDate: string;
}

export function Karigar() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const karigars: Karigar[] = [
    {
      id: '1',
      name: 'Ramesh Kumar',
      phone: '+91 98765 11111',
      specialization: 'Gold Ring Making',
      address: 'Karol Bagh, Delhi',
      activeOrders: 5,
      completedOrders: 142,
      pendingSettlement: 45000,
      status: 'active',
      joinedDate: 'Jan 2024',
    },
    {
      id: '2',
      name: 'Suresh Patel',
      phone: '+91 98765 22222',
      specialization: 'Chain & Necklace',
      address: 'Chandni Chowk, Delhi',
      activeOrders: 3,
      completedOrders: 98,
      pendingSettlement: 28000,
      status: 'active',
      joinedDate: 'Mar 2024',
    },
    {
      id: '3',
      name: 'Mahesh Singh',
      phone: '+91 98765 33333',
      specialization: 'Bangle & Bracelet',
      address: 'Darya Ganj, Delhi',
      activeOrders: 7,
      completedOrders: 205,
      pendingSettlement: 65000,
      status: 'active',
      joinedDate: 'Jun 2023',
    },
    {
      id: '4',
      name: 'Dinesh Verma',
      phone: '+91 98765 44444',
      specialization: 'General Work',
      address: 'Lajpat Nagar, Delhi',
      activeOrders: 0,
      completedOrders: 56,
      pendingSettlement: 0,
      status: 'idle',
      joinedDate: 'Sep 2024',
    },
    {
      id: '5',
      name: 'Rajesh Sharma',
      phone: '+91 98765 55555',
      specialization: 'Diamond Setting',
      address: 'Sadar Bazar, Delhi',
      activeOrders: 0,
      completedOrders: 178,
      pendingSettlement: 15000,
      status: 'on-leave',
      joinedDate: 'May 2023',
    },
  ];

  const getStatusConfig = (status: Karigar['status']) => {
    switch (status) {
      case 'active':
        return {
          label: 'Active',
          bgColor: 'bg-green-100',
          textColor: 'text-green-700',
        };
      case 'idle':
        return {
          label: 'Idle',
          bgColor: 'bg-gray-100',
          textColor: 'text-gray-600',
        };
      case 'on-leave':
        return {
          label: 'On Leave',
          bgColor: 'bg-orange-100',
          textColor: 'text-orange-700',
        };
    }
  };

  const filteredKarigars = karigars.filter((karigar) => {
    const matchesSearch =
      karigar.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      karigar.specialization.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter =
      filterStatus === 'all' || karigar.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const statusCounts = {
    all: karigars.length,
    active: karigars.filter((k) => k.status === 'active').length,
    idle: karigars.filter((k) => k.status === 'idle').length,
    'on-leave': karigars.filter((k) => k.status === 'on-leave').length,
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Karigar Master</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manage artisan workers and their assignments
          </p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <input
          type="text"
          placeholder="Search by name or specialization..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        />
      </div>

      {/* Status Filter Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {(['all', 'active', 'idle', 'on-leave'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filterStatus === status
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {status === 'all'
              ? 'All'
              : status === 'on-leave'
              ? 'On Leave'
              : status.charAt(0).toUpperCase() + status.slice(1)}{' '}
            ({statusCounts[status]})
          </button>
        ))}
      </div>

      {/* Karigar List */}
      <div className="space-y-3">
        {filteredKarigars.map((karigar) => {
          const statusConfig = getStatusConfig(karigar.status);

          return (
            <div
              key={karigar.id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
                    <User className="w-6 h-6 text-indigo-600" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-gray-900">
                        {karigar.name}
                      </h3>
                      <span
                        className={`px-2 py-0.5 text-xs font-medium rounded-full ${statusConfig.bgColor} ${statusConfig.textColor}`}
                      >
                        {statusConfig.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-1">
                      {karigar.specialization}
                    </p>
                  </div>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Phone className="w-4 h-4 text-gray-400" />
                  <span>{karigar.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <MapPin className="w-4 h-4 text-gray-400" />
                  <span>{karigar.address}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-700">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span>Joined {karigar.joinedDate}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-3 mb-3 p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Active Orders</p>
                  <p className="text-lg font-bold text-gray-900">
                    {karigar.activeOrders}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Completed</p>
                  <p className="text-lg font-bold text-gray-900">
                    {karigar.completedOrders}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Pending</p>
                  <p className="text-lg font-bold text-orange-600">
                    ₹{(karigar.pendingSettlement / 1000).toFixed(0)}k
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                  View Profile
                </button>
                {karigar.pendingSettlement > 0 && (
                  <button className="px-4 py-2 border border-orange-300 bg-orange-50 text-orange-700 text-sm font-medium rounded-lg hover:bg-orange-100">
                    Settle Payment
                  </button>
                )}
              </div>
            </div>
          );
        })}

        {filteredKarigars.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <User className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No karigars found</p>
            <p className="text-sm text-gray-500 mt-1">
              Try adjusting your search or filter
            </p>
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
