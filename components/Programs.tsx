
import React from 'react';
import { motion } from 'framer-motion';
import { Dumbbell, Heart, Timer, Target, UserCheck, Flame } from 'lucide-react';

const Programs: React.FC = () => {
  const programs = [
    {
      icon: <Dumbbell size={32} />,
      title: "Strength Training",
      text: "Build muscle and increase power with our heavy lifting and functional strength sessions.",
      image: "https://images.unsplash.com/photo-1534367507873-d2d7e24c797f?q=80&w=600&auto=format&fit=crop"
    },
    {
      icon: <Heart size={32} />,
      title: "Cardio Training",
      text: "Improve heart health and endurance with high-intensity cardio exercises.",
      image: "https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=600&auto=format&fit=crop"
    },
    {
      icon: <Timer size={32} />,
      title: "CrossFit",
      text: "Varied functional movements performed at high intensity to test your limits.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bc35e5?q=80&w=600&auto=format&fit=crop"
    },
    {
      icon: <Flame size={32} />,
      title: "Weight Loss",
      text: "Targeted fat burning programs combined with nutritional guidance for rapid results.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop"
    },
    {
      icon: <UserCheck size={32} />,
      title: "Personal Training",
      text: "One-on-one sessions tailored specifically to your individual goals and level.",
      image: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=600&auto=format&fit=crop"
    },
    {
      icon: <Target size={32} />,
      title: "Yoga & Mobility",
      text: "Enhance flexibility, balance, and mental clarity with expert-led mobility classes.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=600&auto=format&fit=crop"
    }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="programs" className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm mb-4"
          >
            Our Expertise
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold uppercase font-oswald"
          >
            What We <span className="text-red-600">Offer</span>
          </motion.h3>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {programs.map((prog, idx) => (
            <motion.div 
              key={idx}
              variants={item}
              whileHover={{ scale: 1.02 }}
              className="group relative h-[400px] overflow-hidden bg-zinc-900 border border-zinc-800"
            >
              {/* Background Image */}
              <div className="absolute inset-0 z-0">
                <img 
                  src={prog.image} 
                  alt={prog.title} 
                  className="w-full h-full object-cover opacity-30 group-hover:opacity-60 transition-opacity duration-500 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8">
                <div className="bg-red-600 w-16 h-16 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  {prog.icon}
                </div>
                <h4 className="text-2xl font-bold font-oswald uppercase mb-4 tracking-tight group-hover:text-red-500 transition-colors">
                  {prog.title}
                </h4>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">
                  {prog.text}
                </p>
                <button className="text-white text-xs font-bold uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all">
                  Read More <span className="text-red-600 text-lg">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Programs;
