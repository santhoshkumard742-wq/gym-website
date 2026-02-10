
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';

const Membership: React.FC = () => {
  const plans = [
    {
      name: "Basic",
      price: "29",
      features: ["Access to Gym", "Cardio Area", "Standard Equipment", "Lockers & Showers", "Free Water"],
      isPopular: false
    },
    {
      name: "Pro",
      price: "59",
      features: ["Everything in Basic", "Personal Training (2/mo)", "Group Classes", "Fitness Assessment", "Nutrition Plan"],
      isPopular: true
    },
    {
      name: "Elite",
      price: "99",
      features: ["Everything in Pro", "Unlimited PT", "Guest Passes", "VIP Lounge", "Physical Therapy", "Full Spa Access"],
      isPopular: false
    }
  ];

  return (
    <section id="membership" className="py-24 bg-zinc-950 relative overflow-hidden">
      {/* Decorative Text background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] font-bold text-white/[0.02] uppercase pointer-events-none select-none font-oswald hidden lg:block">
        PRICING
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm mb-4"
          >
            Pricing Plans
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold uppercase font-oswald"
          >
            Pick Your <span className="text-red-600">Intensity</span>
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
          {plans.map((plan, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className={`relative p-10 flex flex-col border transition-colors duration-500 ${
                plan.isPopular 
                ? 'bg-zinc-900 border-red-600 shadow-[0_0_50px_rgba(220,38,38,0.2)] scale-105 z-10' 
                : 'bg-zinc-950 border-zinc-800'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold uppercase tracking-widest px-4 py-1">
                  Most Popular
                </div>
              )}
              
              <h4 className="text-2xl font-bold uppercase font-oswald mb-2">{plan.name}</h4>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl md:text-5xl font-bold font-oswald text-red-600">${plan.price}</span>
                <span className="text-zinc-500 uppercase font-bold text-xs">/ month</span>
              </div>

              <ul className="flex-grow space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-center gap-3 text-zinc-400 text-sm">
                    <CheckCircle2 className="text-red-600 flex-shrink-0" size={18} />
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 font-bold uppercase tracking-widest text-sm transition-colors ${
                  plan.isPopular 
                  ? 'bg-red-600 text-white hover:bg-red-700' 
                  : 'bg-transparent border-2 border-zinc-800 hover:border-red-600 text-white'
                }`}
              >
                Choose Plan
              </motion.button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Membership;
