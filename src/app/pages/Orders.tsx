import { useState } from 'react';
import { Plus, Search, Filter, Calendar, User, Package, IndianRupee, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { CreateOrderModal } from '../components/CreateOrderModal';

type OrderStatus = 'pending' | 'in-production' | 'completed' | 'cancelled';

interface Order {
  id: string;
  orderNumber: string;
  customer: string;
  customerPhone: string;
  items: string;
  itemCount: number;
  amount: number;
  status: OrderStatus;
  date: string;
  deliveryDate: string;
  karigar?: string;
}

export function Orders() {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all');

  const orders: Order[] = [
    {
      id: '1',
      orderNumber: 'ORD-2026-0143',
      customer: 'Rajesh Kumar',
      customerPhone: '+91 98765 43210',
      items: 'Gold Ring Set',
      itemCount: 2,
      amount: 45000,
      status: 'pending',
      date: '5 Feb 2026',
      deliveryDate: '15 Feb 2026',
    },
    {
      id: '2',
      orderNumber: 'ORD-2026-0142',
      customer: 'Priya Sharma',
      customerPhone: '+91 98765 43211',
      items: 'Silver Anklet',
      itemCount: 1,
      amount: 12500,
      status: 'completed',
      date: '5 Feb 2026',
      deliveryDate: '8 Feb 2026',
    },
    {
      id: '3',
      orderNumber: 'ORD-2026-0141',
      customer: 'Amit Patel',
      customerPhone: '+91 98765 43212',
      items: 'Gold Chain 22K',
      itemCount: 1,
      amount: 125000,
      status: 'in-production',
      date: '4 Feb 2026',
      deliveryDate: '20 Feb 2026',
      karigar: 'Ramesh',
    },
    {
      id: '4',
      orderNumber: 'ORD-2026-0140',
      customer: 'Sneha Reddy',
      customerPhone: '+91 98765 43213',
      items: 'Diamond Earrings',
      itemCount: 1,
      amount: 85000,
      status: 'completed',
      date: '4 Feb 2026',
      deliveryDate: '10 Feb 2026',
    },
    {
      id: '5',
      orderNumber: 'ORD-2026-0139',
      customer: 'Vikram Singh',
      customerPhone: '+91 98765 43214',
      items: 'Gold Bangles Set',
      itemCount: 6,
      amount: 180000,
      status: 'in-production',
      date: '3 Feb 2026',
      deliveryDate: '18 Feb 2026',
      karigar: 'Suresh',
    },
    {
      id: '6',
      orderNumber: 'ORD-2026-0138',
      customer: 'Meera Joshi',
      customerPhone: '+91 98765 43215',
      items: 'Silver Payal',
      itemCount: 2,
      amount: 8500,
      status: 'cancelled',
      date: '3 Feb 2026',
      deliveryDate: '12 Feb 2026',
    },
  ];

  const getStatusConfig = (status: OrderStatus) => {
    switch (status) {
      case 'completed':
        return {
          label: 'Completed',
          bgColor: 'bg-green-100',
          textColor: 'text-green-700',
          icon: CheckCircle2,
        };
      case 'pending':
        return {
          label: 'Pending',
          bgColor: 'bg-orange-100',
          textColor: 'text-orange-700',
          icon: Clock,
        };
      case 'in-production':
        return {
          label: 'In Production',
          bgColor: 'bg-blue-100',
          textColor: 'text-blue-700',
          icon: Package,
        };
      case 'cancelled':
        return {
          label: 'Cancelled',
          bgColor: 'bg-red-100',
          textColor: 'text-red-700',
          icon: XCircle,
        };
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.customer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const statusCounts = {
    all: orders.length,
    pending: orders.filter((o) => o.status === 'pending').length,
    'in-production': orders.filter((o) => o.status === 'in-production').length,
    completed: orders.filter((o) => o.status === 'completed').length,
    cancelled: orders.filter((o) => o.status === 'cancelled').length,
  };

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Orders</h2>
          <p className="text-sm text-gray-600 mt-1">
            Manage customer orders and track production
          </p>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="space-y-3">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by customer name or order number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>

        {/* Status Filter Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {(['all', 'pending', 'in-production', 'completed', 'cancelled'] as const).map(
            (status) => (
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
                  : status === 'in-production'
                  ? 'In Production'
                  : status.charAt(0).toUpperCase() + status.slice(1)}{' '}
                ({statusCounts[status]})
              </button>
            )
          )}
        </div>
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {filteredOrders.map((order) => {
          const statusConfig = getStatusConfig(order.status);
          const StatusIcon = statusConfig.icon;

          return (
            <div
              key={order.id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              {/* Order Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {order.orderNumber}
                    </h3>
                    <span
                      className={`px-2 py-0.5 text-xs font-medium rounded-full ${statusConfig.bgColor} ${statusConfig.textColor} flex items-center gap-1`}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {statusConfig.label}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-gray-900">
                    ₹{order.amount.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              {/* Order Details */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-900">{order.customer}</span>
                  <span className="text-gray-500">•</span>
                  <span className="text-gray-600">{order.customerPhone}</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Package className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">
                    {order.items} ({order.itemCount}{' '}
                    {order.itemCount === 1 ? 'item' : 'items'})
                  </span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">
                    Delivery: {order.deliveryDate}
                  </span>
                </div>

                {order.karigar && (
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-4 h-4 rounded-full bg-indigo-100 flex items-center justify-center">
                      <span className="text-xs text-indigo-600 font-semibold">
                        K
                      </span>
                    </div>
                    <span className="text-gray-700">
                      Assigned to: {order.karigar}
                    </span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="mt-4 flex gap-2">
                <button className="flex-1 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                  View Details
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
                  Print
                </button>
              </div>
            </div>
          );
        })}

        {filteredOrders.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No orders found</p>
            <p className="text-sm text-gray-500 mt-1">
              Try adjusting your search or filter
            </p>
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => setShowCreateModal(true)}
        className="fixed bottom-24 right-6 lg:bottom-8 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 flex items-center justify-center z-20"
      >
        <Plus className="w-6 h-6" />
      </button>

      {/* Create Order Modal */}
      {showCreateModal && (
        <CreateOrderModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}
