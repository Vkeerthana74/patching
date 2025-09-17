import React, { useState } from 'react';
import { Header } from './components/Layout/Header';
import { Sidebar } from './components/Layout/Sidebar';
import { Dashboard } from './components/Dashboard/Dashboard';
import { VMList } from './components/VMs/VMList';
import { PatchCatalog } from './components/Patches/PatchCatalog';
import { ComplianceView } from './components/Compliance/ComplianceView';
import { AlertsView } from './components/Alerts/AlertsView';
import { SearchResults } from './components/Search/SearchResults';
import { updatedMockVMs } from './data/mockData';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVM, setSelectedVM] = useState(null);

  const renderActiveView = () => {
    if (searchQuery && activeView !== 'dashboard') {
      return <SearchResults searchQuery={searchQuery} onVMSelect={setSelectedVM} />;
    }

    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'vms':
        return <VMList searchQuery={searchQuery} />;
      case 'patches':
        return <PatchCatalog />;
      case 'compliance':
        return <ComplianceView />;
      case 'alerts':
        return <AlertsView />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      
      <div className="flex h-[calc(100vh-4rem)]">
        <Sidebar activeView={activeView} onViewChange={setActiveView} />
        
        <main className="flex-1 overflow-auto">
          <div className="max-w-7xl mx-auto p-6">
            {renderActiveView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;