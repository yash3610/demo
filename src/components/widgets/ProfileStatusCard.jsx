import React, { useState, useEffect } from 'react';
import { User, CheckCircle } from 'lucide-react';
import DashboardCard from '../DashboardCard';
import { useNavigate } from 'react-router-dom';

const ProfileStatusCard = () => {
    const completionPercentage = 100;
    const [animatedWidth, setAnimatedWidth] = useState(0);
    const navigate = useNavigate();

    // Animate progress bar on mount
    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedWidth(completionPercentage);
        }, 300);
        return () => clearTimeout(timer);
    }, [completionPercentage]);

    const handleManageProfile = () => {
        // Get stored data from localStorage
        const userData = localStorage.getItem('userData');
        const selectedPlan = localStorage.getItem('selectedPlan');
        const selectedRole = localStorage.getItem('selectedRole');

        // Parse userData if it exists
        const parsedUserData = userData ? JSON.parse(userData) : {};

        // Navigate with state
        navigate('/profilecompletion', {
            state: {
                userData: parsedUserData,
                selectedPlan: selectedPlan || 'Basic Plan',
                selectedRole: selectedRole || 'Exporters'
            }
        });
    };

    return (
        <DashboardCard 
            icon={User} 
            title="Profile Status"
            className="group transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg"
        >
            <div className="flex items-center gap-2 mb-4">
                <p className="text-brand-subtext text-sm group-hover:text-brand-warning transition-colors duration-300">
                    {completionPercentage}% complete
                </p>
                {completionPercentage === 100 && (
                    <CheckCircle 
                        size={16} 
                        className="text-brand-green-accent animate-pulse" 
                    />
                )}
            </div>

            {/* Animated Progress Bar */}
            <div className="w-full bg-gray-700 rounded-full h-2 mb-4 relative overflow-hidden">
                <div 
                    className="bg-brand-accent h-2 rounded-full transition-all duration-1000 ease-out
                               relative overflow-hidden
                               before:absolute before:inset-0 before:bg-gradient-to-r 
                               before:from-transparent before:via-white/30 before:to-transparent
                               before:translate-x-[-100%] before:animate-shimmer
                               before:transition-transform before:duration-1500"
                    style={{ width: `${animatedWidth}%` }}
                >
                    {/* Shimmer animation for completed progress */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent
                                   animate-pulse opacity-50"></div>
                </div>
            </div>

            {/* Enhanced Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                <button 
                    onClick={handleManageProfile}
                    className="bg-brand-green-accent text-white font-bold py-2 px-4 rounded-lg 
                                 hover:bg-brand-green-accent-hover transition-all duration-300 text-sm w-full sm:w-auto
                                 hover:scale-105 hover:shadow-md
                                 transform-gpu
                                 relative overflow-hidden
                                 before:absolute before:inset-0 before:bg-gradient-to-r 
                                 before:from-transparent before:via-white/20 before:to-transparent
                                 before:translate-x-[-100%] hover:before:translate-x-[100%] 
                                 before:transition-transform before:duration-500
                                 focus:outline-none focus:ring-2 focus:ring-brand-green-accent/50 focus:ring-offset-2"
                >
                    <span className="relative z-10">Manage Profile</span>
                </button>
                
                <button className="text-brand-subtext font-semibold hover:text-white transition-all duration-300 
                                 text-sm py-2 px-4 w-full sm:w-auto text-center 
                                 border border-transparent hover:border-brand-subtext rounded-lg
                                 hover:scale-105 hover:shadow-sm
                                 transform-gpu
                                 relative overflow-hidden
                                 before:absolute before:inset-0 before:bg-gradient-to-r 
                                 before:from-transparent before:via-white/10 before:to-transparent
                                 before:translate-x-[-100%] hover:before:translate-x-[100%] 
                                 before:transition-transform before:duration-500
                                 focus:outline-none focus:ring-2 focus:ring-brand-subtext/50 focus:ring-offset-2">
                    <span className="relative z-10">View Checklist</span>
                </button>
            </div>

            {/* Card background animation */}
            <div className="absolute inset-0 bg-gradient-to-br from-brand-green-accent/5 via-transparent to-brand-accent/5 
                           opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg pointer-events-none"></div>
        </DashboardCard>
    );
};

export default ProfileStatusCard;