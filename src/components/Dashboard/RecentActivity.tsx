import React from 'react';
import { CheckCircle, AlertCircle, Clock, X } from 'lucide-react';

const recentActivities = [
  {
    id: 1,
    type: 'success',
    message: 'WEB-SERVER-01 successfully installed 3 security patches',
    timestamp: '2 minutes ago',
    vm: 'WEB-SERVER-01'
  },
  {
    id: 2,
    type: 'error',
    message: 'AZURE-WEB-02 failed to install critical patch KB5034441',
    timestamp: '15 minutes ago',
    vm: 'AZURE-WEB-02'
  },
  {
    id: 3,
    type: 'pending',
    message: 'DB-SERVER-PROD has 8 pending patches awaiting installation',
    timestamp: '1 hour ago',
    vm: 'DB-SERVER-PROD'
  },
  {
    id: 4,
    type: 'success',
    message: 'RHEL-APP-01 synchronized with Red Hat Satellite',
    timestamp: '2 hours ago',
    vm: 'RHEL-APP-01'
  },
  {
    id: 5,
    type: 'pending',
    message: 'FILE-SERVER-01 scheduled for maintenance window',
    timestamp: '3 hours ago',
    vm: 'FILE-SERVER-01'
  }
];

export const RecentActivity: React.FC = () => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error':
        return <X className="h-5 w-5 text-red-500" />;
      case 'warning':
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      default:
        return <Clock className="h-5 w-5 text-blue-500" />;
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Recent Activity</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View All
        </button>
      </div>
      
      <div className="space-y-4">
        {recentActivities.map((activity) => (
          <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
            <div className="flex-shrink-0 mt-0.5">
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-900 leading-5">{activity.message}</p>
              <div className="flex items-center space-x-2 mt-1">
                <span className="text-xs text-gray-500">{activity.timestamp}</span>
                <span className="text-xs text-gray-300">•</span>
                <span className="text-xs text-blue-600 font-medium">{activity.vm}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};