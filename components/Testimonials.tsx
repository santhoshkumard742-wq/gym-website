
import React from 'react';
import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      name: "Michael Rodriquez",
      role: "Professional Athlete",
      image: "https://picsum.photos/seed/mike/200/200",
      text: "Iron Pulse transformed my approach to training. The community and the equipment are top-tier. I've broken all my personal records here.",
      stars: 5
    },
    {
      name: "Jessica Lee",
      role: "Fitness Enthusiast",
      image: "https://picsum.photos/seed/jess/200/200",
      text: "I was intimidated to start lifting, but the trainers here made me feel right at home. I've lost 30lbs and gained a massive amount of confidence.",
      stars: 5
    },
    {
      name: "David Chen",
      role: "Tech Professional",
      image: "https://picsum.photos/seed/david/200/200",
      text: "The Pro membership is worth every penny. The personal training sessions are tailored to my desk-job physique issues. Feeling better than ever!",
      stars: 4
    }
  ];

  return (
    <section className="py-24 bg-zinc-950 border-y border-zinc-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-red-600 font-bold uppercase tracking-[0.3em] text-sm mb-4"
          >
            Success Stories
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-bold uppercase font-oswald"
          >
            Real Results From <span className="text-red-600">Members</span>
          </motion.h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-zinc-900 p-10 relative group border-b-4 border-transparent hover:border-red-600 transition-all duration-300"
            >
              <div className="absolute top-10 right-10 text-zinc-800 group-hover:text-red-600/20 transition-colors">
                <Quote size={80} />
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.stars)].map((_, i) => (
                  <Star key={i} size={16} className="text-red-600 fill-red-600" />
                ))}
              </div>

              <p className="text-zinc-400 mb-8 italic relative z-10">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name} 
                  className="w-14 h-14 rounded-full grayscale border-2 border-zinc-800 group-hover:border-red-600 transition-all"
                />
                <div>
                  <h4 className="font-bold font-oswald uppercase text-lg">{testimonial.name}</h4>
                  <p className="text-red-600 text-xs font-bold uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
