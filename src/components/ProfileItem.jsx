import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const ProfileItem = ({ icon: Icon, label, isCompleted, onUpdate }) => {
    return (
        <div className="flex items-center justify-between p-4 sm:p-6 transition-colors duration-300">
            <div className="flex items-center gap-4">
                <Icon className="w-5 h-5 text-brand-subtext" />
                <span className="text-brand-text font-medium">{label}</span>
            </div>
            {isCompleted ? (
                <CheckCircle2 className="w-6 h-6 text-brand-accent" />
            ) : (
                <button 
                    onClick={onUpdate}
                    className="bg-brand-warning text-brand-dark font-bold text-sm py-1.5 px-4 rounded-md hover:bg-brand-warning-hover transition-colors"
                >
                    Update
                </button>
            )}
        </div>
    );
};

export default ProfileItem;
