import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { User, Upload, FileText, MapPin, Phone, Mail, CheckCircle, Sparkles, Crown, Award } from 'lucide-react';
import ProfileItem from '../components/ProfileItem';

const profileTasks = [
    { id: 1, icon: User, label: 'Company Information', completed: true },
    { id: 2, icon: Upload, label: 'Upload Company Logo', completed: true },
    { id: 3, icon: FileText, label: 'Business Registration Document', completed: true },
    { id: 4, icon: MapPin, label: 'Office Address', completed: true },
    { id: 5, icon: Phone, label: 'Phone Number', completed: true },
    { id: 6, icon: Mail, label: 'Email Verification', completed: true },
];

const ProfileCompletion = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Get data from location state or localStorage with proper fallbacks
    const getStoredData = () => {
        // Try to get from location state first
        if (location.state?.userData && location.state?.selectedPlan) {
            return {
                userData: location.state.userData,
                selectedPlan: location.state.selectedPlan,
                selectedRole: location.state.selectedRole
            };
        }
        
        // Fall back to localStorage
        const storedUserData = localStorage.getItem('userData');
        const storedPlan = localStorage.getItem('selectedPlan');
        const storedRole = localStorage.getItem('selectedRole');
        
        return {
            userData: storedUserData ? JSON.parse(storedUserData) : {},
            selectedPlan: storedPlan || 'Basic Plan',
            selectedRole: storedRole || 'Exporters'
        };
    };

    const { userData, selectedPlan, selectedRole } = getStoredData();

    const [tasks, setTasks] = useState(profileTasks);
    const [isLoaded, setIsLoaded] = useState(false);
    const [animatedProgress, setAnimatedProgress] = useState(0);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showCelebration, setShowCelebration] = useState(false);

    const completedCount = tasks.filter(task => task.completed).length;
    const totalCount = tasks.length;
    const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    // Store data in localStorage whenever it changes
    useEffect(() => {
        if (userData && Object.keys(userData).length > 0) {
            localStorage.setItem('userData', JSON.stringify(userData));
        }
        if (selectedPlan) {
            localStorage.setItem('selectedPlan', selectedPlan);
        }
        if (selectedRole) {
            localStorage.setItem('selectedRole', selectedRole);
        }
    }, [userData, selectedPlan, selectedRole]);

    // Get plan badge color and icon
    const getPlanBadge = () => {
        if (selectedPlan.includes('Pro')) {
            return {
                color: 'bg-purple-600',
                textColor: 'text-purple-100',
                borderColor: 'border-purple-400',
                icon: Crown,
                label: 'Pro Plan'
            };
        }
        if (selectedPlan.includes('Growth')) {
            return {
                color: 'bg-yellow-600',
                textColor: 'text-yellow-100',
                borderColor: 'border-yellow-400',
                icon: Award,
                label: 'Growth Plan'
            };
        }
        return {
            color: 'bg-green-600',
            textColor: 'text-green-100',
            borderColor: 'border-green-400',
            icon: CheckCircle,
            label: 'Basic Plan'
        };
    };

    const planBadge = getPlanBadge();
    const PlanIcon = planBadge.icon;

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedProgress(completionPercentage);
            if (completionPercentage === 100) {
                setShowCelebration(true);
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [completionPercentage]);

    const handleUpdate = (id) => {
        console.log(`Updating task ${id}`);
    };

    const handleSubmit = () => {
        const allComplete = tasks.every(task => task.completed);
        if (allComplete) {
            setIsSubmitting(true);
            setTimeout(() => {
                navigate('/dashboard', {
                    state: {
                        selectedPlan,
                        selectedRole,
                        userData
                    }
                });
            }, 2000);
        } else {
            alert("Please complete all profile sections to submit.");
        }
    };

    return (
        <div className="min-h-screen w-full bg-brand-dark flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className={`w-full max-w-4xl transform transition-all duration-700 ease-out ${
                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
                
                {/* Plan Badge at Top */}
                <div className="mb-6 flex justify-center transform transition-all duration-500">
                    <div className={`inline-flex items-center gap-2 ${planBadge.color} ${planBadge.textColor} 
                                    border-2 ${planBadge.borderColor} px-6 py-3 rounded-full shadow-lg
                                    animate-pulse`}>
                        <PlanIcon size={20} />
                        <span className="font-bold text-lg">{planBadge.label}</span>
                    </div>
                </div>

                {/* Header Section */}
                <div className="mb-8 text-center md:text-left transform transition-all duration-500 delay-100">
                    <div className="flex items-center gap-3 mb-2 justify-center md:justify-start">
                        <User className="h-8 w-8 text-brand-accent animate-pulse" />
                        <h1 className="text-3xl sm:text-4xl font-bold text-white">Complete Your Profile</h1>
                        {completionPercentage === 100 && (
                            <CheckCircle className="h-8 w-8 text-brand-green-accent animate-bounce" />
                        )}
                    </div>
                    <p className="text-brand-subtext">
                        Fill in the required details to get your {selectedRole} profile to 100% and unlock trust badges.
                    </p>
                </div>

                {/* Progress Section */}
                <div className="mb-6 transform transition-all duration-500 delay-200">
                    <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-brand-text">Profile Completion</span>
                        <div className="flex items-center gap-2">
                            <span className={`text-sm font-bold transition-all duration-300 ${
                                completionPercentage === 100 ? 'text-brand-green-accent' : 'text-brand-text'
                            }`}>
                                {animatedProgress}%
                            </span>
                            {completionPercentage === 100 && (
                                <CheckCircle size={16} className="text-brand-green-accent animate-pulse" />
                            )}
                        </div>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-3 relative overflow-hidden shadow-inner">
                        <div 
                            className={`h-3 rounded-full transition-all duration-1000 ease-out relative overflow-hidden
                                       ${completionPercentage === 100 ? 'bg-brand-green-accent' : 'bg-brand-accent'}`}
                            style={{ width: `${animatedProgress}%` }}
                        >
                            {completionPercentage === 100 && (
                                <div className="absolute inset-0 bg-gradient-to-r from-brand-green-accent to-brand-accent 
                                               opacity-80 animate-pulse rounded-full"></div>
                            )}
                        </div>
                        <div className={`absolute top-0 left-0 h-full rounded-full transition-all duration-1000 ease-out
                                       ${completionPercentage === 100 ? 'shadow-glow-green' : 'shadow-glow-accent'}`}
                             style={{ width: `${animatedProgress}%` }}></div>
                    </div>
                </div>

                {/* Task List */}
                <div className="bg-brand-card rounded-lg shadow-2xl backdrop-blur-sm border border-brand-border overflow-hidden
                               transform transition-all duration-500 delay-300 hover:shadow-3xl hover:scale-102
                               relative group">
                    <div className="divide-y divide-brand-border">
                        {tasks.map((task, index) => (
                            <div 
                                key={task.id}
                                className="transform transition-all duration-300 ease-in-out
                                         hover:bg-brand-warning/5 hover:scale-102
                                         relative overflow-hidden group/item"
                                style={{ animationDelay: `${400 + (index * 100)}ms` }}
                            >
                                <ProfileItem 
                                    icon={task.icon}
                                    label={task.label}
                                    isCompleted={task.completed}
                                    onUpdate={() => handleUpdate(task.id)}
                                />
                                {task.completed && (
                                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-brand-green-accent/10 to-transparent
                                                   opacity-0 group-hover/item:opacity-100 transition-opacity duration-300"></div>
                                )}
                            </div>
                        ))}
                    </div>
                    {completionPercentage === 100 && (
                        <div className="absolute inset-0 bg-gradient-to-br from-brand-green-accent/10 via-transparent to-brand-accent/10 
                                       opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                    )}
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex items-center justify-end gap-4 transform transition-all duration-500 delay-400">
                    <div className="flex items-center gap-4">
                        <button className="text-brand-subtext font-semibold hover:text-white transition-all duration-300
                                         hover:scale-105 hover:shadow-sm
                                         relative overflow-hidden px-4 py-2 rounded-lg
                                         before:absolute before:inset-0 before:bg-gradient-to-r 
                                         before:from-transparent before:via-white/10 before:to-transparent
                                         before:translate-x-[-100%] hover:before:translate-x-[100%] 
                                         before:transition-transform before:duration-500">
                            <span className="relative z-10">Save Draft</span>
                        </button>
                        
                        <button 
                            onClick={handleSubmit}
                            disabled={completionPercentage < 100 || isSubmitting}
                            className={`font-bold py-2.5 px-6 rounded-lg shadow-lg transition-all duration-300
                                      hover:scale-105 hover:shadow-xl hover:-translate-y-0.5
                                      transform-gpu relative overflow-hidden
                                      before:absolute before:inset-0 before:bg-gradient-to-r 
                                      before:from-transparent before:via-white/30 before:to-transparent
                                      before:translate-x-[-100%] hover:before:translate-x-[100%] 
                                      before:transition-transform before:duration-500
                                      focus:outline-none focus:ring-2 focus:ring-offset-2
                                      ${completionPercentage === 100 
                                        ? 'bg-brand-green-accent text-white hover:bg-brand-green-accent-hover focus:ring-brand-green-accent/50' 
                                        : 'bg-gray-500 text-gray-300 cursor-not-allowed'
                                      }`}
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isSubmitting ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Submitting...
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle size={16} />
                                        Submit Profile
                                    </>
                                )}
                            </span>
                        </button>
                    </div>
                </div>

                {/* Completion Badge */}
                {completionPercentage === 100 && showCelebration && (
                    <div className="mt-6 text-center transform transition-all duration-500 delay-500">
                        <div className="inline-flex items-center gap-2 bg-brand-green-accent/20 border border-brand-green-accent 
                                       text-brand-green-accent px-4 py-2 rounded-full animate-pulse">
                            <Sparkles size={16} className="animate-spin" />
                            <span className="font-semibold">Profile Complete! Ready to unlock trust badges.</span>
                            <CheckCircle size={16} className="animate-bounce" />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ProfileCompletion;