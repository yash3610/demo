import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaShieldAlt, FaEnvelope, FaGlobe } from 'react-icons/fa';

const CompleteSetup = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const selectedPlan = location.state?.selectedPlan || 'Basic Plan';
  const selectedRole = location.state?.selectedRole || 'Exporters';
  const isPaidPlan =
    selectedPlan.includes('Growth') || selectedPlan.includes('Pro');

  const getPlanAmount = () => {
    if (selectedPlan.includes('Pro')) return '₹100,000';
    if (selectedPlan.includes('Growth')) return '₹50,000';
    return '₹0';
  };

  const [formData, setFormData] = useState({
    fullName: '',
    companyName: '',
    email: '',
    phoneNumber: '',
    membershipId: '',
    gstPan: '',
    paymentMethod: 'UPI',
    agreeTerms: false
  });
  const [errors, setErrors] = useState({});

  const handleBack = () => navigate(-1);
  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.companyName.trim())
      newErrors.companyName = 'Company name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = 'Email is invalid';
    if (!formData.phoneNumber.trim())
      newErrors.phoneNumber = 'Phone number is required';
    else if (!/^\d{10}$/.test(formData.phoneNumber.replace(/\D/g, '')))
      newErrors.phoneNumber = 'Must be 10 digits';
    if (!formData.membershipId.trim())
      newErrors.membershipId = 'Membership ID is required';
    if (isPaidPlan) {
      if (!formData.gstPan.trim()) newErrors.gstPan = 'GST/PAN is required';
      if (!formData.agreeTerms)
        newErrors.agreeTerms = 'You must agree to terms';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateForm()) {
      navigate('/setup-complete', {
        state: { selectedPlan, selectedRole, userData: formData }
      });
    }
  };

  const getButtonText = () => {
    if (isPaidPlan) return `Pay ${getPlanAmount()} & Activate`;
    return 'Activate Free Plan';
  };

  const getButtonColor = () => {
    if (isPaidPlan)
      return 'from-yellow-500 to-yellow-400 hover:from-yellow-600 hover:to-yellow-500';
    return 'from-green-600 to-green-500 hover:from-green-700 hover:to-green-600';
  };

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
            Plan: {selectedPlan} | Role: {selectedRole}
          </p>
        </div>
        <div className="w-20" />
      </header>

      {/* Form Container */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="max-w-2xl w-full bg-[rgba(32,58,67,0.6)] backdrop-blur-xl rounded-2xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.5)] p-8 md:p-12">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name & Company */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="fullName" className="block text-sm mb-2">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  placeholder="Your full name"
                  className={`w-full px-4 py-3 rounded-lg bg-[#0F2027] border ${
                    errors.fullName ? 'border-red-500' : 'border-white/20'
                  } focus:outline-none focus:ring-2 focus:ring-cyan-400 transition`}
                />
                {errors.fullName && (
                  <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
                )}
              </div>
              <div>
                <label htmlFor="companyName" className="block text-sm mb-2">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="companyName"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleInputChange}
                  placeholder="Your company name"
                  className={`w-full px-4 py-3 rounded-lg bg-[#0F2027] border ${
                    errors.companyName ? 'border-red-500' : 'border-white/20'
                  } focus:outline-none focus:ring-2 focus:ring-cyan-400 transition`}
                />
                {errors.companyName && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.companyName}
                  </p>
                )}
              </div>
            </div>

            {/* Email & Phone */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="email" className="block text-sm mb-2">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  className={`w-full px-4 py-3 rounded-lg bg-[#0F2027] border ${
                    errors.email ? 'border-red-500' : 'border-white/20'
                  } focus:outline-none focus:ring-2 focus:ring-cyan-400 transition`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="phoneNumber" className="block text-sm mb-2">
                  Phone Number <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  id="phoneNumber"
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  placeholder="10-digit number"
                  className={`w-full px-4 py-3 rounded-lg bg-[#0F2027] border ${
                    errors.phoneNumber ? 'border-red-500' : 'border-white/20'
                  } focus:outline-none focus:ring-2 focus:ring-cyan-400 transition`}
                />
                {errors.phoneNumber && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.phoneNumber}
                  </p>
                )}
              </div>
            </div>

            {/* Membership ID */}
            <div>
              <label htmlFor="membershipId" className="block text-sm mb-2">
                AECCI Membership ID <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="membershipId"
                name="membershipId"
                value={formData.membershipId}
                onChange={handleInputChange}
                placeholder="AECCI/1234EX/24-25"
                className={`w-full px-4 py-3 rounded-lg bg-[#0F2027] border ${
                  errors.membershipId ? 'border-red-500' : 'border-white/20'
                } focus:outline-none focus:ring-2 focus:ring-cyan-400 transition`}
              />
              {errors.membershipId && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.membershipId}
                </p>
              )}
            </div>

            {/* Paid Plan Extras */}
            {isPaidPlan && (
              <>
                <div>
                  <label htmlFor="gstPan" className="block text-sm mb-2">
                    GST/PAN <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="gstPan"
                    name="gstPan"
                    value={formData.gstPan}
                    onChange={handleInputChange}
                    placeholder="Enter GSTIN or PAN"
                    className={`w-full px-4 py-3 rounded-lg bg-[#0F2027] border ${
                      errors.gstPan ? 'border-red-500' : 'border-white/20'
                    } focus:outline-none focus:ring-2 focus:ring-cyan-400 transition`}
                  />
                  {errors.gstPan && (
                    <p className="text-red-500 text-xs mt-1">{errors.gstPan}</p>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="agreeTerms"
                    name="agreeTerms"
                    checked={formData.agreeTerms}
                    onChange={handleInputChange}
                    className="w-4 h-4 text-cyan-400 bg-[#0F2027] border border-white/20 rounded focus:ring-cyan-400"
                  />
                  <label htmlFor="agreeTerms" className="text-sm">
                    I agree to the{' '}
                    <a href="#terms" className="text-cyan-300 underline">
                      Terms & Conditions
                    </a>{' '}
                    <span className="text-red-500">*</span>
                  </label>
                </div>
                {errors.agreeTerms && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.agreeTerms}
                  </p>
                )}
              </>
            )}

            {/* Submit */}
            <button
              type="submit"
              className={`w-full py-4 rounded-full font-semibold text-[#0B1720] bg-gradient-to-r ${getButtonColor()} transition shadow-lg overflow-hidden relative`}
            >
              <span className="relative z-10">{getButtonText()}</span>
              <div className="absolute inset-0 shimmer-primary" />
            </button>
          </form>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#1C2E35]/70 backdrop-blur-xl border-t border-white/10 py-10 px-4 text-center">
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
        <div className="flex justify-center gap-6 mb-4 text-sm">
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

export default CompleteSetup;
