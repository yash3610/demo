import React, { useState, useRef, useEffect } from 'react';
import { User, LogOut, Bell, Crown, Award, CheckCircle } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Header = () => {
  const location = useLocation();
  
  const getUserData = () => {
    if (location.state?.userData && Object.keys(location.state.userData).length > 0) {
      return location.state.userData;
    }
    const storedData = localStorage.getItem('userData');
    if (storedData) {
      try { return JSON.parse(storedData); } 
      catch { return {}; }
    }
    return {};
  };

  const getPlanData = () => location.state?.selectedPlan || localStorage.getItem('selectedPlan') || 'Basic Plan';
  const getRoleData = () => location.state?.selectedRole || localStorage.getItem('selectedRole') || 'Exporters';

  const [userData, setUserData] = useState(getUserData());
  const [selectedPlan, setSelectedPlan] = useState(getPlanData());
  const [selectedRole, setSelectedRole] = useState(getRoleData());

  useEffect(() => { setUserData(getUserData()); setSelectedPlan(getPlanData()); setSelectedRole(getRoleData()); }, [location.state]);

  useEffect(() => {
    const handleStorageChange = () => { setUserData(getUserData()); setSelectedPlan(getPlanData()); setSelectedRole(getRoleData()); };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const getPlanConfig = () => {
    if (selectedPlan.includes('Pro')) return { icon: Crown, emoji: '', name: 'Pro Plan', color: 'text-purple-400', hoverColor: 'hover:text-purple-300' };
    if (selectedPlan.includes('Growth')) return { icon: Award, emoji: '', name: 'Growth Plan', color: 'text-yellow-400', hoverColor: 'hover:text-yellow-300' };
    return { icon: CheckCircle, emoji: '', name: 'Basic Plan', color: 'text-green-400', hoverColor: 'hover:text-green-300' };
  };
  const planConfig = getPlanConfig();
  const PlanIcon = planConfig.icon;

  const [open, setOpen] = useState(false);
  const menuRef = useRef(null);
  const btnRef = useRef(null);

  const userName = userData.fullName || 'User';
  const userEmail = userData.email || 'user@example.com';
  const companyName = userData.companyName || 'Company';
  const notificationCount = 3;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target) && !btnRef.current?.contains(e.target)) setOpen(false);
    };
    const handleEsc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userData');
    localStorage.removeItem('selectedPlan');
    localStorage.removeItem('selectedRole');
    window.location.assign('/');
  };

  const handleNotificationClick = () => console.log('Notifications clicked');

  const getUserInitials = (name) => name.split(' ').map(w => w[0].toUpperCase()).join('').slice(0,2);

  return (
    <header className="w-full flex items-center justify-between mb-8">
      {/* Plan Badge - Enlarged */}
      <div className="flex items-center gap-3 font-semibold text-white group cursor-pointer">
        <span className="text-2xl">{planConfig.emoji}</span>
        <PlanIcon className={`w-5 h-5 ${planConfig.color} ${planConfig.hoverColor}`} />
        <span className={`text-lg ${planConfig.color} ${planConfig.hoverColor}`}>{planConfig.name}</span>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-3">

        {/* Notifications */}
        <div className="relative">
          <button onClick={handleNotificationClick} className="w-9 h-9 rounded-full flex items-center justify-center bg-gray-800 border border-gray-700 hover:bg-gray-700 transition-all">
            <Bell className={`text-white ${notificationCount>0?'text-red-500':''}`} />
            {notificationCount>0 && <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-xs text-white rounded-full flex items-center justify-center animate-pulse">{notificationCount>9?'9+':notificationCount}</span>}
          </button>
        </div>

        {/* Avatar + Dropdown */}
        <div className="relative" ref={menuRef}>
          <button ref={btnRef} onClick={()=>setOpen(!open)} className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold">
            {getUserInitials(userName)}
          </button>

          {open && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl border border-gray-700 bg-gray-900 shadow-lg z-50 overflow-hidden">
              {/* User Info */}
              <div className="px-4 py-4 border-b border-gray-700">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold">{getUserInitials(userName)}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold truncate">{userName}</p>
                    <p className="text-gray-400 text-xs truncate">{userEmail}</p>
                  </div>
                </div>
                <div className="mt-3 space-y-1 text-xs">
                  <div className="flex justify-between"><span className="text-gray-400">Company:</span><span className="text-white truncate">{companyName}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Role:</span><span className="text-white">{selectedRole}</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Plan:</span><span className="flex items-center gap-1 text-white"><PlanIcon className="w-3 h-3" />{planConfig.name}</span></div>
                </div>
              </div>

              {/* Links */}
              <Link to="/profilecompletion" state={{ selectedPlan, selectedRole, userData }} onClick={()=>setOpen(false)} className="block px-4 py-3 text-sm text-white hover:bg-gray-800 flex items-center gap-2">
                <User className="w-4 h-4"/> Profile Settings
              </Link>

              <button onClick={handleLogout} className="w-full px-4 py-3 text-left text-sm text-white hover:bg-red-600 flex items-center gap-2 border-t border-gray-700">
                <LogOut className="w-4 h-4"/> Logout
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Header;
