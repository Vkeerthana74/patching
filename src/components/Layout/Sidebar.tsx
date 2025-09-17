import React from 'react';
import { 
  BarChart3, 
  Server, 
  Package, 
  AlertTriangle, 
  CheckCircle, 
  Monitor,
  Cloud,
  HardDrive
} from 'lucide-react';

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeView, onViewChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'vms', label: 'VM Management', icon: Server },
    { id: 'patches', label: 'Patch Catalog', icon: Package },
    { id: 'compliance', label: 'Compliance', icon: CheckCircle },
    { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  ];

  const environments = [
    { id: 'on-prem', label: 'On-Premises', icon: HardDrive, count: 12 },
    { id: 'azure', label: 'Azure Cloud', icon: Cloud, count: 8 }
  ];

  return (
    <div className="w-64 bg-slate-800 h-full flex flex-col">
      <nav className="flex-1 px-4 py-6">
        <div className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                  activeView === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-700'
                }`}
              >
                <Icon className="mr-3 h-5 w-5" />
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8">
          <h3 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Environments
          </h3>
          <div className="mt-2 space-y-1">
            {environments.map((env) => {
              const Icon = env.icon;
              return (
                <div
                  key={env.id}
                  className="flex items-center justify-between px-3 py-2 text-sm text-slate-300"
                >
                  <div className="flex items-center">
                    <Icon className="mr-2 h-4 w-4" />
                    <span>{env.label}</span>
                  </div>
                  <span className="bg-slate-700 text-slate-300 px-2 py-1 rounded-full text-xs">
                    {env.count}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8">
          <h3 className="px-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">
            Quick Stats
          </h3>
          <div className="mt-2 space-y-3">
            <div className="px-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">WSUS Status</span>
                <span className="text-green-400">Online</span>
              </div>
            </div>
            <div className="px-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Satellite Status</span>
                <span className="text-green-400">Online</span>
              </div>
            </div>
            <div className="px-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Last Sync</span>
                <span className="text-slate-300">2 min ago</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};