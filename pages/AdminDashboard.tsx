import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { LogOutIcon, LayoutDashboardIcon, DatabaseIcon, BrainCircuitIcon, PanelLeftClose, PanelLeftOpen } from '../components/Icons';
import AdminHomePage from './admin/AdminHomePage';
import DataSourcesPage from './admin/DataSourcesPage';
import ModelRefinementPage from './admin/ModelRefinementPage';

type AdminPage = 'dashboard' | 'sources' | 'refinement';

export default function AdminDashboard() {
  const { user, logout } = useAuth();
  const [activePage, setActivePage] = useState<AdminPage>('dashboard');
  const [isCollapsed, setIsCollapsed] = useState(false);

  const renderContent = () => {
    switch (activePage) {
      case 'dashboard':
        return <AdminHomePage />;
      case 'sources':
        return <DataSourcesPage />;
      case 'refinement':
        return <ModelRefinementPage />;
      default:
        return <AdminHomePage />;
    }
  };

  const NavItem: React.FC<{ page: AdminPage; label: string; icon: React.ReactNode }> = ({ page, label, icon }) => (
    <li>
      <button
        onClick={() => setActivePage(page)}
        className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isCollapsed ? 'justify-center' : ''} ${
          activePage === page
            ? 'bg-blue-600 text-white shadow'
            : 'text-slate-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-700'
        }`}
        title={isCollapsed ? label : ''}
      >
        {icon}
        <span className={`font-semibold ${isCollapsed ? 'hidden' : 'block'}`}>{label}</span>
      </button>
    </li>
  );

  return (
    <div className="min-h-screen flex bg-stone-100 dark:bg-slate-900 font-sans">
      {/* Sidebar */}
      <aside className={`flex-shrink-0 bg-white dark:bg-slate-800 border-r border-stone-200 dark:border-slate-700 flex flex-col transition-all duration-300 ease-in-out ${isCollapsed ? 'w-20' : 'w-64'}`}>
        <div className={`p-4 border-b border-stone-200 dark:border-slate-700 ${isCollapsed ? 'text-center' : ''}`}>
           <div className={isCollapsed ? 'hidden' : 'block'}>
                <h1 className="text-xl font-bold text-slate-800 dark:text-slate-200">
                    Manager Portal
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 truncate">{user?.email}</p>
            </div>
             <div className={isCollapsed ? 'block' : 'hidden'}>
                <LayoutDashboardIcon className="w-6 h-6 mx-auto text-blue-600" />
            </div>
        </div>
        <nav className="flex-1 p-2 mt-2">
          <ul className="space-y-2">
            <NavItem page="dashboard" label="Dashboard" icon={<LayoutDashboardIcon className="w-5 h-5 flex-shrink-0" />} />
            <NavItem page="sources" label="Data Sources" icon={<DatabaseIcon className="w-5 h-5 flex-shrink-0" />} />
            <NavItem page="refinement" label="Model Refinement" icon={<BrainCircuitIcon className="w-5 h-5 flex-shrink-0" />} />
          </ul>
        </nav>
        <div className="p-2 border-t border-stone-200 dark:border-slate-700">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            {isCollapsed ? <PanelLeftOpen className="w-5 h-5 mx-auto" /> : <PanelLeftClose className="w-5 h-5" />}
            <span className={isCollapsed ? 'hidden' : 'block'}>Collapse</span>
          </button>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-stone-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
          >
            {isCollapsed ? <LogOutIcon className="w-5 h-5 mx-auto"/> : <LogOutIcon className="w-5 h-5" />}
            <span className={isCollapsed ? 'hidden' : 'block'}>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="p-4 sm:p-6 lg:p-8">
            {renderContent()}
        </div>
      </main>
    </div>
  );
}