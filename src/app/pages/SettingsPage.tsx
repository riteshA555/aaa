import {
  User,
  Building2,
  Bell,
  Lock,
  Palette,
  Database,
  HelpCircle,
  LogOut,
  ChevronRight,
} from 'lucide-react';

export function SettingsPage() {
  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          icon: User,
          label: 'Profile Settings',
          description: 'Update your personal information',
        },
        {
          icon: Building2,
          label: 'Business Information',
          description: 'Company details and GST information',
        },
        {
          icon: Lock,
          label: 'Security & Privacy',
          description: 'Password and authentication settings',
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: Bell,
          label: 'Notifications',
          description: 'Manage notification preferences',
        },
        {
          icon: Palette,
          label: 'Appearance',
          description: 'Customize theme and display',
        },
      ],
    },
    {
      title: 'Data',
      items: [
        {
          icon: Database,
          label: 'Backup & Restore',
          description: 'Manage your data backups',
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: HelpCircle,
          label: 'Help & Support',
          description: 'Get help and contact support',
        },
      ],
    },
  ];

  return (
    <div className="p-4 space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
        <p className="text-sm text-gray-600 mt-1">
          Manage your app preferences and account
        </p>
      </div>

      {/* Business Info Card */}
      <div className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-lg border border-indigo-200 p-4">
        <div className="flex items-start gap-3">
          <div className="w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center flex-shrink-0">
            <Building2 className="w-6 h-6 text-indigo-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 mb-1">
              Shree Jewellers
            </h3>
            <p className="text-sm text-gray-600 mb-2">
              GST: 07AABCU9603R1Z5
            </p>
            <p className="text-sm text-gray-700">
              Karol Bagh, New Delhi - 110005
            </p>
          </div>
          <button className="text-indigo-600 hover:text-indigo-700">
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Settings Sections */}
      {settingsSections.map((section) => (
        <div key={section.title}>
          <h3 className="text-sm font-semibold text-gray-600 uppercase tracking-wider mb-3">
            {section.title}
          </h3>
          <div className="bg-white rounded-lg border border-gray-200 divide-y divide-gray-200">
            {section.items.map((item, index) => {
              const Icon = item.icon;
              return (
                <button
                  key={index}
                  className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-gray-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-medium text-gray-900">{item.label}</p>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              );
            })}
          </div>
        </div>
      ))}

      {/* Logout Button */}
      <button className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-red-50 text-red-600 font-medium rounded-lg border border-red-200 hover:bg-red-100 transition-colors">
        <LogOut className="w-5 h-5" />
        Log Out
      </button>

      {/* App Info */}
      <div className="text-center text-sm text-gray-500 pt-4">
        <p>ERP Core v1.0.0</p>
        <p className="mt-1">© 2026 Shree Jewellers. All rights reserved.</p>
      </div>
    </div>
  );
}
