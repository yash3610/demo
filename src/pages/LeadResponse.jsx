import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, Send, AlertTriangle, ArrowLeft, CheckCircle } from 'lucide-react';

const LeadDetailItem = ({ label, value, index }) => (
    <div 
        className="grid grid-cols-3 gap-4 transform transition-all duration-300 ease-in-out
                   hover:scale-102 hover:bg-brand-warning/5 rounded-lg p-2 -m-2
                   group cursor-pointer"
        style={{ animationDelay: `${index * 100}ms` }}
    >
        <dt className="text-brand-subtext text-sm group-hover:text-brand-warning transition-colors duration-300">
            {label}
        </dt>
        <dd className="text-white text-sm col-span-2 group-hover:text-brand-accent transition-colors duration-300">
            {value}
        </dd>
    </div>
);

const LeadResponse = () => {
    const navigate = useNavigate();
    const [isLoaded, setIsLoaded] = useState(false);
    const [textareaValue, setTextareaValue] = useState("Offer: Basmati Rice 1121\nQuantity: 200 MT\nDelivery Terms: CIF Dubai, 30 days\nPayment: LC at sight");
    const [isSending, setIsSending] = useState(false);

    const leadDetails = [
        { label: "Buyer", value: "Global Foods LLC" },
        { label: "Product", value: "Basmati Rice 1121" },
        { label: "Quantity", value: "200 MT" },
        { label: "Requirement", value: "Long grain, 5% broken, FOB Mumbai" },
        { label: "Date", value: "2025-09-20" }
    ];

    useEffect(() => {
        const timer = setTimeout(() => setIsLoaded(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const handleSendResponse = () => {
        setIsSending(true);
        // Simulate API call
        setTimeout(() => {
            setIsSending(false);
        }, 2000);
    };

    return (
        <div className="min-h-screen w-full bg-brand-dark flex items-center justify-center p-4 sm:p-6 lg:p-8">
            <div className={`w-full max-w-3xl transform transition-all duration-700 ease-out ${
                isLoaded ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}>
                
                {/* Header Section */}
                <div className="mb-8 transform transition-all duration-500 delay-100">
                    <div className="flex items-center gap-3 mb-1">
                        <Eye className="h-6 w-6 text-brand-accent animate-pulse" />
                        <h1 className="text-3xl font-bold text-white">Lead Response</h1>
                    </div>
                    <p className="text-brand-subtext">Send your offer. Basic Plan allows 5 responses maximum.</p>
                </div>

                {/* Lead Details Card */}
                <div className="bg-brand-card rounded-lg shadow-2xl backdrop-blur-sm border border-brand-border p-6 mb-6
                               transform transition-all duration-500 delay-200 hover:shadow-3xl hover:scale-102
                               relative overflow-hidden group">
                    <dl className="space-y-3 relative z-10">
                        {leadDetails.map((detail, index) => (
                            <LeadDetailItem 
                                key={detail.label} 
                                label={detail.label} 
                                value={detail.value} 
                                index={index}
                            />
                        ))}
                    </dl>
                    
                    {/* Card hover effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-brand-accent/5 to-brand-warning/5 
                                   opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Response Form Card */}
                <div className="bg-brand-card rounded-lg shadow-2xl backdrop-blur-sm border border-brand-border p-6 mb-6
                               transform transition-all duration-500 delay-300 hover:shadow-3xl hover:scale-102
                               relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-xl font-bold text-white group-hover:text-brand-accent transition-colors duration-300">
                            Your Response
                        </h2>
                        <span className="text-sm text-brand-red-alert font-semibold animate-pulse">
                            Responses used: 5/5
                        </span>
                    </div>
                    
                    <textarea 
                        className="w-full h-32 bg-brand-dark border border-brand-border rounded-lg p-3 text-white 
                                 placeholder-brand-subtext focus:ring-2 focus:ring-brand-accent focus:outline-none 
                                 transition-all duration-300 hover:border-brand-accent/50
                                 focus:scale-102 focus:shadow-lg"
                        placeholder="Type your response here..."
                        value={textareaValue}
                        onChange={(e) => setTextareaValue(e.target.value)}
                    />
                    
                    <div className="flex justify-end mt-4">
                        <button 
                            onClick={handleSendResponse}
                            disabled={isSending}
                            className="flex items-center gap-2 bg-brand-green-accent text-white font-bold py-2.5 px-6 rounded-lg 
                                     hover:bg-brand-green-accent-hover transition-all duration-300 shadow-lg 
                                     disabled:bg-gray-500 disabled:cursor-not-allowed
                                     hover:scale-105 hover:shadow-xl hover:-translate-y-0.5
                                     transform-gpu relative overflow-hidden
                                     before:absolute before:inset-0 before:bg-gradient-to-r 
                                     before:from-transparent before:via-white/20 before:to-transparent
                                     before:translate-x-[-100%] hover:before:translate-x-[100%] 
                                     before:transition-transform before:duration-500"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isSending ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12"/>
                                        Send Response
                                    </>
                                )}
                            </span>
                        </button>
                    </div>

                    {/* Card background effect */}
                    <div className="absolute inset-0 bg-gradient-to-br from-brand-green-accent/5 to-brand-accent/5 
                                   opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg"></div>
                </div>

                {/* Alert Card */}
                <div className="bg-brand-red-alert-bg border border-brand-red-alert text-white p-4 rounded-lg 
                               flex items-center justify-between gap-4 transform transition-all duration-500 delay-400
                               hover:scale-102 hover:shadow-xl animate-pulse
                               relative overflow-hidden group">
                    <div className="flex items-center gap-3 relative z-10">
                        <AlertTriangle className="h-6 w-6 text-brand-warning flex-shrink-0 animate-bounce" />
                        <p className="text-sm">You've reached your 5-response limit on the Basic Plan. Upgrade to Growth to continue engaging buyers.</p>
                    </div>
                    <button className="bg-brand-warning text-brand-dark font-bold py-2 px-5 rounded-lg 
                                     hover:bg-brand-warning-hover transition-all duration-300 text-sm flex-shrink-0
                                     hover:scale-110 hover:shadow-lg hover:-translate-y-0.5
                                     transform-gpu relative overflow-hidden
                                     before:absolute before:inset-0 before:bg-gradient-to-r 
                                     before:from-transparent before:via-white/30 before:to-transparent
                                     before:translate-x-[-100%] hover:before:translate-x-[100%] 
                                     before:transition-transform before:duration-400">
                        <span className="relative z-10">Upgrade Plan</span>
                    </button>

                    {/* Alert shimmer effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                                   translate-x-[-100%] group-hover:translate-x-[100%] 
                                   transition-transform duration-1000"></div>
                </div>
                
                {/* Back Button */}
                <div className="mt-8 text-center transform transition-all duration-500 delay-500">
                    <button 
                        onClick={() => navigate('/dashboard')}
                        className="text-brand-subtext font-semibold hover:text-white transition-all duration-300
                                 hover:scale-105 flex items-center gap-2 mx-auto
                                 relative overflow-hidden px-4 py-2 rounded-lg
                                 before:absolute before:inset-0 before:bg-gradient-to-r 
                                 before:from-brand-subtext/5 before:via-brand-subtext/20 before:to-brand-subtext/5
                                 before:scale-x-0 hover:before:scale-x-100 
                                 before:transition-transform before:duration-300"
                    >
                        <span className="relative z-10 flex items-center gap-2">
                            <ArrowLeft size={16} className="transition-transform duration-300 hover:-translate-x-1" />
                            Back to Dashboard
                        </span>
                    </button>
                </div>
            </div>
        </div>
    );
}

export default LeadResponse;
