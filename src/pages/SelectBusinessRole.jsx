import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const SelectBusinessRole = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPlan = location.state?.selectedPlan || 'Basic Plan';
  const [selectedRole, setSelectedRole] = useState(null);

  const roles = [
    { id: 1, name: 'Exporters', icon: '📦', description: 'Showcase products, send RFQs, manage compliance & shipments with AI support.', comingSoon: false },
    { id: 2, name: 'Importers', icon: '🌎', description: 'Find trusted exporters, compare quotes, track logistics & settle payments securely.', comingSoon: true },
    { id: 3, name: 'Transportation Agents', icon: '🚚', description: 'Fleet dashboard, GPS tracking, trip invoicing & customs handover integration.', comingSoon: true },
    { id: 4, name: 'Shipping Agents / Freight Forwarders', icon: '🚢', description: 'Submit freight quotes, schedules, B2/AWB docs & track cargo in real time.', comingSoon: true },
    { id: 5, name: 'Consultants / Documentation Agents', icon: '📝', description: 'Issue valid certificates (COO, Halal, Phyto, insurance) with AI compliance validation.', comingSoon: true },
    { id: 6, name: 'Banks / Trade Finance Providers', icon: '🏦', description: 'Offer LCs, loans, & insurance — AI benchmarks best financing options.', comingSoon: true }
  ];

  const handleSelectRole = (role) => {
    if (role.comingSoon) {
      alert('Coming Soon! This role will be available in the next update.');
      return;
    }
    setSelectedRole(role.name);
    navigate('/verify-membership', {
      state: { selectedPlan, selectedRole: role.name }
    });
  };

  const handleBack = () => navigate(-1);

  return (
    <div className="min-h-screen bg-[#0F2027] text-[#E0E0E0] antialiased selection:bg-cyan-500/20 selection:text-white">
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-3xl" />
      </div>

      {/* Header */}
      <header className="bg-[#1C2E35]/70 backdrop-blur-xl border-b border-white/10 py-4 px-6 flex items-center justify-between relative overflow-hidden">
        <button onClick={handleBack} className="flex items-center gap-2 text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition">
          ◀ Back
        </button>

        <div className="text-center flex-1">
          <h1 className="text-xl font-semibold text-white">Step 1/2: Select Role</h1>
          <p className="text-sm text-cyan-300">Selected Plan: {selectedPlan}</p>
        </div>

        <div className="w-20" />
      </header>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h2 className="text-3xl md:text-4xl font-light tracking-tight text-white mb-8 text-center">
          Select Your{' '}
          <span className="bg-gradient-to-r from-cyan-300 via-white to-sky-400 bg-clip-text text-transparent">
            Business Role
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role) => {
            const isSelected = selectedRole === role.name;
            return (
              <div
                key={role.id}
                className={`group relative rounded-2xl p-6 md:p-8 transition duration-300 bg-[rgba(32,58,67,0.4)] backdrop-blur-xl border shadow-[0_8px_30px_rgba(0,0,0,0.25)] ${isSelected ? 'border-cyan-400/40 ring-1 ring-cyan-400/30' : 'border-white/10'} ${role.comingSoon ? 'opacity-75' : 'cursor-pointer hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]'}`}
              >
                {/* Coming Soon Badge */}
                {role.comingSoon && (
                  <div className="absolute top-4 right-4">
                    <div className="relative rounded-full border border-orange-300/30 bg-orange-400/10 px-3 py-1 text-xs text-orange-200 backdrop-blur overflow-hidden">
                      <span className="relative z-10">Coming Soon</span>
                      <div className="absolute inset-0 shimmer-primary rounded-full" />
                    </div>
                  </div>
                )}

                <div className="flex justify-center mb-6">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center border border-white/10 backdrop-blur transition duration-300 text-3xl ${isSelected ? 'bg-gradient-to-br from-cyan-400/20 to-sky-400/20 text-cyan-300' : 'bg-white/5 text-white/70 group-hover:text-white group-hover:bg-white/10'}`}>
                    {role.icon}
                  </div>
                </div>

                <h3 className="text-lg font-semibold text-white text-center mb-4 min-h-[56px] flex items-center justify-center tracking-wide">{role.name}</h3>
                <div className="mx-auto mb-4 h-px w-16 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <p className="text-white/70 text-sm text-center mb-6 min-h-[72px] leading-relaxed">{role.description}</p>

                {/* Select Role Button (all roles) */}
                <button
                  onClick={() => handleSelectRole(role)}
                  className={`relative w-full py-3 rounded-xl font-semibold text-sm overflow-hidden transition duration-300 shadow-[0_8px_20px_rgba(0,0,0,0.35)] ${role.comingSoon ? 'bg-[#1C2E35]/50 text-white/70 cursor-pointer' : 'bg-sky-500 text-white'}`}
                >
                  <span className="relative z-10">Select Role</span>
                  {!role.comingSoon && <div className="absolute inset-0 shimmer-primary rounded-xl" />}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 px-4 py-10">
        <div className="mx-auto max-w-5xl text-center">
          <div className="flex justify-center gap-4 md:gap-6 mb-6">
            {['🛡️', '✉️', '🌐'].map((emoji, idx) => (
              <div key={idx} className="w-12 h-12 rounded-xl flex items-center justify-center text-white/70 border border-white/10 bg-white/5 hover:bg-white/10 transition text-xl">{emoji}</div>
            ))}
          </div>
          <p className="text-white/60 text-sm mb-4">In Association with AECO | Powered by ESC India</p>
          <div className="flex flex-wrap justify-center gap-6 text-sm mb-4">
            <a href="#terms" className="text-white/60 hover:text-cyan-300">Terms of Service</a>
            <a href="#privacy" className="text-white/60 hover:text-cyan-300">Privacy Policy</a>
            <a href="#contact" className="text-white/60 hover:text-cyan-300">Contact</a>
          </div>
          <p className="text-white/40 text-xs">© 2025 ECOIMS EXIM Gateway. All rights reserved.</p>
        </div>
      </footer>

      {/* Shimmer CSS */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }
        .shimmer-primary {
          background: linear-gradient(
            110deg,
            transparent 25%,
            rgba(255,255,255,0.4) 50%,
            transparent 75%
          );
          animation: shimmer 2.5s ease-in-out infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .shimmer-primary {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default SelectBusinessRole;
