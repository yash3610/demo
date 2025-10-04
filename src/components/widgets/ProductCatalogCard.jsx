import React, { useState } from 'react';
import { Package, ChevronRight, Plus, Settings } from 'lucide-react';
import DashboardCard from '../DashboardCard';

const products = ['Basmati Rice 1', 'Refined Sugar IC...', 'Wheat Flour', 'Sesame Seeds', 'Maize (Yellow)'];

const ProductItem = ({ product, index }) => {
    const [isHovered, setIsHovered] = useState(false);
    
    return (
        <a 
            href="#" 
            className="flex items-center justify-between text-white hover:text-brand-warning text-sm group
                       transform transition-all duration-300 ease-in-out
                       hover:translate-x-2 hover:scale-105
                       relative overflow-hidden p-2 rounded-md
                       hover:bg-brand-warning/10
                       before:absolute before:left-0 before:top-0 before:h-full before:w-1 
                       before:bg-brand-warning before:scale-y-0 hover:before:scale-y-100
                       before:transition-transform before:duration-300 before:origin-top"
            style={{ animationDelay: `${index * 100}ms` }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <span className="relative z-10 transition-all duration-300">
                {product}
            </span>
            <ChevronRight 
                className={`h-4 w-4 text-brand-subtext group-hover:text-brand-warning 
                           transition-all duration-300 transform
                           ${isHovered ? 'translate-x-1 scale-110' : ''}`} 
            />
        </a>
    );
};

const ProductCatalogCard = () => {
    const progressPercentage = (products.length / 10) * 100;

    return (
        <DashboardCard 
            icon={Package} 
            title="Product Catalog"
            className="group transition-all duration-500 ease-in-out hover:scale-105 hover:shadow-xl
                       hover:-translate-y-1"
        >
            {/* Progress indicator with animation */}
            <div className="flex items-center justify-between mb-4">
                <p className="text-brand-subtext text-sm group-hover:text-brand-warning transition-colors duration-300">
                    5 of 10 products listed
                </p>
                <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                        <div 
                            className="h-full bg-brand-warning rounded-full transition-all duration-1000 ease-out
                                       relative overflow-hidden
                                       before:absolute before:inset-0 before:bg-gradient-to-r 
                                       before:from-transparent before:via-white/40 before:to-transparent
                                       before:translate-x-[-100%] group-hover:before:translate-x-[100%]
                                       before:transition-transform before:duration-800"
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                    <span className="text-xs text-brand-subtext group-hover:text-brand-warning transition-colors duration-300">
                        {Math.round(progressPercentage)}%
                    </span>
                </div>
            </div>

            {/* Staggered product list animations */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 mb-4">
                {products.map((product, index) => (
                    <ProductItem key={product} product={product} index={index} />
                ))}
            </div>

            {/* Enhanced buttons with different animations */}
            <div className="flex flex-col sm:flex-row gap-3 mt-auto">
                <button className="bg-brand-green-accent text-white font-bold py-2 px-4 rounded-lg 
                                 hover:bg-brand-green-accent-hover transition-all duration-300 text-sm w-full sm:w-auto
                                 hover:scale-110 hover:shadow-lg hover:-translate-y-0.5
                                 transform-gpu
                                 relative overflow-hidden group/btn
                                 before:absolute before:inset-0 before:bg-gradient-to-t 
                                 before:from-transparent before:via-white/20 before:to-transparent
                                 before:translate-y-[100%] hover:before:translate-y-[-100%] 
                                 before:transition-transform before:duration-600
                                 focus:outline-none focus:ring-2 focus:ring-brand-green-accent/50 focus:ring-offset-2">
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        <Plus 
                            size={16} 
                            className="transition-transform duration-300 group-hover/btn:scale-110" 
                        />
                        Add Product
                    </span>
                </button>
                
                <button className="text-brand-subtext font-semibold hover:text-white transition-all duration-300 
                                 text-sm py-2 px-4 w-full sm:w-auto text-center
                                 hover:scale-105 hover:shadow-sm hover:bg-brand-subtext/10
                                 transform-gpu rounded-lg
                                 relative overflow-hidden group/btn
                                 border border-brand-subtext/30 hover:border-brand-subtext
                                 before:absolute before:inset-0 before:bg-gradient-to-r 
                                 before:from-brand-subtext/5 before:via-brand-subtext/20 before:to-brand-subtext/5
                                 before:scale-x-0 hover:before:scale-x-100 
                                 before:transition-transform before:duration-400
                                 focus:outline-none focus:ring-2 focus:ring-brand-subtext/50 focus:ring-offset-2">
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        <Settings 
                            size={16} 
                            className="transition-transform duration-300 group-hover/btn:scale-110" 
                        />
                        Manage Products
                    </span>
                </button>
            </div>

            <p className="text-xs text-brand-subtext mt-3 transition-colors duration-300 group-hover:text-white/70">
                Basic plan limit: 10 products
            </p>

            {/* Unique floating particles background effect */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-lg">
                <div className="absolute top-4 left-4 w-2 h-2 bg-brand-warning/20 rounded-full 
                               opacity-0 group-hover:opacity-100 transition-all duration-500
                               group-hover:animate-bounce"></div>
                <div className="absolute top-8 right-6 w-1.5 h-1.5 bg-brand-green-accent/30 rounded-full 
                               opacity-0 group-hover:opacity-100 transition-all duration-700 delay-100
                               group-hover:animate-pulse"></div>
                <div className="absolute bottom-6 left-8 w-1 h-1 bg-brand-warning/40 rounded-full 
                               opacity-0 group-hover:opacity-100 transition-all duration-600 delay-200
                               group-hover:animate-ping"></div>
            </div>
        </DashboardCard>
    );
};

export default ProductCatalogCard;
