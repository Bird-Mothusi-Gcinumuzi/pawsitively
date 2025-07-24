import React from 'react';

const StatCard: React.FC<{ icon: React.ReactNode; value: number | string; label: string; colorClass: string; }> = ({ icon, value, label, colorClass }) => (
    <div className="bg-white rounded-2xl p-4 flex items-center gap-4 animate-fade-in-up shadow-sm">
        <div className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${colorClass}`}>
            {icon}
        </div>
        <div>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            <p className="text-sm font-medium text-gray-500">{label}</p>
        </div>
    </div>
);

export default StatCard;