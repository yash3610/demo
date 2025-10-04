import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaCheckCircle, FaShieldAlt, FaEnvelope, FaGlobe } from 'react-icons/fa';

const SetupComplete = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPlan = location.state?.selectedPlan || 'Basic Plan';
  const selectedRole = location.state?.selectedRole || 'Exporters';
  const userData = location.state?.userData || {};

  const handleBack = () => navigate(-1);
  const handleEnterDashboard = () =>
    navigate('/profilecompletion', { state: { selectedPlan, selectedRole, userData } });
  const handleGoToHome = () => navigate('/');

  return (
    <div className="min-h-screen bg-[#0F2027] text-[#E0E0E0] antialiased flex flex-col">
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

      {/* Success Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-3xl w-full bg-[rgba(32,58,67,0.6)] backdrop-blur-xl rounded-3xl border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)] p-12 text-center relative overflow-hidden">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 bg-green-600/20 rounded-full flex items-center justify-center">
              <FaCheckCircle className="text-5xl text-green-400" />
            </div>
          </div>
          <h2 className="text-4xl font-semibold text-white mb-6">Welcome to EXIM Gateway!</h2>
          <div className="bg-green-50/20 border border-green-200 rounded-2xl p-6 mb-6 text-left text-white/90">
            <div className="flex justify-between mb-2">
              <span className="font-medium">Plan:</span>
              <span className="font-semibold">{selectedPlan}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span className="font-medium">Role:</span>
              <span className="font-semibold">{selectedRole}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Membership ID:</span>
              <span className="font-semibold">
                {userData.membershipId || 'AECCI/1234DEMO/24-25'}
              </span>
            </div>
          </div>
          <p className="text-white/70 mb-8 text-lg">
            Your dashboard is ready. Manage your export business now.
          </p>

          {/* Enter Dashboard Button */}
          <button
            onClick={handleEnterDashboard}
            className="relative mx-auto flex items-center justify-center w-2/3 py-3 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 text-[#0B1720] font-semibold transition shadow-xl overflow-hidden"
          >
            <span className="relative z-10 text-lg">Enter Dashboard</span>
            <div className="absolute inset-0 shimmer-primary" />
          </button>

          {/* Go to Home Button */}
          <button
            onClick={handleGoToHome}
            className="mt-5 w-2/3 mx-auto bg-white/10 hover:bg-white/20 text-white font-semibold py-3 rounded-full transition"
          >
            Go to Home
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1C2E35]/70 backdrop-blur-xl border-t border-white/10 py-10 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex justify-center gap-6 mb-6">
            {[FaShieldAlt, FaEnvelope, FaGlobe].map((Icon, i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white/70 border border-white/10 bg-white/5 hover:bg-white/10 transition"
              >
                <Icon className="text-xl" />
              </div>
            ))}
          </div>
          <p className="text-white/60 text-sm mb-4">
            In Association with AECCI | Powered by EGC India
          </p>
          <div className="flex justify-center gap-6 text-sm mb-4">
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
        }
      `}</style>
    </div>
  );
};

export default SetupComplete;
