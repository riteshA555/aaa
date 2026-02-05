import { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { Orders } from './pages/Orders';
import { Stock } from './pages/Stock';
import { Catalog } from './pages/Catalog';
import { Karigar } from './pages/Karigar';
import { Settlement } from './pages/Settlement';
import { Rates } from './pages/Rates';
import { Accounting } from './pages/Accounting';
import { Expenses } from './pages/Expenses';
import { Ledger } from './pages/Ledger';
import { GSTReports } from './pages/GSTReports';
import { Customers } from './pages/Customers';
import { Vendors } from './pages/Vendors';
import { SettingsPage } from './pages/SettingsPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'orders':
        return <Orders />;
      case 'stock':
        return <Stock />;
      case 'catalog':
        return <Catalog />;
      case 'karigar':
        return <Karigar />;
      case 'settlement':
        return <Settlement />;
      case 'rates':
        return <Rates />;
      case 'accounting':
        return <Accounting />;
      case 'expenses':
        return <Expenses />;
      case 'ledger':
        return <Ledger />;
      case 'gst-reports':
        return <GSTReports />;
      case 'customers':
        return <Customers />;
      case 'vendors':
        return <Vendors />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
