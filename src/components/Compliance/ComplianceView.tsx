import React, { useState } from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  HelpCircle, 
  TrendingUp,
  Calendar,
  Server,
  Package
} from 'lucide-react';
import { updatedMockVMs, mockUnifiedPatches, generateComplianceReports } from '../../data/mockData';
import type { PatchSeverity, PatchSource, PatchCategory } from '../../types/patch';

export const ComplianceView: React.FC = () => {
  const [sourceFilter, setSourceFilter] = useState<PatchSource | 'all'>('all');
  const [severityFilter, setSeverityFilter] = useState<PatchSeverity | 'all'>('all');
  const [categoryFilter, setCategoryFilter] = useState<PatchCategory | 'all'>('all');

  const vms = updatedMockVMs;
  const complianceReports = generateComplianceReports();
  
  const compliantVMs = vms.filter(vm => vm.status === 'compliant');
  const nonCompliantVMs = vms.filter(vm => vm.status === 'non-compliant');
  const unknownVMs = vms.filter(vm => vm.status === 'unknown');
  
  const complianceRate = Math.round((compliantVMs.length / vms.length) * 100);

  const filteredPatches = mockUnifiedPatches.filter(patch => {
    if (sourceFilter !== 'all' && patch.source !== sourceFilter) return false;
    if (severityFilter !== 'all' && patch.severity !== severityFilter) return false;
    if (categoryFilter !== 'all' && patch.category !== categoryFilter) return false;
    return true;
  });

  const getSeverityColor = (severity: PatchSeverity) => {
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

  const getCategoryIcon = (category: PatchCategory) => {
    switch (category) {
      case 'security':
        return <AlertTriangle className="h-5 w-5 text-red-600" />;
      case 'update':
        return <Package className="h-5 w-5 text-blue-600" />;
      case 'bugfix':
        return <CheckCircle className="h-5 w-5 text-green-600" />;
      case 'feature':
        return <TrendingUp className="h-5 w-5 text-purple-600" />;
      default:
        return <Package className="h-5 w-5 text-gray-600" />;
    }
  };

  const getComplianceLevel = (rate: number) => {
    if (rate >= 90) return { level: 'Excellent', color: 'text-green-600', bg: 'bg-green-100' };
    if (rate >= 75) return { level: 'Good', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (rate >= 50) return { level: 'Fair', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { level: 'Poor', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const compliance = getComplianceLevel(complianceRate);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compliance Dashboard</h1>
          <p className="text-gray-500 mt-1">Monitor patch compliance across your infrastructure</p>
        </div>
        <div className={`px-4 py-2 rounded-lg ${compliance.bg}`}>
          <div className="flex items-center space-x-2">
            <TrendingUp className={`h-5 w-5 ${compliance.color}`} />
            <span className={`font-semibold ${compliance.color}`}>
              {complianceRate}% - {compliance.level}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Compliant Systems</h3>
              <p className="text-sm text-gray-500">Up to date with patches</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-green-600 mb-2">{compliantVMs.length}</div>
          <div className="space-y-2">
            {compliantVMs.map(vm => (
              <div key={vm.id} className="flex items-center justify-between py-1">
                <span className="text-sm text-gray-700">{vm.name}</span>
                <span className="text-xs text-gray-500">{vm.environment}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-red-100 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-red-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Non-Compliant</h3>
              <p className="text-sm text-gray-500">Require immediate attention</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-red-600 mb-2">{nonCompliantVMs.length}</div>
          <div className="space-y-2">
            {nonCompliantVMs.map(vm => (
              <div key={vm.id} className="flex items-center justify-between py-1">
                <span className="text-sm text-gray-700">{vm.name}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full">
                    {vm.criticalPatches} critical
                  </span>
                  <span className="text-xs text-gray-500">{vm.environment}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-gray-100 rounded-lg">
              <HelpCircle className="h-6 w-6 text-gray-600" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Unknown Status</h3>
              <p className="text-sm text-gray-500">Need investigation</p>
            </div>
          </div>
          <div className="text-3xl font-bold text-gray-600 mb-2">{unknownVMs.length}</div>
          <div className="space-y-2">
            {unknownVMs.map(vm => (
              <div key={vm.id} className="flex items-center justify-between py-1">
                <span className="text-sm text-gray-700">{vm.name}</span>
                <span className="text-xs text-gray-500">{vm.environment}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-900">Compliance Timeline</h3>
            <div className="flex items-center space-x-4">
              <select
                value={sourceFilter}
                onChange={(e) => setSourceFilter(e.target.value as any)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-1.5"
              >
                <option value="all">All Sources</option>
                <option value="wsus">WSUS Only</option>
                <option value="satellite">Satellite Only</option>
              </select>
              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value as any)}
                className="text-sm border border-gray-300 rounded-lg px-3 py-1.5"
              >
                <option value="all">All Severities</option>
                <option value="Critical">Critical</option>
                <option value="Important">Important</option>
                <option value="Moderate">Moderate</option>
                <option value="Low">Low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="p-6">
          <div className="space-y-4">
            {filteredPatches.map((patch) => (
              <div key={patch.id} className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="p-2 bg-gray-100 rounded-lg">
                  {getCategoryIcon(patch.category)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-1">
                    <h4 className="font-semibold text-gray-900">{patch.title}</h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded border ${getSeverityColor(patch.severity)}`}>
                      {patch.severity}
                    </span>
                    <span className={`px-2 py-1 text-xs font-medium rounded uppercase ${
                      patch.source === 'wsus' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                    }`}>
                      {patch.source}
                    </span>
                    {patch.kbNumber && (
                      <span className="px-2 py-1 text-xs font-medium rounded bg-gray-100 text-gray-800">
                        {patch.kbNumber}
                      </span>
                    )}
                    {patch.erratumId && (
                      <span className="px-2 py-1 text-xs font-medium rounded bg-gray-100 text-gray-800">
                        {patch.erratumId}
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-2">{patch.description}</p>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Released: {new Date(patch.releaseDate).toLocaleDateString()}</span>
                    {patch.cveIds.length > 0 && (
                      <span className="text-red-600 font-medium">
                        {patch.cveIds.length} CVE{patch.cveIds.length > 1 ? 's' : ''}
                      </span>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">
                    Applied to {vms.filter(vm => vm.installedPatches.includes(patch.id)).length} VMs
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};