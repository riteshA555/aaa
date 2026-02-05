import { useState } from 'react';
import { Plus, Search, Grid3x3, List, Gem, Eye } from 'lucide-react';

interface CatalogItem {
  id: string;
  name: string;
  code: string;
  category: string;
  metal: string;
  purity: string;
  approxWeight: number;
  makingCharges: number;
  image?: string;
  inStock: boolean;
}

export function Catalog() {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');

  const catalogItems: CatalogItem[] = [
    {
      id: '1',
      name: 'Classic Gold Ring',
      code: 'GR-001',
      category: 'Ring',
      metal: 'Gold',
      purity: '22K',
      approxWeight: 4.5,
      makingCharges: 800,
      inStock: true,
    },
    {
      id: '2',
      name: 'Diamond Necklace Set',
      code: 'DN-045',
      category: 'Necklace',
      metal: 'Gold',
      purity: '18K',
      approxWeight: 25.0,
      makingCharges: 15000,
      inStock: true,
    },
    {
      id: '3',
      name: 'Silver Anklet Pair',
      code: 'SA-012',
      category: 'Anklet',
      metal: 'Silver',
      purity: '925',
      approxWeight: 45.0,
      makingCharges: 1200,
      inStock: false,
    },
    {
      id: '4',
      name: 'Gold Chain 20 inch',
      code: 'GC-089',
      category: 'Chain',
      metal: 'Gold',
      purity: '22K',
      approxWeight: 18.5,
      makingCharges: 3500,
      inStock: true,
    },
    {
      id: '5',
      name: 'Temple Bangles Set (6 pcs)',
      code: 'TB-023',
      category: 'Bangle',
      metal: 'Gold',
      purity: '22K',
      approxWeight: 48.0,
      makingCharges: 8000,
      inStock: true,
    },
    {
      id: '6',
      name: 'Pearl Earrings',
      code: 'PE-056',
      category: 'Earrings',
      metal: 'Gold',
      purity: '18K',
      approxWeight: 6.2,
      makingCharges: 2500,
      inStock: true,
    },
  ];

  const categories = ['all', 'Ring', 'Necklace', 'Chain', 'Bangle', 'Earrings', 'Anklet'];

  const filteredItems = catalogItems.filter((item) => {
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.code.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      filterCategory === 'all' || item.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="p-4 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Product Catalog</h2>
          <p className="text-sm text-gray-600 mt-1">
            Browse and manage jewelry designs
          </p>
        </div>
      </div>

      {/* Search and View Toggle */}
      <div className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by name or code..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          />
        </div>
        <div className="flex gap-2 bg-white border border-gray-300 rounded-lg p-1">
          <button
            onClick={() => setViewMode('grid')}
            className={`p-2 rounded ${
              viewMode === 'grid'
                ? 'bg-indigo-100 text-indigo-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <Grid3x3 className="w-5 h-5" />
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`p-2 rounded ${
              viewMode === 'list'
                ? 'bg-indigo-100 text-indigo-600'
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            <List className="w-5 h-5" />
          </button>
        </div>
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
            {category === 'all' ? 'All Products' : category}
          </button>
        ))}
      </div>

      {/* Catalog Items - Grid View */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow"
            >
              {/* Image Placeholder */}
              <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 h-48 flex items-center justify-center">
                <Gem className="w-16 h-16 text-yellow-600 opacity-50" />
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 truncate">
                      {item.name}
                    </h3>
                    <p className="text-sm text-gray-600">{item.code}</p>
                  </div>
                  <span
                    className={`ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap ${
                      item.inStock
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {item.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </div>

                <div className="space-y-1 mb-3">
                  <p className="text-sm text-gray-700">
                    <span className="text-gray-500">Metal:</span> {item.metal}{' '}
                    {item.purity}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="text-gray-500">Weight:</span> ~
                    {item.approxWeight}g
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="text-gray-500">Making:</span> ₹
                    {item.makingCharges.toLocaleString('en-IN')}
                  </p>
                </div>

                <button className="w-full px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 flex items-center justify-center gap-2">
                  <Eye className="w-4 h-4" />
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Catalog Items - List View */}
      {viewMode === 'list' && (
        <div className="space-y-3">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Image Placeholder */}
                <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 w-20 h-20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Gem className="w-8 h-8 text-yellow-600 opacity-50" />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900">
                        {item.name}
                      </h3>
                      <p className="text-sm text-gray-600">{item.code}</p>
                    </div>
                    <span
                      className={`ml-2 px-2 py-1 text-xs font-medium rounded-full whitespace-nowrap ${
                        item.inStock
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {item.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-gray-700 mb-3">
                    <span>
                      <span className="text-gray-500">Metal:</span> {item.metal}{' '}
                      {item.purity}
                    </span>
                    <span>
                      <span className="text-gray-500">Weight:</span> ~
                      {item.approxWeight}g
                    </span>
                    <span>
                      <span className="text-gray-500">Making:</span> ₹
                      {item.makingCharges.toLocaleString('en-IN')}
                    </span>
                    <span>
                      <span className="text-gray-500">Category:</span>{' '}
                      {item.category}
                    </span>
                  </div>

                  <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 inline-flex items-center gap-2">
                    <Eye className="w-4 h-4" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {filteredItems.length === 0 && (
        <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
          <Gem className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No products found</p>
          <p className="text-sm text-gray-500 mt-1">
            Try adjusting your search or filter
          </p>
        </div>
      )}

      {/* Floating Action Button */}
      <button className="fixed bottom-24 right-6 lg:bottom-8 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 flex items-center justify-center z-20">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
