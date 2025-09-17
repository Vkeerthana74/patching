import React from 'react';
import { 
  ArrowLeft, 
  Server, 
  Calendar, 
  Package, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Download,
  Monitor,
  Cloud,
  HardDrive,
  Shield,
  ExternalLink,
  X
} from 'lucide-react';
import { VM, UnifiedPatch } from '../../types/patch';
import { mockUnifiedPatches, mockVMPatchStatus } from '../../data/mockData';

interface VMDetailsProps {
  vm: VM;
  onBack: () => void;
}

export const VMDetails: React.FC<VMDetailsProps> = ({ vm, onBack }) => {
  const vmPatchStatuses = mockVMPatchStatus.filter(status => status.vmId === vm.id);
  const pendingPatches = vmPatchStatuses.filter(status => status.status === 'pending');
  const installedPatches = vmPatchStatuses.filter(status => status.status === 'installed');
  const failedPatches = vmPatchStatuses.filter(status => status.status === 'failed');

  const getPatchDetails = (patchId: string): UnifiedPatch | undefined => {
    return mockUnifiedPatches.find(patch => patch.id === patchId);
  };

  const getApplicablePatches = (): UnifiedPatch[] => {
    return mockUnifiedPatches.filter(patch => {
      if (vm.os === 'windows' && patch.source === 'wsus') {
        return patch.affectedProducts?.some(product => 
          product.toLowerCase().includes('server') || 
          product.toLowerCase().includes('windows')
        ) ?? true;
      }
      if (vm.os === 'redhat' && patch.source === 'satellite') {
        return true;
      }
      return false;
    });
  };

  const applicablePatches = getApplicablePatches();
  const compliancePercentage = applicablePatches.length > 0 
    ? Math.round((installedPatches.length / applicablePatches.length) * 100)
    : 100;

  const EnvironmentIcon = vm.environment === 'azure' ? Cloud : HardDrive;
  const OSIcon = vm.os === 'windows' ? Monitor : Server;

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'Important':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'Moderate':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'Low':
        return 'bg-green-100 text-green-800 border-green-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center space-x-4">
        <button
          onClick={onBack}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{vm.name}</h1>
          <p className="text-gray-500">Virtual Machine Patch Analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">System Information</h3>
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <OSIcon className="h-5 w-5 text-gray-400" />
              <div>
                <div className="text-sm font-medium text-gray-900">Operating System</div>
                <div className="text-sm text-gray-500 capitalize">{vm.os}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <EnvironmentIcon className="h-5 w-5 text-gray-400" />
              <div>
                <div className="text-sm font-medium text-gray-900">Environment</div>
                <div className="text-sm text-gray-500 capitalize">{vm.environment}</div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Package className="h-5 w-5 text-gray-400" />
              <div>
                <div className="text-sm font-medium text-gray-900">Patch Source</div>
                <div className="text-sm text-gray-500 uppercase">{vm.patchSource}</div>
              </div>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <div className="text-sm text-gray-600">IP Address: {vm.ipAddress}</div>
              <div className="text-sm text-gray-600">Uptime: {vm.uptime} days</div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Patch Compliance Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{applicablePatches.length}</div>
              <div className="text-sm text-gray-600">Applicable</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{installedPatches.length}</div>
              <div className="text-sm text-gray-600">Installed</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">{pendingPatches.length}</div>
              <div className="text-sm text-gray-600">Pending</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">{failedPatches.length}</div>
              <div className="text-sm text-gray-600">Failed</div>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-500">Last scan: {new Date(vm.lastPatchDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className={`w-3 h-3 rounded-full ${
                compliancePercentage >= 95 ? 'bg-green-500' :
                compliancePercentage >= 75 ? 'bg-yellow-500' : 'bg-red-500'
              }`}></div>
              <span className={`text-sm font-medium ${
                compliancePercentage >= 95 ? 'text-green-700' :
                compliancePercentage >= 75 ? 'text-yellow-700' : 'text-red-700'
              }`}>
                {compliancePercentage}% Compliant
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Patch Status Details</h3>
            <div className="flex items-center space-x-2 text-sm text-gray-500">
              <span>Source: {vm.patchSource.toUpperCase()}</span>
            </div>
          </div>
        </div>
        
        <div className="divide-y divide-gray-200">
          {vmPatchStatuses.map((status) => {
            const patch = getPatchDetails(status.patchId);
            if (!patch) return null;

            const getStatusBadge = () => {
              switch (status.status) {
                case 'installed':
                  return (
                    <div className="flex items-center space-x-2">
                      <CheckCircle className="h-4 w-4 text-green-500" />
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full">
                        Installed
                      </span>
                    </div>
                  );
                case 'pending':
                  return (
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-yellow-500" />
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-medium rounded-full">
                        Pending
                      </span>
                    </div>
                  );
                case 'failed':
                  return (
                    <div className="flex items-center space-x-2">
                      <X className="h-4 w-4 text-red-500" />
                      <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded-full">
                        Failed
                      </span>
                    </div>
                  );
                default:
                  return (
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-medium rounded-full">
                      N/A
                    </span>
                  );
              }
            };

            return (
              <div key={status.patchId} className="p-6 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h4 className="text-base font-semibold text-gray-900">{patch.title}</h4>
                      <span className={`px-2 py-1 text-xs font-medium rounded border ${getSeverityColor(patch.severity)}`}>
                        {patch.severity}
                      </span>
                    </div>
                    
                    <p className="text-sm text-gray-600 mb-3">{patch.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-3">
                      <div className="space-y-2">
                        <div className="flex items-center space-x-2 text-sm">
                          <Calendar className="h-4 w-4 text-gray-400" />
                          <span>Released: {new Date(patch.releaseDate).toLocaleDateString()}</span>
                        </div>
                        
                        {patch.kbNumber && (
                          <div className="flex items-center space-x-2 text-sm">
                            <Package className="h-4 w-4 text-blue-500" />
                            <span>KB:</span>
                            <span className="font-mono bg-blue-50 px-2 py-1 rounded text-blue-800">
                              {patch.kbNumber}
                            </span>
                          </div>
                        )}
                        
                        {patch.erratumId && (
                          <div className="flex items-center space-x-2 text-sm">
                            <Server className="h-4 w-4 text-red-500" />
                            <span>Erratum:</span>
                            <span className="font-mono bg-red-50 px-2 py-1 rounded text-red-800">
                              {patch.erratumId}
                            </span>
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        {patch.cveIds && patch.cveIds.length > 0 && (
                          <div className="text-sm">
                            <div className="flex items-center space-x-2 mb-1">
                              <Shield className="h-4 w-4 text-red-500" />
                              <span className="font-medium text-red-700">CVEs:</span>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {patch.cveIds.map((cve) => (
                                <a
                                  key={cve}
                                  href={`https://cve.mitre.org/cgi-bin/cvename.cgi?name=${cve}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="bg-red-50 text-red-700 px-2 py-1 rounded text-xs font-mono hover:bg-red-100 transition-colors"
                                >
                                  {cve}
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {patch.packages && patch.packages.length > 0 && (
                          <div className="text-sm">
                            <span className="font-medium text-gray-700">Packages:</span>
                            <div className="mt-1 space-y-1">
                              {patch.packages.slice(0, 3).map((pkg, index) => (
                                <div key={index} className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                                  {pkg.name}-{pkg.version}.{pkg.arch}
                                </div>
                              ))}
                              {patch.packages.length > 3 && (
                                <span className="text-xs text-gray-500">
                                  +{patch.packages.length - 3} more packages
                                </span>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {status.status === 'failed' && status.errorMessage && (
                      <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <div className="flex items-center space-x-2 mb-1">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          <span className="text-sm font-medium text-red-700">Installation Error:</span>
                        </div>
                        <p className="text-sm text-red-600">{status.errorMessage}</p>
                      </div>
                    )}
                    
                    {status.status === 'installed' && status.installDate && (
                      <div className="mt-2 flex items-center space-x-2 text-sm text-green-600">
                        <CheckCircle className="h-4 w-4" />
                        <span>Installed on {new Date(status.installDate).toLocaleDateString()}</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="ml-4 flex flex-col items-end space-y-2">
                    {getStatusBadge()}
                    {status.status === 'pending' && (
                      <button className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center space-x-1 px-3 py-1 border border-blue-300 rounded-lg hover:bg-blue-50 transition-colors">
                        <Download className="h-3 w-3" />
                        <span>Install Now</span>
                      </button>
                    )}
                    {status.status === 'failed' && (
                      <button className="text-red-600 hover:text-red-700 text-sm font-medium flex items-center space-x-1 px-3 py-1 border border-red-300 rounded-lg hover:bg-red-50 transition-colors">
                        <Package className="h-3 w-3" />
                        <span>Retry Install</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        
        {vmPatchStatuses.length === 0 && (
          <div className="p-12 text-center">
            <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No patch data available</h3>
            <p className="text-gray-500">This VM has no recorded patch installation history</p>
          </div>
        )}
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Available Patches for {vm.os.toUpperCase()}</h3>
        <div className="text-sm text-gray-600 mb-4">
          Showing patches from {vm.patchSource.toUpperCase()} applicable to this system
        </div>
        
        <div className="space-y-3">
          {applicablePatches.slice(0, 5).map((patch) => {
            const isInstalled = vm.installedPatches.includes(patch.id);
            const patchStatus = vmPatchStatuses.find(s => s.patchId === patch.id);
            
            return (
              <div key={patch.id} className={`p-4 rounded-lg border ${
                isInstalled ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-200'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-1">
                      <h5 className="text-sm font-medium text-gray-900">{patch.title}</h5>
                      <span className={`px-2 py-1 text-xs font-medium rounded ${getSeverityColor(patch.severity)}`}>
                        {patch.severity}
                      </span>
                    </div>
                    <div className="flex items-center space-x-4 text-xs text-gray-500">
                      <span>Released: {new Date(patch.releaseDate).toLocaleDateString()}</span>
                      {patch.kbNumber && <span>KB: {patch.kbNumber}</span>}
                      {patch.erratumId && <span>Erratum: {patch.erratumId}</span>}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isInstalled ? (
                      <span className="flex items-center space-x-1 text-green-600 text-sm">
                        <CheckCircle className="h-4 w-4" />
                        <span>Installed</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 text-yellow-600 text-sm">
                        <Clock className="h-4 w-4" />
                        <span>Available</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
          
          {applicablePatches.length > 5 && (
            <div className="text-center py-2">
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                View all {applicablePatches.length} applicable patches
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};