import { FileText, Download, Calendar } from 'lucide-react';

interface GSTReport {
  period: string;
  totalSales: number;
  taxableSales: number;
  cgst: number;
  sgst: number;
  igst: number;
  totalGST: number;
  status: 'filed' | 'pending';
}

export function GSTReports() {
  const reports: GSTReport[] = [
    {
      period: 'Jan 2026',
      totalSales: 2850000,
      taxableSales: 2850000,
      cgst: 42750,
      sgst: 42750,
      igst: 0,
      totalGST: 85500,
      status: 'filed',
    },
    {
      period: 'Feb 2026',
      totalSales: 3245000,
      taxableSales: 3245000,
      cgst: 48675,
      sgst: 48675,
      igst: 0,
      totalGST: 97350,
      status: 'pending',
    },
    {
      period: 'Dec 2025',
      totalSales: 2650000,
      taxableSales: 2650000,
      cgst: 39750,
      sgst: 39750,
      igst: 0,
      totalGST: 79500,
      status: 'filed',
    },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">GST Reports</h2>
        <p className="text-sm text-gray-600 mt-1">
          Tax compliance and filing reports
        </p>
      </div>

      {/* Current Period Summary */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200 p-4">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-sm text-indigo-700">Current Period</p>
            <p className="text-2xl font-bold text-indigo-900 mt-1">
              {reports[1].period}
            </p>
          </div>
          <span className="px-3 py-1 text-xs font-medium rounded-full bg-orange-100 text-orange-700">
            Pending Filing
          </span>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <p className="text-xs text-indigo-600 mb-1">Total Sales</p>
            <p className="text-lg font-bold text-indigo-900">
              ₹{(reports[1].totalSales / 100000).toFixed(2)}L
            </p>
          </div>
          <div>
            <p className="text-xs text-indigo-600 mb-1">CGST</p>
            <p className="text-lg font-bold text-indigo-900">
              ₹{reports[1].cgst.toLocaleString('en-IN')}
            </p>
          </div>
          <div>
            <p className="text-xs text-indigo-600 mb-1">SGST</p>
            <p className="text-lg font-bold text-indigo-900">
              ₹{reports[1].sgst.toLocaleString('en-IN')}
            </p>
          </div>
          <div>
            <p className="text-xs text-indigo-600 mb-1">Total GST</p>
            <p className="text-lg font-bold text-indigo-900">
              ₹{reports[1].totalGST.toLocaleString('en-IN')}
            </p>
          </div>
        </div>

        <button className="w-full mt-4 px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2">
          <FileText className="w-4 h-4" />
          Generate GSTR-1 Report
        </button>
      </div>

      {/* Reports History */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-3">
          Filing History
        </h3>
        <div className="space-y-3">
          {reports.map((report, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-indigo-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900">
                      GST Return - {report.period}
                    </h4>
                    <p className="text-sm text-gray-600">
                      Total Sales: ₹{(report.totalSales / 100000).toFixed(2)}L
                    </p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 text-xs font-medium rounded-full ${
                    report.status === 'filed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-orange-100 text-orange-700'
                  }`}
                >
                  {report.status === 'filed' ? 'Filed' : 'Pending'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-3 p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-xs text-gray-600 mb-1">CGST (1.5%)</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ₹{report.cgst.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">SGST (1.5%)</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ₹{report.sgst.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">IGST</p>
                  <p className="text-sm font-semibold text-gray-900">
                    ₹{report.igst.toLocaleString('en-IN')}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Total GST</p>
                  <p className="text-sm font-bold text-indigo-600">
                    ₹{report.totalGST.toLocaleString('en-IN')}
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
                <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                  <FileText className="w-4 h-4" />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Info */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex gap-3">
          <div className="flex-shrink-0">
            <Calendar className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-blue-900 mb-1">
              Filing Deadlines
            </h4>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• GSTR-1: 11th of next month</li>
              <li>• GSTR-3B: 20th of next month</li>
              <li>• GSTR-9 (Annual): 31st December</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
