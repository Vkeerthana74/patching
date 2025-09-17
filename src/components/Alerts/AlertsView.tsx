import React from 'react';
import { 
  AlertTriangle, 
  AlertCircle, 
  Info, 
  Clock,
  CheckCircle,
  X
} from 'lucide-react';

interface Alert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  title: string;
  message: string;
  timestamp: string;
  vm?: string;
  isRead: boolean;
}

const mockAlerts: Alert[] = [
  {
    id: 'alert-001',
    type: 'critical',
    title: 'Critical Security Patch Available',
    message: 'CVE-2025-0001 affects 3 Windows servers. Immediate installation recommended.',
    timestamp: '2025-01-13T10:30:00Z',
    vm: 'DB-SERVER-PROD',
    isRead: false
  },
  {
    id: 'alert-002',
    type: 'warning',
    title: 'Patch Installation Failed',
    message: 'AZURE-WEB-02 failed to install KB5034441 due to dependency conflict.',
    timestamp: '2025-01-13T09:15:00Z',
    vm: 'AZURE-WEB-02',
    isRead: false
  },
  {
    id: 'alert-003',
    type: 'info',
    title: 'Scheduled Maintenance Window',
    message: 'Monthly patching window scheduled for January 15, 2025 at 2:00 AM.',
    timestamp: '2025-01-13T08:00:00Z',
    isRead: true
  },
  {
    id: 'alert-004',
    type: 'warning',
    title: 'Compliance Threshold Exceeded',
    message: 'Non-compliance rate has exceeded 25% threshold in Azure environment.',
    timestamp: '2025-01-12T16:45:00Z',
    isRead: true
  }
];

export const AlertsView: React.FC = () => {
  const unreadAlerts = mockAlerts.filter(alert => !alert.isRead);
  const criticalAlerts = mockAlerts.filter(alert => alert.type === 'critical');

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'critical':
        return <AlertTriangle className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Info className="h-5 w-5 text-blue-500" />;
    }
  };

  const getAlertColor = (type: string, isRead: boolean) => {
    const opacity = isRead ? '50' : '100';
    switch (type) {
      case 'critical':
        return `bg-red-${opacity} border-red-200`;
      case 'warning':
        return `bg-yellow-${opacity} border-yellow-200`;
      default:
        return `bg-blue-${opacity} border-blue-200`;
    }
  };

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">System Alerts</h1>
          <p className="text-gray-500 mt-1">Monitor critical events and notifications</p>
        </div>
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2 text-sm">
            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
            <span className="text-gray-600">{unreadAlerts.length} unread</span>
          </div>
          <button className="px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-200 transition-colors">
            Mark All Read
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-red-50 p-6 rounded-xl border border-red-200">
          <div className="flex items-center space-x-3 mb-2">
            <AlertTriangle className="h-6 w-6 text-red-600" />
            <h3 className="text-lg font-semibold text-red-900">Critical Alerts</h3>
          </div>
          <div className="text-3xl font-bold text-red-600">{criticalAlerts.length}</div>
          <p className="text-sm text-red-700">Require immediate action</p>
        </div>

        <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-200">
          <div className="flex items-center space-x-3 mb-2">
            <AlertCircle className="h-6 w-6 text-yellow-600" />
            <h3 className="text-lg font-semibold text-yellow-900">Warning Alerts</h3>
          </div>
          <div className="text-3xl font-bold text-yellow-600">
            {mockAlerts.filter(a => a.type === 'warning').length}
          </div>
          <p className="text-sm text-yellow-700">Need attention soon</p>
        </div>

        <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
          <div className="flex items-center space-x-3 mb-2">
            <Info className="h-6 w-6 text-blue-600" />
            <h3 className="text-lg font-semibold text-blue-900">Info Alerts</h3>
          </div>
          <div className="text-3xl font-bold text-blue-600">
            {mockAlerts.filter(a => a.type === 'info').length}
          </div>
          <p className="text-sm text-blue-700">Informational only</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">All Alerts</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {mockAlerts.map((alert) => (
            <div key={alert.id} className={`p-6 ${alert.isRead ? 'opacity-75' : ''} hover:bg-gray-50 transition-colors`}>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {getAlertIcon(alert.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h4 className="text-base font-semibold text-gray-900">{alert.title}</h4>
                    {!alert.isRead && (
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    )}
                  </div>
                  <p className="text-gray-600 mb-3">{alert.message}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{formatTimestamp(alert.timestamp)}</span>
                    </div>
                    {alert.vm && (
                      <div className="flex items-center space-x-1">
                        <Server className="h-3 w-3" />
                        <span>{alert.vm}</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  {!alert.isRead && (
                    <button className="p-1 hover:bg-gray-200 rounded">
                      <CheckCircle className="h-4 w-4 text-gray-400" />
                    </button>
                  )}
                  <button className="p-1 hover:bg-gray-200 rounded">
                    <X className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};