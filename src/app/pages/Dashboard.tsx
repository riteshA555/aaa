import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingBag,
  Package,
  Users,
  Clock,
  CheckCircle2,
} from 'lucide-react';

export function Dashboard() {
  const metrics = [
    {
      id: 1,
      label: 'Today\'s Sales',
      value: '₹1,24,500',
      change: '+12.5%',
      trend: 'up',
      icon: DollarSign,
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      id: 2,
      label: 'Pending Orders',
      value: '18',
      change: '-3 from yesterday',
      trend: 'neutral',
      icon: Clock,
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      id: 3,
      label: 'Completed Orders',
      value: '42',
      change: '+8 this week',
      trend: 'up',
      icon: CheckCircle2,
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      id: 4,
      label: 'Total Stock Value',
      value: '₹8,45,000',
      change: '245g Gold, 1.2kg Silver',
      trend: 'neutral',
      icon: Package,
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ];

  const recentOrders = [
    {
      id: 'ORD-2026-0143',
      customer: 'Rajesh Kumar',
      items: 'Gold Ring Set (2 pcs)',
      amount: '₹45,000',
      status: 'pending',
      date: '5 Feb 2026',
    },
    {
      id: 'ORD-2026-0142',
      customer: 'Priya Sharma',
      items: 'Silver Anklet',
      amount: '₹12,500',
      status: 'completed',
      date: '5 Feb 2026',
    },
    {
      id: 'ORD-2026-0141',
      customer: 'Amit Patel',
      items: 'Gold Chain 22K',
      amount: '₹1,25,000',
      status: 'in-production',
      date: '4 Feb 2026',
    },
    {
      id: 'ORD-2026-0140',
      customer: 'Sneha Reddy',
      items: 'Diamond Earrings',
      amount: '₹85,000',
      status: 'completed',
      date: '4 Feb 2026',
    },
  ];

  const todayRates = [
    { metal: 'Gold 24K', rate: '₹6,850', unit: 'per gram', change: '+0.5%' },
    { metal: 'Gold 22K', rate: '₹6,280', unit: 'per gram', change: '+0.5%' },
    { metal: 'Silver', rate: '₹85', unit: 'per gram', change: '-0.2%' },
  ];

  const karigarStatus = [
    { name: 'Ramesh', orders: 5, status: 'active' },
    { name: 'Suresh', orders: 3, status: 'active' },
    { name: 'Mahesh', orders: 7, status: 'active' },
    { name: 'Dinesh', orders: 0, status: 'idle' },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Page Title */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-sm text-gray-600 mt-1">
          Overview of your jewelry business
        </p>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.id}
              className="bg-white rounded-lg border border-gray-200 p-4"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <p className="text-sm text-gray-600 mb-1">{metric.label}</p>
                  <p className="text-2xl font-bold text-gray-900 mb-2">
                    {metric.value}
                  </p>
                  <div className="flex items-center gap-1">
                    {metric.trend === 'up' && (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    )}
                    {metric.trend === 'down' && (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    )}
                    <span className="text-xs text-gray-600">
                      {metric.change}
                    </span>
                  </div>
                </div>
                <div className={`${metric.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${metric.iconColor}`} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Today's Rates */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">
            Today's Metal Rates
          </h3>
        </div>
        <div className="divide-y divide-gray-200">
          {todayRates.map((rate, index) => (
            <div key={index} className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-900">{rate.metal}</p>
                <p className="text-sm text-gray-600">{rate.unit}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-gray-900">{rate.rate}</p>
                <p
                  className={`text-sm ${
                    rate.change.startsWith('+')
                      ? 'text-green-600'
                      : 'text-red-600'
                  }`}
                >
                  {rate.change}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Recent Orders
            </h3>
            <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
              View All
            </button>
          </div>
          <div className="divide-y divide-gray-200">
            {recentOrders.map((order) => (
              <div key={order.id} className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-gray-900 truncate">
                      {order.customer}
                    </p>
                    <p className="text-sm text-gray-600 truncate">
                      {order.items}
                    </p>
                  </div>
                  <span
                    className={`ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap ${
                      order.status === 'completed'
                        ? 'bg-green-100 text-green-700'
                        : order.status === 'pending'
                        ? 'bg-orange-100 text-orange-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}
                  >
                    {order.status === 'completed'
                      ? 'Completed'
                      : order.status === 'pending'
                      ? 'Pending'
                      : 'In Production'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{order.id}</span>
                  <span className="text-sm font-semibold text-gray-900">
                    {order.amount}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Karigar Status */}
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">
              Karigar Status
            </h3>
            <button className="text-sm text-indigo-600 font-medium hover:text-indigo-700">
              View All
            </button>
          </div>
          <div className="divide-y divide-gray-200">
            {karigarStatus.map((karigar, index) => (
              <div key={index} className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                    <Users className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{karigar.name}</p>
                    <p className="text-sm text-gray-600">
                      {karigar.orders} {karigar.orders === 1 ? 'order' : 'orders'} assigned
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    karigar.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  {karigar.status === 'active' ? 'Active' : 'Idle'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
