import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const SelectPlan = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the selected plan from navigation state, default to Basic Plan
  const preSelectedPlan = location.state?.selectedPlan || 'Basic Plan (Free)';
  
  const [selectedPlan, setSelectedPlan] = useState(preSelectedPlan);

  const plans = [
    {
      id: 1,
      name: 'Basic Plan',
      displayName: 'Basic Plan (Free)',
      price: '₹0',
      period: '/ year',
      features: [
        'AECO members only',
        'Limited market insights',
        'Up to 10 buying leads',
        'Basic trade guidance'
      ],
      buttonText: 'Select Plan',
      isSelected: preSelectedPlan.includes('Basic')
    },
    {
      id: 2,
      name: 'Growth Plan',
      displayName: 'Growth Plan',
      price: '₹50,000',
      period: '/ year',
      features: [
        '50+ verified leads',
        'Monthly performance reports',
        'Product-market fit support'
      ],
      buttonText: 'Select Plan',
      isSelected: preSelectedPlan.includes('Growth')
    },
    {
      id: 3,
      name: 'Pro Plan',
      displayName: 'Pro Plan',
      price: '₹100,000',
      period: '/ year',
      features: [
        'Unlimited segmented leads',
        'Weekly strategy reports',
        'Priority support',
        'Dedicated manager'
      ],
      buttonText: 'Select Plan',
      isSelected: preSelectedPlan.includes('Pro')
    }
  ];

  const handleSelectPlan = (plan) => {
    setSelectedPlan(plan.displayName);
  };

  const handleNextStep = () => {
    // Navigate to Select Business Role page
    navigate('/select-role', { state: { selectedPlan } });
  };

  const getSelectedPlanDetails = () => {
    return plans.find(p => selectedPlan.includes(p.name));
  };

  const selectedPlanDetails = getSelectedPlanDetails();

  return (
    <div className="min-h-screen bg-[#0F2027] text-[#E0E0E0] antialiased selection:bg-cyan-500/20 selection:text-white">
      {/* Decorative background gradients */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
          <h1 className="mt-6 text-4xl md:text-5xl font-semibold tracking-tight">
            Select Your
            <span className="bg-gradient-to-r from-cyan-300 via-white to-sky-400 bg-clip-text text-transparent">
              {" "}Perfect Plan
            </span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Choose the perfect plan for your export-import business growth.
          </p>

          <div className="mx-auto mt-8 h-px w-64 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        </div>

        <div
          className="pointer-events-none absolute inset-0 -z-0"
          style={{
            background:
              'linear-gradient(110deg, transparent 0%, rgba(255,255,255,0.08) 20%, transparent 40%)',
            maskImage:
              'radial-gradient(80% 50% at 50% 0%, black 40%, transparent 70%)'
          }}
        />
      </section>

      {/* Choose Your Plan Section */}
      <div className="max-w-6xl mx-auto px-4 py-24 -mt-16">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-light text-white mb-2">
            Choose Your Plan
          </h2>
          <p className="text-white/60 text-sm">
            Select a plan that fits your business needs
          </p>
        </div>

        {/* Plan Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {plans.map((plan) => {
            const isCurrentlySelected = selectedPlan.includes(plan.name);
            
            return (
              <div
                key={plan.id}
                className={[
                  'group relative rounded-2xl p-6 transition-all duration-300',
                  'bg-[rgba(32,58,67,0.4)] backdrop-blur-xl',
                  'border shadow-[0_8px_30px_rgba(0,0,0,0.25)]',
                  'hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]',
                  'before:absolute before:inset-0 before:rounded-2xl before:pointer-events-none',
                  isCurrentlySelected
                    ? 'border-cyan-400/40 ring-1 ring-cyan-400/30 before:bg-gradient-to-br before:from-cyan-400/10 before:to-transparent'
                    : 'border-white/10 before:bg-gradient-to-br before:from-white/5 before:to-transparent'
                ].join(' ')}
                style={{
                  WebkitBackdropFilter: 'blur(10px)',
                  backdropFilter: 'blur(10px)'
                }}
              >
                <div
                  className={[
                    'absolute inset-px rounded-2xl pointer-events-none',
                    isCurrentlySelected
                      ? 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_0_30px_0_rgba(34,211,238,0.15)]'
                      : 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]'
                  ].join(' ')}
                />

                {isCurrentlySelected && (
                  <div className="absolute -top-3 right-4">
                    <div className="relative overflow-hidden rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200 backdrop-blur">
                      Selected
                      <div className="absolute inset-0 shimmer-featured" />
                    </div>
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-semibold tracking-wide text-white mb-3">
                    {plan.name}
                  </h3>
                  <div className="mb-4">
                    <span className={[
                      'text-3xl font-bold tracking-tight',
                      isCurrentlySelected
                        ? 'bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent'
                        : 'text-white'
                    ].join(' ')}>
                      {plan.price}
                    </span>
                    <span className="text-white/50 text-sm ml-1">
                      {plan.period}
                    </span>
                  </div>
                </div>

                <div className="mx-auto mb-6 h-px w-20 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

                <ul className="space-y-2 mb-6 min-h-[120px]">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-white/80 text-sm leading-relaxed">
                      <span className="mr-3 mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-300/30 text-xs">
                        •
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => handleSelectPlan(plan)}
                  className={[
                    'relative w-full py-3 rounded-xl font-semibold text-base overflow-hidden',
                    'transition-all duration-300',
                    'shadow-[0_8px_20px_rgba(0,0,0,0.35)]',
                    'ring-1 ring-white/10',
                    isCurrentlySelected
                      ? 'bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-[#0B1720]'
                      : 'bg-[#1C2E35]/70 hover:bg-[#223943] text-white'
                  ].join(' ')}
                >
                  <span className="relative z-10">{plan.buttonText}</span>
                  <div className={`absolute inset-0 ${isCurrentlySelected ? 'shimmer-primary' : 'shimmer-secondary'}`} />
                </button>

                <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                     style={{
                       background:
                         'radial-gradient(80% 50% at 50% 0%, rgba(34,211,238,0.08), transparent 60%)'
                     }}
                />
              </div>
            );
          })}
        </div>

        {/* Selected Plan Summary */}
        <div className="max-w-4xl mx-auto rounded-2xl p-6 bg-[rgba(32,58,67,0.4)] backdrop-blur-xl border border-cyan-400/20 shadow-[0_8px_30px_rgba(0,0,0,0.25)]"
             style={{ WebkitBackdropFilter: 'blur(10px)', backdropFilter: 'blur(10px)' }}>
          <div className="absolute inset-px rounded-2xl pointer-events-none shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_0_20px_0_rgba(34,211,238,0.1)]" />
          
          <h3 className="text-lg font-semibold text-white mb-4">
            Your Selected Plan: 
            <span className="bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent ml-2">
              {selectedPlanDetails?.name}
            </span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-white/60">Price:</span>
              <div className="font-semibold text-white mt-1">
                {selectedPlanDetails?.price} {selectedPlanDetails?.period}
              </div>
            </div>
            <div>
              <span className="text-white/60">Status:</span>
              <div className="font-semibold text-emerald-400 mt-1">Active</div>
            </div>
            <div>
              <span className="text-white/60">Next:</span>
              <div className="font-semibold text-white mt-1">
                Select your business role to continue
              </div>
            </div>
          </div>
        </div>

        {/* Continue Button */}
        <div className="text-center mt-8">
          <button
            onClick={handleNextStep}
            className="relative px-12 py-4 rounded-xl font-semibold text-[#0B1720] bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 transition-all duration-300 shadow-[0_12px_30px_rgba(14,165,233,0.35)] overflow-hidden"
          >
            <span className="relative z-10">Continue to Next Step →</span>
            <div className="absolute inset-0 shimmer-primary" />
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 px-4 py-10">
        <div className="mx-auto max-w-5xl text-center">
          <div className="flex justify-center gap-4 md:gap-6 mb-6">
            {['📱','📧','🌐'].map((icon, i) => (
              <div
                key={i}
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white/70 border border-white/10 bg-white/5 hover:bg-white/10 hover:text-white transition-colors cursor-pointer backdrop-blur"
              >
                <span className="text-xl">{icon}</span>
              </div>
            ))}
          </div>
          <p className="text-white/60 text-sm mb-4">
            In Association with AECO | Powered by ESC India
          </p>
          <div className="flex flex-wrap justify-center gap-6 text-sm mb-4">
            <a href="#terms" className="text-white/60 hover:text-cyan-300 transition-colors">Terms of Service</a>
            <a href="#privacy" className="text-white/60 hover:text-cyan-300 transition-colors">Privacy Policy</a>
            <a href="#contact" className="text-white/60 hover:text-cyan-300 transition-colors">Contact</a>
          </div>
          <p className="text-white/40 text-xs">© 2025 ECOIMS EXM Gateway. All rights reserved.</p>
        </div>
      </footer>

      {/* Shimmer Styles */}
      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-120%); }
          50% { transform: translateX(-120%); }
          100% { transform: translateX(120%); }
        }
        .shimmer-primary {
          background: linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.4) 50%, transparent 75%);
          animation: shimmer 2.5s ease-in-out infinite;
          pointer-events: none;
          border-radius: inherit;
        }
        .shimmer-secondary {
          background: linear-gradient(110deg, transparent 25%, rgba(255,255,255,0.15) 50%, transparent 75%);
          animation: shimmer 3s ease-in-out infinite;
          pointer-events: none;
          border-radius: inherit;
        }
        .shimmer-featured {
          background: linear-gradient(110deg, transparent 20%, rgba(255,255,255,0.35) 50%, transparent 80%);
          animation: shimmer 2.8s ease-in-out infinite;
          pointer-events: none;
          border-radius: inherit;
        }
        @media (prefers-reduced-motion: reduce) {
          .shimmer-primary,
          .shimmer-secondary,
          .shimmer-featured {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
};

export default SelectPlan;
