import React from 'react';

const DashboardCard = ({ icon: Icon, title, children, className = '' }) => {
    return (
        <div className={`bg-brand-card-dark rounded-xl p-6 flex flex-col ${className}`}>
            <div className="flex items-center gap-3 mb-4">
                <Icon className="h-6 w-6 text-brand-subtext" />
                <h3 className="font-bold text-white text-lg">{title}</h3>
            </div>
            {children}
        </div>
    );
};

export default DashboardCard;
