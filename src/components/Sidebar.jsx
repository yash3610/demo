import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, BookCopy, BarChartHorizontalBig, ShieldCheck, Crown, Sparkles } from 'lucide-react';
import logo from "../image/logo.webp";

const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', to: '/dashboard' },
    { icon: ShoppingCart, label: 'Orders', to: '/orders' },
    { icon: BookCopy, label: 'Catalog', to: '/catalog' },
    { icon: BarChartHorizontalBig, label: 'Sales', to: '/sales' },
    { icon: ShieldCheck, label: 'Compliance', to: '/compliance' },
];

const NavItem = ({ item, index }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <li className="transform transition-all duration-300 ease-in-out">
            <NavLink
                to={item.to}
                className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 my-1 rounded-lg transition-all duration-300 
                     transform hover:scale-105 hover:translate-x-2 hover:shadow-lg
                     relative overflow-hidden group
                     ${isActive
                        ? 'bg-brand-active-nav text-white shadow-md scale-105 translate-x-1'
                        : 'text-brand-subtext hover:bg-brand-active-nav/50 hover:text-white'
                     }
                     before:absolute before:left-0 before:top-0 before:h-full before:w-1 
                     before:bg-brand-accent before:scale-y-0 hover:before:scale-y-100
                     before:transition-transform before:duration-300 before:origin-center
                     ${isActive ? 'before:scale-y-100' : ''}`
                }
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
            >
                <item.icon 
                    className={`h-5 w-5 transition-all duration-300 relative z-10
                               ${isHovered ? 'rotate-12 scale-110' : ''}`} 
                />
                <span className="font-semibold relative z-10">{item.label}</span>
                
                {/* Shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                               translate-x-[-100%] group-hover:translate-x-[100%] 
                               transition-transform duration-500"></div>
            </NavLink>
        </li>
    );
};

const Sidebar = () => {
    return (
        <aside className="bg-brand-sidebar text-white w-full lg:w-64 flex-shrink-0 p-4 flex flex-col">
            
            {/* Logo Section */}
            <div className="flex items-center gap-3 mb-6 px-2">
                <img src={logo} alt="" className="h-12 w-12 rounded-lg" />  
                <div>
                    <h1 className="font-bold text-lg leading-tight">ESONS EXIM GATEWAY</h1>
                    <p className="text-xs text-brand-subtext leading-tight"></p>
                </div>
            </div>

            {/* Association Text */}
            <p className="text-xs text-brand-subtext mb-6 px-2 hover:text-brand-warning cursor-default transition-colors duration-300">
                In Association with AECCI
            </p>

            {/* Navigation */}
            <nav className="flex-grow">
                <ul>
                    {navItems.map((item, index) => (
                        <NavItem key={item.label} item={item} index={index} />
                    ))}
                </ul>
            </nav>

            {/* Enhanced Plan Info Card */}
            <div className="bg-brand-active-nav/50 p-3 rounded-lg mt-6 transform transition-all duration-500
                           hover:bg-brand-active-nav/70 hover:scale-105 hover:shadow-lg
                           relative overflow-hidden group cursor-pointer">
                <div className="flex items-center gap-2 mb-1">
                    <Crown size={14} className="text-brand-warning animate-pulse" />
                    <p className="text-sm text-brand-subtext group-hover:text-white transition-colors duration-300">
                        Plan: <span className="font-semibold text-white">Basic</span>
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Sparkles size={14} className="text-brand-accent animate-pulse" />
                    <p className="text-sm text-brand-subtext group-hover:text-white transition-colors duration-300">
                        Role: <span className="font-semibold text-white">Exporter</span>
                    </p>
                </div>
                
                {/* Plan card shimmer effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent
                               translate-x-[-100%] group-hover:translate-x-[100%] 
                               transition-transform duration-700 rounded-lg"></div>
                
                {/* Plan card glow effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-brand-warning/5 to-brand-accent/5 
                               opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
            </div>
        </aside>
    );
};

export default Sidebar;
