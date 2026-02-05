import { TrendingUp, TrendingDown, Calendar, Edit2 } from 'lucide-react';

interface RateEntry {
  date: string;
  gold24k: number;
  gold22k: number;
  gold18k: number;
  silver925: number;
  silver999: number;
  changes: {
    gold24k: number;
    gold22k: number;
    gold18k: number;
    silver925: number;
    silver999: number;
  };
}

export function Rates() {
  const rateHistory: RateEntry[] = [
    {
      date: '5 Feb 2026',
      gold24k: 6850,
      gold22k: 6280,
      gold18k: 5140,
      silver925: 85,
      silver999: 90,
      changes: {
        gold24k: 35,
        gold22k: 32,
        gold18k: 26,
        silver925: -2,
        silver999: -1,
      },
    },
    {
      date: '4 Feb 2026',
      gold24k: 6815,
      gold22k: 6248,
      gold18k: 5114,
      silver925: 87,
      silver999: 91,
      changes: {
        gold24k: -20,
        gold22k: -18,
        gold18k: -15,
        silver925: 1,
        silver999: 1,
      },
    },
    {
      date: '3 Feb 2026',
      gold24k: 6835,
      gold22k: 6266,
      gold18k: 5129,
      silver925: 86,
      silver999: 90,
      changes: {
        gold24k: 15,
        gold22k: 14,
        gold18k: 11,
        silver925: 0,
        silver999: 0,
      },
    },
  ];

  const todayRates = rateHistory[0];

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Metal Rates</h2>
          <p className="text-sm text-gray-600 mt-1">
            Daily gold and silver rates
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
          <Edit2 className="w-4 h-4" />
          Update Rates
        </button>
      </div>

      {/* Today's Rates */}
      <div>
        <div className="flex items-center gap-2 mb-3">
          <Calendar className="w-5 h-5 text-gray-600" />
          <h3 className="text-lg font-semibold text-gray-900">
            Today's Rates - {todayRates.date}
          </h3>
        </div>

        <div className="space-y-3">
          {/* Gold Rates */}
          <div className="bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg border border-yellow-200 p-4">
            <h4 className="text-sm font-semibold text-yellow-900 mb-3">
              Gold Rates (per gram)
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">24K (999)</p>
                  <p className="text-xs text-gray-600">Pure Gold</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">
                    ₹{todayRates.gold24k.toLocaleString('en-IN')}
                  </p>
                  <div
                    className={`flex items-center justify-end gap-1 text-sm ${
                      todayRates.changes.gold24k >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {todayRates.changes.gold24k >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>
                      {todayRates.changes.gold24k >= 0 ? '+' : ''}
                      {todayRates.changes.gold24k}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">22K (916)</p>
                  <p className="text-xs text-gray-600">Standard Gold</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">
                    ₹{todayRates.gold22k.toLocaleString('en-IN')}
                  </p>
                  <div
                    className={`flex items-center justify-end gap-1 text-sm ${
                      todayRates.changes.gold22k >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {todayRates.changes.gold22k >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>
                      {todayRates.changes.gold22k >= 0 ? '+' : ''}
                      {todayRates.changes.gold22k}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">18K (750)</p>
                  <p className="text-xs text-gray-600">Light Gold</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">
                    ₹{todayRates.gold18k.toLocaleString('en-IN')}
                  </p>
                  <div
                    className={`flex items-center justify-end gap-1 text-sm ${
                      todayRates.changes.gold18k >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {todayRates.changes.gold18k >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>
                      {todayRates.changes.gold18k >= 0 ? '+' : ''}
                      {todayRates.changes.gold18k}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Silver Rates */}
          <div className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg border border-gray-200 p-4">
            <h4 className="text-sm font-semibold text-gray-900 mb-3">
              Silver Rates (per gram)
            </h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">925 Silver</p>
                  <p className="text-xs text-gray-600">Sterling Silver</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">
                    ₹{todayRates.silver925}
                  </p>
                  <div
                    className={`flex items-center justify-end gap-1 text-sm ${
                      todayRates.changes.silver925 >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {todayRates.changes.silver925 >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>
                      {todayRates.changes.silver925 >= 0 ? '+' : ''}
                      {todayRates.changes.silver925}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">999 Silver</p>
                  <p className="text-xs text-gray-600">Pure Silver</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">
                    ₹{todayRates.silver999}
                  </p>
                  <div
                    className={`flex items-center justify-end gap-1 text-sm ${
                      todayRates.changes.silver999 >= 0
                        ? 'text-green-600'
                        : 'text-red-600'
                    }`}
                  >
                    {todayRates.changes.silver999 >= 0 ? (
                      <TrendingUp className="w-4 h-4" />
                    ) : (
                      <TrendingDown className="w-4 h-4" />
                    )}
                    <span>
                      {todayRates.changes.silver999 >= 0 ? '+' : ''}
                      {todayRates.changes.silver999}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Rate History */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Rate History</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Date
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Gold 24K
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Gold 22K
                </th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">
                  Silver 925
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {rateHistory.map((rate, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                    {rate.date}
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <div className="font-medium text-gray-900">
                      ₹{rate.gold24k.toLocaleString('en-IN')}
                    </div>
                    <div
                      className={`text-xs ${
                        rate.changes.gold24k >= 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {rate.changes.gold24k >= 0 ? '+' : ''}
                      {rate.changes.gold24k}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <div className="font-medium text-gray-900">
                      ₹{rate.gold22k.toLocaleString('en-IN')}
                    </div>
                    <div
                      className={`text-xs ${
                        rate.changes.gold22k >= 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {rate.changes.gold22k >= 0 ? '+' : ''}
                      {rate.changes.gold22k}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-right">
                    <div className="font-medium text-gray-900">
                      ₹{rate.silver925}
                    </div>
                    <div
                      className={`text-xs ${
                        rate.changes.silver925 >= 0
                          ? 'text-green-600'
                          : 'text-red-600'
                      }`}
                    >
                      {rate.changes.silver925 >= 0 ? '+' : ''}
                      {rate.changes.silver925}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
