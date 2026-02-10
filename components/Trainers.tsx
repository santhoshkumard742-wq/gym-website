
import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Twitter, Facebook } from 'lucide-react';

const Trainers: React.FC = () => {
  const trainers = [
    {
      name: "Marcus Iron",
      role: "Bodybuilding Expert",
      image: "https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Sarah Strong",
      role: "CrossFit Coach",
      image: "https://images.unsplash.com/photo-1548690312-e3b507d17a47?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Jake Power",
      role: "Powerlifting Specialist",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop"
    },
    {
      name: "Elena Swift",
      role: "HIIT & Cardio Coach",
      image: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=600&auto=format&fit=crop"
    }
  ];

  return (
    <section id="trainers" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm mb-4"
          >
            Meet the Team
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold uppercase font-oswald"
          >
            Elite <span className="text-red-600">Trainers</span>
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map((trainer, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15 }}
              className="group"
            >
              <div className="relative overflow-hidden mb-6 aspect-[3/4]">
                <img 
                  src={trainer.image} 
                  alt={trainer.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-100 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-red-600/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-8">
                  <div className="flex gap-4">
                    <motion.div whileHover={{ scale: 1.2 }} className="bg-white p-2 rounded-full text-red-600 cursor-pointer">
                      <Instagram size={20} />
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.2 }} className="bg-white p-2 rounded-full text-red-600 cursor-pointer">
                      <Twitter size={20} />
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.2 }} className="bg-white p-2 rounded-full text-red-600 cursor-pointer">
                      <Facebook size={20} />
                    </motion.div>
                  </div>
                </div>
              </div>
              <div className="text-center">
                <h4 className="text-2xl font-bold uppercase font-oswald tracking-tight mb-1">{trainer.name}</h4>
                <p className="text-red-600 text-xs font-bold uppercase tracking-widest">{trainer.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trainers;
