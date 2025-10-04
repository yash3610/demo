import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const PricingPlans = () => {
  const navigate = useNavigate();

  const [plans] = useState([
    {
      id: 1,
      name: 'Basic Plan (Free)',
      price: '₹0',
      period: '/ year',
      featured: false,
      features: [
        'AECO members only',
        'Limited tracker insights',
        'Up to 10 tracking leads',
        'No support',
        'No reports',
        'Basic help guidance',
        'No dedicated manager'
      ]
    },
    {
      id: 2,
      name: 'Growth Plan',
      price: '₹50,000',
      period: '/ year',
      featured: true,
      features: [
        'AECO members only',
        'Detailed market report (added features)',
        '500+ verified leads with details',
        'Email & WhatsApp support',
        'Monthly performance report',
        'Product visual fit & documentation support',
        'No dedicated manager'
      ]
    },
    {
      id: 3,
      name: 'Pro Plan',
      price: '₹100,000',
      period: '/ year',
      featured: false,
      features: [
        'AECO members only',
        'Unlimited verified & segmented leads',
        'Priority Email, WhatsApp & AI call support',
        'Weekly reports & strategy consultations',
        'Full access to all services',
        'Dedicated Manager included'
      ]
    }
  ]);

  const handleChoosePlan = (planName) => {
    navigate('/select-plan', { state: { selectedPlan: planName } });
  };

  return (
    <div className="min-h-screen bg-[#0F2027] text-[#E0E0E0] antialiased selection:bg-cyan-500/20 selection:text-white">
      {/* Decorative background gradients for premium depth */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -bottom-24 -right-24 h-[28rem] w-[28rem] rounded-full bg-sky-500/10 blur-3xl" />
      </div>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-20 text-center">
         

            <h1 className="mt-6 text-4xl md:text-6xl font-extrabold tracking-tight">
              Choose the Right Plan for
              <br />
              <span className="bg-gradient-to-r from-cyan-300 via-white to-sky-400 bg-clip-text text-transparent">
                Your Business Growth
              </span>
            </h1>


          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Transparent pricing with enterprise-grade polish. Minimal, modern, and focused on outcomes.
          </p>

          {/* Subtle shimmer bar */}
          <div className="mx-auto mt-8 h-px w-64 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
        </div>

        {/* Shimmer highlight sweep */}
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

      {/* Plans Header */}
      <div className="text-center mt-4 mb-10 px-4">
        <h2 className="text-2xl md:text-3xl font-light text-white">
          Our Plans
        </h2>
        <p className="mt-2 text-white/60 text-sm">
          Scale confidently with a plan tailored to your stage.
        </p>
      </div>

      {/* Plans Container */}
      <div className="max-w-6xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={[
                'group relative rounded-2xl p-6 md:p-7',
                'bg-[rgba(32,58,67,0.4)] backdrop-blur-xl',
                'border border-white/10',
                'shadow-[0_8px_30px_rgba(0,0,0,0.25)]',
                'transition-all duration-300',
                'hover:-translate-y-1.5 hover:shadow-[0_20px_60px_rgba(0,0,0,0.35)]',
                'before:absolute before:inset-0 before:rounded-2xl before:pointer-events-none',
                plan.featured
                  ? 'ring-1 ring-cyan-400/30 before:bg-gradient-to-br before:from-cyan-400/10 before:to-transparent'
                  : 'before:bg-gradient-to-br before:from-white/5 before:to-transparent'
              ].join(' ')}
              style={{
                WebkitBackdropFilter: 'blur(10px)',
                backdropFilter: 'blur(10px)'
              }}
            >
              {/* Glow accent edge */}
              <div
                className={[
                  'absolute inset-px rounded-2xl pointer-events-none',
                  plan.featured
                    ? 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06),0_0_30px_0_rgba(34,211,238,0.15)]'
                    : 'shadow-[inset_0_0_0_1px_rgba(255,255,255,0.06)]'
                ].join(' ')}
              />

              {/* Featured badge with shimmer */}
              {plan.featured && (
                <div className="absolute -top-3 right-4">
                  <div className="relative overflow-hidden rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-200 backdrop-blur">
                    Featured
                    <div className="absolute inset-0 shimmer-featured" />
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-6">
                <h3 className="text-lg font-semibold tracking-wide text-white">
                  {plan.name}
                </h3>
                <div className="mt-2 mb-1">
                  <span
                    className={[
                      'text-4xl font-bold tracking-tight',
                      plan.featured
                        ? 'bg-gradient-to-r from-cyan-300 to-sky-400 bg-clip-text text-transparent'
                        : 'text-white'
                    ].join(' ')}
                  >
                    {plan.price}
                  </span>
                  <span className="text-white/50 text-sm ml-1">
                    {plan.period}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="mx-auto mb-6 h-px w-24 bg-gradient-to-r from-transparent via-white/20 to-transparent" />

              {/* Plan Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li
                    key={index}
                    className="flex items-start text-white/80 text-sm leading-relaxed"
                  >
                    <span className="mr-3 mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-300/30">
                      ✓
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* Choose Button with shimmer accent */}
              <button
                onClick={() => handleChoosePlan(plan.name)}
                className={[
                  'relative w-full py-3.5 rounded-xl font-semibold text-base overflow-hidden',
                  'transition-all duration-300',
                  'shadow-[0_8px_20px_rgba(0,0,0,0.35)]',
                  'ring-1 ring-white/10',
                  plan.featured
                    ? 'bg-gradient-to-r from-cyan-500 to-sky-500 hover:from-cyan-400 hover:to-sky-400 text-[#0B1720]'
                    : 'bg-[#1C2E35]/70 hover:bg-[#223943] text-white'
                ].join(' ')}
              >
                <span className="relative z-10">Choose Plan</span>
                <div className={`absolute inset-0 ${plan.featured ? 'shimmer-primary' : 'shimmer-secondary'}`} />
              </button>

              {/* Subtle 3D tilt on hover */}
              <div className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                   style={{
                     background:
                       'radial-gradient(80% 50% at 50% 0%, rgba(34,211,238,0.08), transparent 60%)'
                   }}
              />
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 py-16 text-center rounded-3xl border border-white/10 bg-[#1C2E35]/70 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
          <h2 className="text-2xl md:text-4xl font-light mb-6">
            Ready to Scale Your Global Trade?
          </h2>
          <p className="mx-auto max-w-2xl text-white/60 mb-10">
            Start free, upgrade when you see value. Enterprise polish without enterprise friction.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="relative px-6 md:px-8 py-3.5 rounded-xl font-semibold text-[#0B1720] bg-gradient-to-r from-cyan-400 to-sky-400 hover:from-cyan-300 hover:to-sky-300 transition-all duration-300 shadow-[0_12px_30px_rgba(14,165,233,0.35)] overflow-hidden">
              <span className="relative z-10">Get Started Free</span>
              <div className="absolute inset-0 shimmer-primary" />
            </button>

            <button className="relative px-6 md:px-8 py-3.5 rounded-xl font-semibold text-white border border-white/20 hover:border-cyan-300/40 bg-white/5 hover:bg-white/10 backdrop-blur transition-all duration-300 overflow-hidden">
              <span className="relative z-10">Upgrade to Growth Plan</span>
              <div className="absolute inset-0 shimmer-secondary" />
            </button>

            <button className="relative px-6 md:px-8 py-3.5 rounded-xl font-semibold text-white border border-white/20 hover:border-cyan-300/40 bg-white/5 hover:bg-white/10 backdrop-blur transition-all duration-300 overflow-hidden">
              <span className="relative z-10">Book A Demo</span>
              <div className="absolute inset-0 shimmer-secondary" />
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-12 px-4 py-10">
        <div className="mx-auto max-w-5xl text-center">
          {/* Footer Icons */}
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

          {/* Footer Text */}
          <p className="text-white/60 text-sm mb-4">
            In Association with AECO | Powered by EIC India
          </p>

          {/* Footer Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <a href="#terms" className="text-white/60 hover:text-cyan-300 transition-colors">
              Terms of Service
            </a>
            <a href="#privacy" className="text-white/60 hover:text-cyan-300 transition-colors">
              Privacy Policy
            </a>
            <a href="#contact" className="text-white/60 hover:text-cyan-300 transition-colors">
              Contact
            </a>
          </div>
        </div>
      </footer>

      {/* Enhanced Keyframes and Shimmer Classes */}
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
            rgba(255, 255, 255, 0.4) 50%,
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
            rgba(255, 255, 255, 0.15) 50%,
            transparent 75%
          );
          animation: shimmer 3s ease-in-out infinite;
          pointer-events: none;
          border-radius: inherit;
        }

        .shimmer-featured {
          background: linear-gradient(
            110deg,
            transparent 20%,
            rgba(255, 255, 255, 0.35) 50%,
            transparent 80%
          );
          animation: shimmer 2.8s ease-in-out infinite;
          pointer-events: none;
          border-radius: inherit;
        }

        /* Reduce animation for users who prefer reduced motion */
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

export default PricingPlans;
