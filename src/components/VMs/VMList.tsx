import React, { useState } from 'react';
import { VMCard } from './VMCard';
import { VMDetails } from './VMDetails';
import { Filter, SortAsc } from 'lucide-react';
import { VM } from '../../types/patch';
import { updatedMockVMs } from '../../data/mockData';

interface VMListProps {
  searchQuery: string;
}

export const VMList: React.FC<VMListProps> = ({ searchQuery }) => {
  const vms = updatedMockVMs;
  const [selectedVM, setSelectedVM] = useState<VM | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'status' | 'patches'>('name');
  const [filterBy, setFilterBy] = useState<'all' | 'compliant' | 'non-compliant' | 'unknown'>('all');
  const [environmentFilter, setEnvironmentFilter] = useState<'all' | 'on-prem' | 'azure'>('all');

  const filteredVMs = vms.filter(vm => {
    const matchesSearch = vm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vm.ipAddress.includes(searchQuery);
    const matchesStatus = filterBy === 'all' || vm.status === filterBy;
    const matchesEnvironment = environmentFilter === 'all' || vm.environment === environmentFilter;
    
    return matchesSearch && matchesStatus && matchesEnvironment;
  });

  const sortedVMs = [...filteredVMs].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'status':
        return a.status.localeCompare(b.status);
      case 'patches':
        return b.pendingPatches - a.pendingPatches;
      default:
        return 0;
    }
  });

  if (selectedVM) {
    return <VMDetails vm={selectedVM} onBack={() => setSelectedVM(null)} />;
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Virtual Machine Management</h1>
          <p className="text-gray-500 mt-1">Monitor and manage patches across your infrastructure</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <select
              value={filterBy}
              onChange={(e) => setFilterBy(e.target.value as any)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="all">All Status</option>
              <option value="compliant">Compliant</option>
              <option value="non-compliant">Non-Compliant</option>
              <option value="unknown">Unknown</option>
            </select>
          </div>
          
          <select
            value={environmentFilter}
            onChange={(e) => setEnvironmentFilter(e.target.value as any)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Environments</option>
            <option value="on-prem">On-Premises</option>
            <option value="azure">Azure</option>
          </select>
          
          <div className="flex items-center space-x-2">
            <SortAsc className="h-4 w-4 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="name">Sort by Name</option>
              <option value="status">Sort by Status</option>
              <option value="patches">Sort by Patches</option>
            </select>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <div className="text-sm text-gray-600">
          Showing {sortedVMs.length} of {vms.length} virtual machines
          {searchQuery && (
            <span className="ml-2 font-medium">
              matching "{searchQuery}"
            </span>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {sortedVMs.map((vm) => (
          <VMCard
            key={vm.id}
            vm={vm}
            onClick={setSelectedVM}
          />
        ))}
      </div>

      {sortedVMs.length === 0 && (
        <div className="text-center py-12">
          <Server className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No virtual machines found</h3>
          <p className="text-gray-500">
            {searchQuery 
              ? `No VMs match your search criteria "${searchQuery}"`
              : 'No VMs match the selected filters'
            }
          </p>
        </div>
      )}
    </div>
  );
};