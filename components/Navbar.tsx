
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Menu, X, Dumbbell } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Membership', href: '#membership' },
    { name: 'Trainers', href: '#trainers' },
    { name: 'Contact', href: '#contact' },
  ];

  // Explicitly typing variants to avoid "string is not assignable to AnimationGeneratorType" error
  const menuVariants: Variants = {
    closed: {
      x: '100%',
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
      }
    },
    opened: {
      x: 0,
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 40,
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const linkVariants: Variants = {
    closed: { opacity: 0, x: 20 },
    opened: { opacity: 1, x: 0 }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 w-full z-[60] transition-all duration-500 ${
          scrolled ? 'bg-black/95 backdrop-blur-md py-3 shadow-2xl border-b border-zinc-800/50' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <motion.a 
            href="#home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="bg-red-600 p-1 group-hover:rotate-12 transition-transform duration-300">
              <Dumbbell className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black font-oswald tracking-tighter uppercase italic">
              IRON <span className="text-red-600">PULSE</span>
            </span>
          </motion.a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link, index) => (
              <motion.a
                key={link.name}
                href={link.href}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="relative text-xs font-bold uppercase tracking-[0.2em] text-zinc-300 hover:text-white transition-colors group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-red-600 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
            <motion.button
              whileHover={{ scale: 1.05, backgroundColor: '#dc2626' }}
              whileTap={{ scale: 0.95 }}
              className="bg-red-600 text-white px-7 py-2.5 font-bold uppercase tracking-widest text-xs shadow-lg shadow-red-600/20"
            >
              Join Now
            </motion.button>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)} 
              className="text-white bg-zinc-900/50 p-2 rounded-sm active:bg-red-600 transition-colors"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Modern Slide-out Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[70] md:hidden"
            />
            <motion.div
              variants={menuVariants}
              initial="closed"
              animate="opened"
              exit="closed"
              className="fixed top-0 right-0 h-screen w-[80%] max-w-sm bg-zinc-950 z-[80] md:hidden shadow-2xl border-l border-zinc-800 flex flex-col p-10"
            >
              <div className="flex justify-end mb-12">
                <button onClick={() => setIsOpen(false)} className="text-white p-2 border border-zinc-800 rounded-full hover:bg-zinc-900 transition-colors">
                  <X size={24} />
                </button>
              </div>

              <div className="flex flex-col gap-8">
                {navLinks.map((link) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    variants={linkVariants}
                    onClick={() => setIsOpen(false)}
                    className="text-3xl font-black uppercase tracking-tight font-oswald text-zinc-300 hover:text-red-600 transition-colors flex items-center justify-between group"
                  >
                    {link.name}
                    <span className="h-px bg-zinc-800 flex-grow mx-4 opacity-0 group-hover:opacity-100 transition-opacity"></span>
                    <span className="text-red-600 opacity-0 group-hover:opacity-100 transition-all transform translate-x-2 group-hover:translate-x-0">→</span>
                  </motion.a>
                ))}
              </div>

              <motion.div 
                variants={linkVariants}
                className="mt-auto space-y-8"
              >
                <button className="w-full bg-red-600 text-white py-5 font-black uppercase tracking-widest text-sm shadow-xl shadow-red-600/20">
                  Become A Member
                </button>
                <div className="space-y-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">Contact Info</p>
                  <p className="text-sm font-medium text-zinc-400 font-inter">+91 7358309147</p>
                  <p className="text-sm font-medium text-zinc-400 font-inter">santhoshkumard742@gmail.com</p>
                </div>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
