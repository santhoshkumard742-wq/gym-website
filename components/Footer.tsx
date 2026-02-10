
import React from 'react';
import { Dumbbell, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <Dumbbell className="text-red-600 w-8 h-8" />
              <span className="text-2xl font-bold font-oswald tracking-tighter uppercase">
                Iron <span className="text-red-600">Pulse</span>
              </span>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Iron Pulse Gym is more than just a place to sweat. It's a sanctuary for those who strive for excellence and push beyond their boundaries.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-red-600 hover:text-white transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-red-600 hover:text-white transition-all"><Twitter size={18} /></a>
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-red-600 hover:text-white transition-all"><Facebook size={18} /></a>
              <a href="#" className="w-10 h-10 bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-red-600 hover:text-white transition-all"><Youtube size={18} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-xl font-bold font-oswald uppercase mb-8">Programs</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-red-600 transition-colors">Strength Training</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">CrossFit Coaching</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Yoga & Mobility</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Personal Training</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Nutrition Plans</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold font-oswald uppercase mb-8">Support</h4>
            <ul className="space-y-4 text-zinc-500 text-sm">
              <li><a href="#" className="hover:text-red-600 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Terms of Use</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Member Support</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Facility Rental</a></li>
              <li><a href="#" className="hover:text-red-600 transition-colors">Sponsorships</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xl font-bold font-oswald uppercase mb-8">Newsletter</h4>
            <p className="text-zinc-500 text-sm mb-6">Subscribe to get fitness tips and exclusive member offers.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-zinc-900 border border-zinc-800 px-4 py-3 text-sm focus:outline-none focus:border-red-600 flex-grow"
              />
              <button className="bg-red-600 text-white px-4 py-3 hover:bg-red-700 transition-colors">
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="pt-10 border-t border-zinc-900 text-center text-zinc-600 text-xs font-bold uppercase tracking-widest">
          <p>© {new Date().getFullYear()} Iron Pulse Gym. All Rights Reserved. Built for Excellence.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
