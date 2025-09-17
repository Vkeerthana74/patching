import React from 'react';

interface ComplianceChartProps {
  compliant: number;
  nonCompliant: number;
  unknown: number;
}

export const ComplianceChart: React.FC<ComplianceChartProps> = ({
  compliant,
  nonCompliant,
  unknown
}) => {
  const total = compliant + nonCompliant + unknown;
  const compliantPercentage = (compliant / total) * 100;
  const nonCompliantPercentage = (nonCompliant / total) * 100;
  const unknownPercentage = (unknown / total) * 100;

  return (
    <div className="bg-white p-6 rounded-xl border border-gray-200">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Compliance Overview</h3>
      
      <div className="relative h-64 flex items-center justify-center">
        <svg className="w-48 h-48 transform -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#E5E7EB"
            strokeWidth="10"
            fill="none"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#059669"
            strokeWidth="10"
            fill="none"
            strokeDasharray={`${compliantPercentage * 2.51} 251.2`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#DC2626"
            strokeWidth="10"
            fill="none"
            strokeDasharray={`${nonCompliantPercentage * 2.51} 251.2`}
            strokeDashoffset={`-${compliantPercentage * 2.51}`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
          <circle
            cx="50"
            cy="50"
            r="40"
            stroke="#6B7280"
            strokeWidth="10"
            fill="none"
            strokeDasharray={`${unknownPercentage * 2.51} 251.2`}
            strokeDashoffset={`-${(compliantPercentage + nonCompliantPercentage) * 2.51}`}
            strokeLinecap="round"
            className="transition-all duration-1000"
          />
        </svg>
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-900">{Math.round(compliantPercentage)}%</div>
            <div className="text-sm text-gray-500">Compliant</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-green-600 rounded-full"></div>
            <span className="text-sm font-medium text-gray-900">{compliant}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Compliant</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-red-600 rounded-full"></div>
            <span className="text-sm font-medium text-gray-900">{nonCompliant}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Non-Compliant</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2">
            <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
            <span className="text-sm font-medium text-gray-900">{unknown}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Unknown</p>
        </div>
      </div>
    </div>
  );
};