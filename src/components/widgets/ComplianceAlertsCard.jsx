import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import DashboardCard from '../DashboardCard';

const ComplianceAlertsCard = () => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <DashboardCard 
            icon={AlertTriangle} 
            title="Compliance Alerts"
            className="group transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
        >
            <div className="space-y-3 mb-4">
                {/* Critical Alert with pulse animation */}
                <div className="bg-brand-red-alert-bg border border-brand-red-alert text-brand-red-alert p-3 rounded-lg text-sm font-semibold 
                               transform transition-all duration-300 ease-in-out
                               hover:scale-102 hover:shadow-md
                               animate-pulse
                               relative overflow-hidden
                               before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-white/10 before:to-transparent
                               before:translate-x-[-100%] hover:before:translate-x-[100%] before:transition-transform before:duration-700">
                    <div className="relative z-10 flex items-center gap-2">
                        <AlertTriangle size={16} className="animate-bounce" />
                        1 Certificate expiring soon - FSSAI (15 days)
                    </div>
                </div>

                {/* Normal Alert with hover effects */}
                <div className="border border-brand-border p-3 rounded-lg text-sm
                               transform transition-all duration-300 ease-in-out
                               hover:scale-102 hover:shadow-sm hover:border-brand-warning/50
                               group/item cursor-pointer
                               relative overflow-hidden">
                    <div className="relative z-10">
                        <span className="font-semibold text-white group-hover/item:text-brand-warning transition-colors duration-300">
                            IEC License
                        </span>
                        <span className="text-brand-subtext"> - valid until 2026-03-31</span>
                    </div>
                    {/* Subtle hover background effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-warning/5 to-brand-warning/10 
                                   opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 rounded-lg"></div>
                </div>
            </div>

            {/* Enhanced Small Button with multiple animation effects */}
            <div className="mt-auto flex justify-center">
                <button 
                    className="bg-brand-warning text-brand-dark font-bold py-1.5 px-3 rounded-md 
                              transition-all duration-300 ease-in-out text-xs
                              hover:bg-brand-warning-hover hover:scale-105 hover:shadow-lg
                              active:scale-95 active:shadow-sm
                              transform-gpu
                              relative overflow-hidden
                              before:absolute before:inset-0 before:bg-gradient-to-r 
                              before:from-transparent before:via-white/20 before:to-transparent
                              before:translate-x-[-100%] hover:before:translate-x-[100%] 
                              before:transition-transform before:duration-500
                              focus:outline-none focus:ring-2 focus:ring-brand-warning/50 focus:ring-offset-1"
                    onMouseEnter={() => setIsHovered(true)}
                    onMouseLeave={() => setIsHovered(false)}
                >
                    <span className="relative z-10 flex items-center justify-center gap-1.5">
                        Review Compliance
                        <AlertTriangle 
                            size={12} 
                            className={`transition-transform duration-300 ${
                                isHovered ? 'rotate-12 scale-110' : ''
                            }`}
                        />
                    </span>
                </button>
            </div>

            {/* Optional: Add a subtle background animation to the entire card */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-warning/5 via-transparent to-brand-red-alert/5 
                           opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg pointer-events-none"></div>
        </DashboardCard>
    );
};

export default ComplianceAlertsCard;
