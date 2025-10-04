import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaShieldAlt, FaEnvelope, FaGlobe } from 'react-icons/fa';

const VerifyMembership = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPlan = location.state?.selectedPlan || 'Basic Plan';
  const selectedRole = location.state?.selectedRole || 'Exporters';
  const [membershipChoice, setMembershipChoice] = useState(null);

  const handleBack = () => navigate(-1);
  const handleYesClick = () => {
    setMembershipChoice('yes');
    navigate('/complete-setup', {
      state: { selectedPlan, selectedRole, hasMembership: true }
    });
  };
  const handleNoClick = () => {
    setMembershipChoice('no');
    alert('Redirecting to complete membership registration');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0F2027] text-[#E0E0E0] antialiased selection:bg-cyan-500/20 selection:text-white">
      {/* Header */}
      <header className="bg-[#1C2E35]/70 backdrop-blur-xl border-b border-white/10 py-4 px-6 flex items-center justify-between">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-white/80 hover:text-white hover:bg-white/10 px-3 py-2 rounded-lg transition"
        >
          <FaArrowLeft className="text-lg" />
          <span className="font-medium">Back</span>
        </button>
        <div className="text-center">
          <h1 className="text-xl font-semibold">Step 2/2: Verify Membership</h1>
          <p className="text-sm text-cyan-300">
            Role: {selectedRole} | Plan: {selectedPlan}
          </p>
        </div>
        <div className="w-20" />
      </header>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12">
        <h2 className="text-3xl md:text-4xl font-semibold text-white text-center mb-12">
          Do you have an active AECCI Membership ID?
        </h2>

        {/* Yes/No Buttons with shimmer */}
        <div className="flex justify-center gap-6 mb-12">
          <button
            onClick={handleYesClick}
            className={`relative px-16 py-4 rounded-full text-lg font-semibold transition transform overflow-hidden ${
              membershipChoice === 'yes'
                ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-[#0B1720] shadow-lg scale-105'
                : 'bg-[#1C2E35]/70 text-white hover:bg-[#223943]'
            }`}
          >
            <span className="relative z-10">Yes</span>
            <div className="absolute inset-0 shimmer-primary" />
          </button>
          <button
            onClick={handleNoClick}
            className={`relative px-16 py-4 rounded-full text-lg font-semibold transition transform overflow-hidden ${
              membershipChoice === 'no'
                ? 'bg-gradient-to-r from-cyan-500 to-sky-500 text-[#0B1720] shadow-lg scale-105'
                : 'bg-[#1C2E35]/70 text-white hover:bg-[#223943]'
            }`}
          >
            <span className="relative z-10">No</span>
            <div className="absolute inset-0 shimmer-primary" />
          </button>
        </div>

        {/* Info Cards with shimmer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl w-full">
          <div className="relative rounded-2xl p-8 text-center bg-[rgba(32,58,67,0.4)] backdrop-blur-xl border border-cyan-400/20 shadow-lg overflow-hidden">
            <h3 className="text-lg font-semibold text-cyan-300 mb-3">If Yes:</h3>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              Enter your AECCI Membership ID to activate your plan instantly.
            </p>
            <div className="absolute inset-0 shimmer-secondary" />
          </div>
          <div className="relative rounded-2xl p-8 text-center bg-[rgba(32,58,67,0.4)] backdrop-blur-xl border border-yellow-400/20 shadow-lg overflow-hidden">
            <h3 className="text-lg font-semibold text-yellow-300 mb-3">If No:</h3>
            <p className="text-yellow-200 text-sm leading-relaxed mb-4">
              Complete membership registration to get started with EXIM Gateway.
            </p>
            <div className="absolute inset-0 shimmer-secondary" />
          </div>
        </div>

        <p className="text-white/60 text-sm mt-8">
          Need help?{' '}
          <a href="#contact" className="text-cyan-300 hover:underline font-medium">
            Contact Support
          </a>
        </p>
      </div>

      {/* Footer */}
      <footer className="bg-[#1C2E35]/70 backdrop-blur-xl border-t border-white/10 py-10 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="flex justify-center gap-4 md:gap-6 mb-6">
            {[FaShieldAlt, FaEnvelope, FaGlobe].map((Icon, i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white/70 border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition"
              >
                <Icon className="text-xl" />
              </div>
            ))}
          </div>
          <p className="text-white/60 text-sm mb-4">
            In Association with AECCI | Powered by EGC India
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm mb-4">
            <a href="#terms" className="text-white/60 hover:text-cyan-300">
              Terms of Service
            </a>
            <a href="#privacy" className="text-white/60 hover:text-cyan-300">
              Privacy Policy
            </a>
            <a href="#contact" className="text-white/60 hover:text-cyan-300">
              Contact
            </a>
          </div>
          <p className="text-white/40 text-xs">© 2025 ECOIMS EXIM Gateway. All rights reserved.</p>
        </div>
      </footer>

      {/* Shimmer Keyframes */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-120%); }
          50% { transform: translateX(-120%); }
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
          pointer-events: none;
          border-radius: inherit;
        }
        .shimmer-secondary {
          background: linear-gradient(
            110deg,
            transparent 25%,
            rgba(255,255,255,0.15) 50%,
            transparent 75%
          );
          animation: shimmer 3s ease-in-out infinite;
          pointer-events: none;
          border-radius: inherit;
        }
        @media (prefers-reduced-motion: reduce) {
          .shimmer-primary,
          .shimmer-secondary {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default VerifyMembership;
