import {
  Home,
  ShoppingBag,
  Package,
  Gem,
  Users,
  Coins,
  TrendingUp,
  Calculator,
  FileText,
  Receipt,
  UserCircle,
  Building2,
  Settings,
} from 'lucide-react';

interface SidebarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const menuSections = [
    {
      title: 'Main',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: Home },
      ],
    },
    {
      title: 'Orders & Sales',
      items: [
        { id: 'orders', label: 'Orders', icon: ShoppingBag },
      ],
    },
    {
      title: 'Inventory & Production',
      items: [
        { id: 'stock', label: 'Stock Management', icon: Package },
        { id: 'catalog', label: 'Unified Catalog', icon: Gem },
        { id: 'karigar', label: 'Karigar Master', icon: Users },
        { id: 'settlement', label: 'Karigar Settlement', icon: Coins },
        { id: 'rates', label: 'Silver Rates', icon: TrendingUp },
      ],
    },
    {
      title: 'Accounting & Finance',
      items: [
        { id: 'accounting', label: 'Accounting Dashboard', icon: Calculator },
        { id: 'expenses', label: 'Expense Manager', icon: Receipt },
        { id: 'ledger', label: 'Ledger', icon: FileText },
        { id: 'gst-reports', label: 'GST Reports', icon: FileText },
      ],
    },
    {
      title: 'Contacts',
      items: [
        { id: 'customers', label: 'Customers', icon: UserCircle },
        { id: 'vendors', label: 'Vendors', icon: Building2 },
      ],
    },
    {
      title: 'System',
      items: [
        { id: 'settings', label: 'Settings', icon: Settings },
      ],
    },
  ];

  return (
    <nav className="p-4 space-y-6">
      {menuSections.map((section) => (
        <div key={section.title}>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2 px-3">
            {section.title}
          </h3>
          <div className="space-y-1">
            {section.items.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-indigo-50 text-indigo-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
