import React from 'react';
import { Server, AlertTriangle, CheckCircle, HelpCircle, Calendar, Package } from 'lucide-react';
import { VM } from '../../types/patch';
import { mockVMPatchStatus, updatedMockVMs } from '../../data/mockData';

interface SearchResultsProps {
  searchQuery: string;
  onVMSelect: (vm: VM) => void;
}

export const SearchResults: React.FC<SearchResultsProps> = ({ searchQuery, onVMSelect }) => {
  const results = updatedMockVMs.filter(vm =>
    vm.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    vm.ipAddress.includes(searchQuery)
  );
  
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'compliant':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'non-compliant':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <HelpCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getVMPatchInfo = (vmId: string) => {
    const patches = mockVMPatchStatus.filter(status => status.vmId === vmId);
    const pending = patches.filter(p => p.status === 'pending').length;
    const failed = patches.filter(p => p.status === 'failed').length;
    return { pending, failed };
  };

  if (!searchQuery) {
    return (
      <div className="text-center py-12">
        <Server className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">Search Virtual Machines</h3>
        <p className="text-gray-500">Enter a VM name or IP address to see detailed patch information</p>
      </div>
    );
  }

  if (results.length === 0) {
    return (
      <div className="text-center py-12">
        <Server className="h-12 w-12 text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">No Results Found</h3>
        <p className="text-gray-500">No virtual machines match "{searchQuery}"</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="text-sm text-gray-600 mb-4">
        Found {results.length} virtual machine{results.length !== 1 ? 's' : ''} matching "{searchQuery}"
      </div>
      
      {results.map((vm) => {
        const patchInfo = getVMPatchInfo(vm.id);
        
        return (
          <div 
            key={vm.id}
            className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-all cursor-pointer"
            onClick={() => onVMSelect(vm)}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-slate-100 rounded-lg">
                  <Server className="h-6 w-6 text-slate-600" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{vm.name}</h3>
                    {getStatusIcon(vm.status)}
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                      vm.status === 'compliant' ? 'bg-green-100 text-green-800' :
                      vm.status === 'non-compliant' ? 'bg-red-100 text-red-800' :
                      'bg-gray-100 text-gray-800'
                    }`}>
                      {vm.status.replace('-', ' ').toUpperCase()}
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <div className="text-sm text-gray-500">Environment:</div>
                      <div className="text-sm font-medium text-gray-900 capitalize">{vm.environment}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-sm text-gray-500">OS:</div>
                      <div className="text-sm font-medium text-gray-900 capitalize">{vm.os}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-sm text-gray-500">IP:</div>
                      <div className="text-sm font-medium text-gray-900">{vm.ipAddress}</div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="text-sm text-gray-500">Source:</div>
                      <div className="text-sm font-medium text-gray-900 uppercase">{vm.patchSource}</div>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center space-x-2 p-3 bg-blue-50 rounded-lg">
                      <Package className="h-4 w-4 text-blue-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{vm.pendingPatches}</div>
                        <div className="text-xs text-gray-500">Pending Patches</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 p-3 bg-red-50 rounded-lg">
                      <AlertTriangle className="h-4 w-4 text-red-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{vm.criticalPatches}</div>
                        <div className="text-xs text-gray-500">Critical Patches</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2 p-3 bg-green-50 rounded-lg">
                      <Calendar className="h-4 w-4 text-green-600" />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{vm.uptime}</div>
                        <div className="text-xs text-gray-500">Days Uptime</div>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>Last patched: {new Date(vm.lastPatchDate).toLocaleDateString()}</span>
                    </div>
                    {patchInfo.failed > 0 && (
                      <div className="text-red-600 font-medium">
                        {patchInfo.failed} failed patch{patchInfo.failed !== 1 ? 'es' : ''}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col space-y-2">
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  View Details
                </button>
                {vm.status === 'non-compliant' && (
                  <button className="px-4 py-2 border border-red-300 text-red-700 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors">
                    Fix Issues
                  </button>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};