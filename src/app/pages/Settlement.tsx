import { useState } from 'react';
import { Calendar, User, Package, Scale, IndianRupee, CheckCircle2, AlertCircle } from 'lucide-react';

interface Settlement {
  id: string;
  karigarName: string;
  orderNumber: string;
  productName: string;
  metalGiven: number;
  metalReturned: number;
  laborCharges: number;
  date: string;
  status: 'pending' | 'completed';
}

export function Settlement() {
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const settlements: Settlement[] = [
    {
      id: '1',
      karigarName: 'Ramesh Kumar',
      orderNumber: 'ORD-2026-0140',
      productName: 'Gold Ring Set',
      metalGiven: 20.5,
      metalReturned: 18.2,
      laborCharges: 2500,
      date: '5 Feb 2026',
      status: 'pending',
    },
    {
      id: '2',
      karigarName: 'Mahesh Singh',
      orderNumber: 'ORD-2026-0138',
      productName: 'Gold Bangles (6 pcs)',
      metalGiven: 55.0,
      metalReturned: 48.5,
      laborCharges: 8000,
      date: '4 Feb 2026',
      status: 'completed',
    },
    {
      id: '3',
      karigarName: 'Suresh Patel',
      orderNumber: 'ORD-2026-0136',
      productName: 'Gold Chain',
      metalGiven: 22.0,
      metalReturned: 18.5,
      laborCharges: 3500,
      date: '3 Feb 2026',
      status: 'completed',
    },
    {
      id: '4',
      karigarName: 'Ramesh Kumar',
      orderNumber: 'ORD-2026-0133',
      productName: 'Diamond Pendant',
      metalGiven: 8.5,
      metalReturned: 7.2,
      laborCharges: 1800,
      date: '2 Feb 2026',
      status: 'pending',
    },
  ];

  const filteredSettlements = settlements.filter((settlement) => {
    if (filterStatus === 'all') return true;
    return settlement.status === filterStatus;
  });

  const statusCounts = {
    all: settlements.length,
    pending: settlements.filter((s) => s.status === 'pending').length,
    completed: settlements.filter((s) => s.status === 'completed').length,
  };

  const totalPending = settlements
    .filter((s) => s.status === 'pending')
    .reduce((sum, s) => sum + s.laborCharges, 0);

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Karigar Settlement</h2>
        <p className="text-sm text-gray-600 mt-1">
          Manage material balancing and labor payments
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Pending Settlements</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                {statusCounts.pending}
              </p>
            </div>
            <div className="bg-orange-50 p-3 rounded-lg">
              <AlertCircle className="w-6 h-6 text-orange-600" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-600">Total Pending Amount</p>
              <p className="text-2xl font-bold text-gray-900 mt-1">
                ₹{totalPending.toLocaleString('en-IN')}
              </p>
            </div>
            <div className="bg-indigo-50 p-3 rounded-lg">
              <IndianRupee className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Status Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {(['all', 'pending', 'completed'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
              filterStatus === status
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)} (
            {statusCounts[status]})
          </button>
        ))}
      </div>

      {/* Settlements List */}
      <div className="space-y-3">
        {filteredSettlements.map((settlement) => {
          const metalDifference = settlement.metalGiven - settlement.metalReturned;
          const hasMetalLoss = metalDifference > 0.5;

          return (
            <div
              key={settlement.id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">
                      {settlement.orderNumber}
                    </h3>
                    <span
                      className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                        settlement.status === 'completed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-orange-100 text-orange-700'
                      }`}
                    >
                      {settlement.status === 'completed' ? (
                        <span className="flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" />
                          Completed
                        </span>
                      ) : (
                        'Pending'
                      )}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600">
                    {settlement.productName}
                  </p>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-2 mb-3">
                <div className="flex items-center gap-2 text-sm">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-700">{settlement.karigarName}</span>
                </div>

                <div className="flex items-center gap-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600">{settlement.date}</span>
                </div>
              </div>

              {/* Metal Balance */}
              <div className="bg-gray-50 p-3 rounded-lg mb-3">
                <div className="flex items-center gap-2 mb-2">
                  <Scale className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-900">
                    Metal Balance
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-gray-600 mb-1">Given</p>
                    <p className="font-semibold text-gray-900">
                      {settlement.metalGiven}g
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Returned</p>
                    <p className="font-semibold text-gray-900">
                      {settlement.metalReturned}g
                    </p>
                  </div>
                  <div>
                    <p className="text-gray-600 mb-1">Difference</p>
                    <p
                      className={`font-semibold ${
                        hasMetalLoss ? 'text-red-600' : 'text-green-600'
                      }`}
                    >
                      {metalDifference.toFixed(2)}g
                    </p>
                  </div>
                </div>
              </div>

              {/* Labor Charges */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <IndianRupee className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">Labor Charges:</span>
                </div>
                <span className="text-lg font-bold text-gray-900">
                  ₹{settlement.laborCharges.toLocaleString('en-IN')}
                </span>
              </div>

              {/* Actions */}
              {settlement.status === 'pending' && (
                <button className="w-full px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
                  Complete Settlement
                </button>
              )}

              {settlement.status === 'completed' && (
                <button className="w-full px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
                  View Receipt
                </button>
              )}
            </div>
          );
        })}

        {filteredSettlements.length === 0 && (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <Package className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-gray-600">No settlements found</p>
          </div>
        )}
      </div>
    </div>
  );
}
