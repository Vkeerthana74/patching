import React from 'react';
import { 
  Server, 
  Monitor, 
  Cloud, 
  HardDrive, 
  CheckCircle, 
  AlertTriangle, 
  HelpCircle,
  Calendar,
  Package
} from 'lucide-react';
import { VM } from '../../types/patch';

interface VMCardProps {
  vm: VM;
  onClick: (vm: VM) => void;
}

export const VMCard: React.FC<VMCardProps> = ({ vm, onClick }) => {
  const getStatusIcon = () => {
    switch (vm.status) {
      case 'compliant':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'non-compliant':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      default:
        return <HelpCircle className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = () => {
    switch (vm.status) {
      case 'compliant':
        return 'border-l-green-500 bg-green-50';
      case 'non-compliant':
        return 'border-l-red-500 bg-red-50';
      default:
        return 'border-l-gray-500 bg-gray-50';
    }
  };

  const EnvironmentIcon = vm.environment === 'azure' ? Cloud : HardDrive;
  const OSIcon = vm.os === 'windows' ? Monitor : Server;

  return (
    <div 
      className={`bg-white border-l-4 ${getStatusColor()} p-6 rounded-lg shadow-sm hover:shadow-md transition-all cursor-pointer`}
      onClick={() => onClick(vm)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-slate-100 rounded-lg">
            <OSIcon className="h-5 w-5 text-slate-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{vm.name}</h3>
            <div className="flex items-center space-x-2 mt-1">
              <EnvironmentIcon className="h-4 w-4 text-gray-400" />
              <span className="text-sm text-gray-500 capitalize">{vm.environment}</span>
              <span className="text-gray-300">•</span>
              <span className="text-sm text-gray-500">{vm.ipAddress}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {getStatusIcon()}
          <span className={`text-sm font-medium capitalize ${
            vm.status === 'compliant' ? 'text-green-700' :
            vm.status === 'non-compliant' ? 'text-red-700' : 'text-gray-700'
          }`}>
            {vm.status.replace('-', ' ')}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="flex items-center space-x-2">
          <Package className="h-4 w-4 text-blue-500" />
          <div>
            <div className="text-sm font-medium text-gray-900">{vm.pendingPatches}</div>
            <div className="text-xs text-gray-500">Pending</div>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <AlertTriangle className="h-4 w-4 text-red-500" />
          <div>
            <div className="text-sm font-medium text-gray-900">{vm.criticalPatches}</div>
            <div className="text-xs text-gray-500">Critical</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-gray-500">
        <div className="flex items-center space-x-1">
          <Calendar className="h-3 w-3" />
          <span>Last patched: {new Date(vm.lastPatchDate).toLocaleDateString()}</span>
        </div>
        <div className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">
          {vm.patchSource.toUpperCase()}
        </div>
      </div>
    </div>
  );
};