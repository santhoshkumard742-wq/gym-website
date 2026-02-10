
import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Trophy, Users, Zap } from 'lucide-react';

const About: React.FC = () => {
  const stats = [
    { icon: <ShieldCheck className="w-8 h-8 text-red-600" />, title: 'Certified Trainers', count: '50+' },
    { icon: <Users className="w-8 h-8 text-red-600" />, title: 'Happy Members', count: '2k+' },
    { icon: <Trophy className="w-8 h-8 text-red-600" />, title: 'Success Stories', count: '1k+' },
    { icon: <Zap className="w-8 h-8 text-red-600" />, title: 'Programs', count: '20+' },
  ];

  return (
    <section id="about" className="py-24 bg-zinc-950">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative z-10 overflow-hidden border-8 border-red-600">
              <img 
                src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop" 
                alt="Gym Interior" 
                className="w-full h-[500px] object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            {/* Background design elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-red-600/10 -z-0"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 border-2 border-red-600/30 -z-0"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">About Iron Pulse</h2>
            <h3 className="text-4xl md:text-5xl font-bold uppercase font-oswald mb-6 leading-tight">
              We Are the <span className="text-red-600">Heartbeat</span> of Local Fitness
            </h3>
            <p className="text-zinc-400 mb-8 leading-relaxed">
              Founded in 2010, Iron Pulse Gym started as a small basement training facility and grew into the region's premier fitness hub. Our philosophy is simple: discipline, consistency, and hard work.
            </p>
            <p className="text-zinc-400 mb-10 leading-relaxed">
              We provide more than just equipment; we provide an environment that fosters growth and supports your journey toward a stronger, healthier version of yourself.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5 }}
                  className="bg-zinc-900 p-6 border-l-4 border-red-600"
                >
                  <div className="mb-4">{stat.icon}</div>
                  <h4 className="text-3xl font-bold font-oswald text-white mb-1">{stat.count}</h4>
                  <p className="text-zinc-500 text-xs uppercase tracking-widest font-bold">{stat.title}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
