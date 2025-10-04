import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FileQuestion, MessageSquare } from 'lucide-react';
import DashboardCard from '../DashboardCard';

const leads = [
    { id: 'global-foods-llc', name: 'Global Foods LLC', status: 'New' },
    { id: 'sunrise-trading', name: 'Sunrise Trading - L...', status: 'New' },
    { id: 'marina-imports', name: 'Marina Imports - R...', status: 'Viewed' },
];

const LeadItem = ({ id, name, status }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
        <div 
            className="flex items-center justify-between p-3 bg-brand-active-nav/60 rounded-lg
                       transform transition-all duration-300 ease-in-out
                       hover:scale-102 hover:shadow-md hover:bg-brand-active-nav/80
                       group/item cursor-pointer
                       relative overflow-hidden"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <p className="text-white text-sm group-hover/item:text-brand-warning transition-colors duration-300 relative z-10">
                {name}
            </p>
            <div className="flex items-center gap-3 relative z-10">
                <Link 
                    to={`/leads/${id}`} 
                    className="text-brand-subtext hover:text-white text-sm font-semibold
                              transition-all duration-300 ease-in-out
                              hover:scale-105
                              transform-gpu
                              relative overflow-hidden px-1
                              before:absolute before:inset-0 before:bg-gradient-to-r 
                              before:from-transparent before:via-white/20 before:to-transparent
                              before:translate-x-[-100%] hover:before:translate-x-[100%] 
                              before:transition-transform before:duration-500"
                >
                    <span className="relative z-10">View</span>
                </Link>
                <Link 
                    to={`/leads/${id}`} 
                    className="flex items-center gap-1.5 text-brand-subtext hover:text-white text-sm font-semibold
                              transition-all duration-300 ease-in-out
                              hover:scale-105
                              transform-gpu
                              relative overflow-hidden px-1
                              before:absolute before:inset-0 before:bg-gradient-to-r 
                              before:from-transparent before:via-white/20 before:to-transparent
                              before:translate-x-[-100%] hover:before:translate-x-[100%] 
                              before:transition-transform before:duration-500"
                >
                    <span className="relative z-10 flex items-center gap-1.5">
                        <MessageSquare 
                            className={`h-4 w-4 transition-transform duration-300 ${
                                isHovered ? 'rotate-12 scale-110' : ''
                            }`} 
                        />
                        Respond
                    </span>
                </Link>
            </div>
            
            {/* Subtle hover background effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-warning/5 to-brand-warning/10 
                           opacity-0 group-hover/item:opacity-100 transition-opacity duration-300 rounded-lg"></div>
        </div>
    );
};

const LeadsCard = () => {
    return (
        <DashboardCard 
            icon={FileQuestion} 
            title="Leads & RFQs"
            className="group transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
        >
            <p className="text-brand-subtext mb-4 text-sm group-hover:text-brand-warning transition-colors duration-300">
                3 new inquiries
            </p>
            <div className="space-y-2 mb-4">
                {leads.map(lead => <LeadItem key={lead.id} {...lead} />)}
            </div>
            <p className="text-xs text-brand-subtext mt-auto transition-colors duration-300 group-hover:text-white/70">
                Responding to RFQs is available on Growth/Pro plans.
            </p>

            {/* Optional: Add a subtle background animation to the entire card */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-warning/5 via-transparent to-brand-primary/5 
                           opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg pointer-events-none"></div>
        </DashboardCard>
    );
};

export default LeadsCard;
