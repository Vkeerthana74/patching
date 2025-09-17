import React, { useState } from 'react';
import { 
  Package, 
  Filter, 
  Download, 
  AlertTriangle, 
  CheckCircle,
  Calendar,
  Shield,
  ExternalLink,
  Server,
  Monitor
} from 'lucide-react';
import { mockUnifiedPatches } from '../../data/mockData';
import { UnifiedPatch } from '../../types/patch';

export const PatchCatalog: React.FC = () => {
  const [sourceFilter, setSourceFilter] = useState<'all' | 'wsus' | 'satellite'>('all');
  const [severityFilter, setSeverityFilter] = useState<'all' | 'Critical' | 'Important' | 'Moderate' | 'Low'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'security' | 'update' | 'bugfix' | 'feature'>('all');

  const filteredPatches = mockUnifiedPatches.filter(patch => {
    const matchesSource = sourceFilter === 'all' || patch.source === sourceFilter;
    const matchesSeverity = severityFilter === 'all' || patch.severity === severityFilter;
    const matchesCategory = categoryFilter === 'all' || patch.category === categoryFilter;
    
    return matchesSource && matchesSeverity && matchesCategory;
  });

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

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'security':
        return <Shield className="h-4 w-4" />;
      case 'update':
        return <Package className="h-4 w-4" />;
      case 'bugfix':
        return <CheckCircle className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const wsusCount = filteredPatches.filter(p => p.source === 'wsus').length;
  const satelliteCount = filteredPatches.filter(p => p.source === 'satellite').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Unified Patch Catalog</h1>
          <p className="text-gray-500 mt-1">Compare patches from WSUS and Red Hat Satellite</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 px-3 py-2 bg-blue-50 rounded-lg">
            <Monitor className="h-4 w-4 text-blue-600" />
            <span className="text-sm font-medium text-blue-900">WSUS: {wsusCount}</span>
          </div>
          <div className="flex items-center space-x-2 px-3 py-2 bg-red-50 rounded-lg">
            <Server className="h-4 w-4 text-red-600" />
            <span className="text-sm font-medium text-red-900">Satellite: {satelliteCount}</span>
          </div>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg border border-gray-200">
        <div className="flex flex-wrap items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-400" />
            <span className="text-sm font-medium text-gray-700">Filters:</span>
          </div>
          
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value as any)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Sources</option>
            <option value="wsus">WSUS Only</option>
            <option value="satellite">Satellite Only</option>
          </select>
          
          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value as any)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="Important">Important</option>
            <option value="Moderate">Moderate</option>
            <option value="Low">Low</option>
          </select>
          
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as any)}
            className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="all">All Categories</option>
            <option value="security">Security</option>
            <option value="update">Updates</option>
            <option value="bugfix">Bug Fixes</option>
            <option value="feature">Features</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredPatches.map((patch) => (
          <div key={patch.id} className="bg-white p-6 rounded-xl border border-gray-200 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-1.5 bg-gray-100 rounded">
                    {getCategoryIcon(patch.category)}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900">{patch.title}</h3>
                  <span className={`px-3 py-1 text-xs font-medium rounded-full border ${getSeverityColor(patch.severity)}`}>
                    {patch.severity.toUpperCase()}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded uppercase ${
                    patch.source === 'wsus' ? 'bg-blue-100 text-blue-800' : 'bg-red-100 text-red-800'
                  }`}>
                    {patch.source}
                  </span>
                </div>
                
                <p className="text-gray-600 mb-4">{patch.description}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <Calendar className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600">Released:</span>
                      <span className="font-medium">{new Date(patch.releaseDate).toLocaleDateString()}</span>
                    </div>
                    
                    {patch.kbNumber && (
                      <div className="flex items-center space-x-2 text-sm">
                        <Package className="h-4 w-4 text-blue-500" />
                        <span className="text-gray-600">KB:</span>
                        <span className="font-mono bg-blue-50 px-2 py-1 rounded text-blue-800">
                          {patch.kbNumber}
                        </span>
                      </div>
                    )}
                    
                    {patch.erratumId && (
                      <div className="flex items-center space-x-2 text-sm">
                        <Server className="h-4 w-4 text-red-500" />
                        <span className="text-gray-600">Erratum:</span>
                        <span className="font-mono bg-red-50 px-2 py-1 rounded text-red-800">
                          {patch.erratumId}
                        </span>
                      </div>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    {patch.affectedProducts && patch.affectedProducts.length > 0 && (
                      <div className="text-sm">
                        <span className="text-gray-600">Affected Products:</span>
                        <div className="mt-1 flex flex-wrap gap-1">
                          {patch.affectedProducts.slice(0, 3).map((product, index) => (
                            <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                              {product}
                            </span>
                          ))}
                          {patch.affectedProducts.length > 3 && (
                            <span className="text-xs text-gray-500">
                              +{patch.affectedProducts.length - 3} more
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                    
                    {patch.packages && patch.packages.length > 0 && (
                      <div className="text-sm">
                        <span className="text-gray-600">Packages:</span>
                        <div className="mt-1 space-y-1">
                          {patch.packages.slice(0, 2).map((pkg, index) => (
                            <div key={index} className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">
                              {pkg.name}-{pkg.version}.{pkg.arch}
                            </div>
                          ))}
                          {patch.packages.length > 2 && (
                            <span className="text-xs text-gray-500">
                              +{patch.packages.length - 2} more packages
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                    
                    {patch.classification && (
                      <div className="text-sm">
                        <span className="text-gray-600">Classification:</span>
                        <div className="mt-1">
                          <span className="bg-blue-50 text-blue-700 px-2 py-1 rounded text-xs">
                            {patch.classification}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                {patch.cveIds && patch.cveIds.length > 0 && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-red-500" />
                      <span className="text-sm font-medium text-red-700">Security Vulnerabilities:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {patch.cveIds.map((cve) => (
                        <a
                          key={cve}
                          href={`https://cve.mitre.org/cgi-bin/cvename.cgi?name=${cve}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs font-mono hover:bg-red-200 transition-colors flex items-center space-x-1"
                        >
                          <span>{cve}</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}
                
                {patch.moreInfoUrls && patch.moreInfoUrls.length > 0 && (
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-600">More Info:</span>
                    {patch.moreInfoUrls.map((url, index) => (
                      <a
                        key={index}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-700 flex items-center space-x-1"
                      >
                        <span>Documentation</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
              
              <div className="ml-6 flex flex-col space-y-2">
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  View Details
                </button>
                <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                  Deploy to VMs
                </button>
                {patch.severity === 'Critical' && (
                  <button className="px-4 py-2 bg-red-600 text-white text-sm font-medium rounded-lg hover:bg-red-700 transition-colors">
                    Emergency Deploy
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPatches.length === 0 && (
        <div className="text-center py-12">
          <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No patches found</h3>
          <p className="text-gray-500">No patches match the selected filter criteria</p>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Catalog Statistics</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <div className="text-2xl font-bold text-blue-600">{mockUnifiedPatches.filter(p => p.source === 'wsus').length}</div>
            <div className="text-sm text-gray-600">WSUS Patches</div>
          </div>
          <div className="text-center p-4 bg-red-50 rounded-lg">
            <div className="text-2xl font-bold text-red-600">{mockUnifiedPatches.filter(p => p.source === 'satellite').length}</div>
            <div className="text-sm text-gray-600">Satellite Patches</div>
          </div>
          <div className="text-center p-4 bg-orange-50 rounded-lg">
            <div className="text-2xl font-bold text-orange-600">{mockUnifiedPatches.filter(p => p.severity === 'Critical').length}</div>
            <div className="text-sm text-gray-600">Critical Patches</div>
          </div>
          <div className="text-center p-4 bg-purple-50 rounded-lg">
            <div className="text-2xl font-bold text-purple-600">{mockUnifiedPatches.filter(p => p.category === 'security').length}</div>
            <div className="text-sm text-gray-600">Security Patches</div>
          </div>
        </div>
      </div>
    </div>
  );
};