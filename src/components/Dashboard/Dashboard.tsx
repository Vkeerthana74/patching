import React from 'react';
import { StatsCard } from './StatsCard';
import { ComplianceChart } from './ComplianceChart';
import { RecentActivity } from './RecentActivity';
import { 
  Server, 
  Shield, 
  AlertTriangle, 
  Package,
  Clock,
  TrendingUp,
  Monitor,
  Cloud
} from 'lucide-react';
import { updatedMockVMs, mockUnifiedPatches, generateComplianceReports } from '../../data/mockData';

export const Dashboard: React.FC = () => {
  const vms = updatedMockVMs;
  const complianceReports = generateComplianceReports();
  
  const totalVMs = vms.length;
  const compliantVMs = vms.filter(vm => vm.status === 'compliant').length;
  const nonCompliantVMs = vms.filter(vm => vm.status === 'non-compliant').length;
  const unknownVMs = vms.filter(vm => vm.status === 'unknown').length;
  
  const totalPendingPatches = complianceReports.reduce((sum, report) => sum + report.pendingPatches, 0);
  const totalCriticalPatches = complianceReports.reduce((sum, report) => sum + report.criticalPendingPatches, 0);
  
  const overallComplianceRate = complianceReports.length > 0 
    ? Math.round(complianceReports.reduce((sum, report) => sum + report.compliancePercentage, 0) / complianceReports.length)
    : 0;

  const wsusPatches = mockUnifiedPatches.filter(p => p.source === 'wsus').length;
  const satellitePatches = mockUnifiedPatches.filter(p => p.source === 'satellite').length;
  const criticalPatches = mockUnifiedPatches.filter(p => p.severity === 'Critical').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Patch Management Dashboard</h1>
          <p className="text-gray-500 mt-1">Monitor compliance across your hybrid WSUS and Satellite infrastructure</p>
        </div>
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <Clock className="h-4 w-4" />
          <span>Last updated: {new Date().toLocaleTimeString()}</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total VMs"
          value={totalVMs}
          subtitle="Across all environments"
          icon={Server}
          color="blue"
          trend={{ value: 5, isPositive: true }}
        />
        <StatsCard
          title="Compliance Rate"
          value={`${overallComplianceRate}%`}
          subtitle={`${compliantVMs} of ${totalVMs} compliant`}
          icon={Shield}
          color="green"
          trend={{ value: 12, isPositive: true }}
        />
        <StatsCard
          title="Pending Patches"
          value={totalPendingPatches}
          subtitle="Across all systems"
          icon={Package}
          color="yellow"
          trend={{ value: 8, isPositive: false }}
        />
        <StatsCard
          title="Critical Patches"
          value={totalCriticalPatches}
          subtitle="Require immediate attention"
          icon={AlertTriangle}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <ComplianceChart
            compliant={compliantVMs}
            nonCompliant={nonCompliantVMs}
            unknown={unknownVMs}
          />
        </div>
        <div className="lg:col-span-2">
          <RecentActivity />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Environment Distribution</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span className="text-sm font-medium text-gray-700">On-Premises</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">
                  {vms.filter(vm => vm.environment === 'on-prem').length} VMs
                </div>
                <div className="text-xs text-gray-500">
                  WSUS + Satellite
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-4 h-4 bg-cyan-500 rounded"></div>
                <span className="text-sm font-medium text-gray-700">Azure Cloud</span>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">
                  {vms.filter(vm => vm.environment === 'azure').length} VMs
                </div>
                <div className="text-xs text-gray-500">
                  WSUS + Satellite
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Patch Source Statistics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Monitor className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">WSUS</div>
                  <div className="text-xs text-gray-500">Windows Updates</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">{wsusPatches} patches</div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-gray-500">Online</span>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-red-100 rounded-lg flex items-center justify-center">
                  <Server className="h-4 w-4 text-red-600" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">Red Hat Satellite</div>
                  <div className="text-xs text-gray-500">RHEL Updates</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-sm font-semibold text-gray-900">{satellitePatches} patches</div>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-xs text-gray-500">Online</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Critical Security Patches</h3>
        <div className="text-sm text-gray-600 mb-4">
          Patches requiring immediate deployment across your infrastructure
        </div>
        <div className="space-y-3">
          {mockUnifiedPatches
            .filter(patch => patch.severity === 'Critical' && patch.category === 'security')
            .slice(0, 3)
            .map((patch) => (
              <div key={patch.id} className="flex items-center justify-between p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="h-5 w-5 text-red-500" />
                  <div>
                    <h4 className="text-sm font-medium text-gray-900">{patch.title}</h4>
                    <div className="flex items-center space-x-2 text-xs text-gray-500">
                      <span>Source: {patch.source.toUpperCase()}</span>
                      {patch.kbNumber && <span>• {patch.kbNumber}</span>}
                      {patch.erratumId && <span>• {patch.erratumId}</span>}
                      {patch.cveIds.length > 0 && (
                        <span className="text-red-600 font-medium">
                          • {patch.cveIds.length} CVE{patch.cveIds.length > 1 ? 's' : ''}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-red-700 font-medium">
                    {vms.filter(vm => 
                      vm.status === 'non-compliant' && 
                      ((vm.os === 'windows' && patch.source === 'wsus') || 
                       (vm.os === 'redhat' && patch.source === 'satellite'))
                    ).length} VMs affected
                  </span>
                  <button className="px-3 py-1 bg-red-600 text-white text-xs font-medium rounded hover:bg-red-700 transition-colors">
                    Deploy Now
                  </button>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};