import React, { useState } from "react";
import { Instagram, Facebook, Twitter as TikTok, Send, Heart } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.success) {
        setSubscribed(true);
        setEmail("");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <footer className="bg-zinc-950 pt-24 pb-12 border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-4 gap-16 mb-20">
          <div className="lg:col-span-1">
            <a href="#" className="text-4xl font-display text-brand-red mb-8 inline-block">
              AB <span className="text-brand-yellow">BURGER</span>
            </a>
            <p className="text-gray-500 mb-8 max-w-sm leading-relaxed">
              Crafting legends since 2020. Our mission is to serve the best burgers in the city using only the finest ingredients and boldest flavors.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, TikTok].map((Icon, idx) => (
                <a 
                  key={idx} 
                  href="#" 
                  className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-brand-red hover:text-white transition-all transform hover:-translate-y-1"
                >
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-1">
            <h4 className="text-xl mb-8 border-b-2 border-brand-red inline-block">Contact Info</h4>
            <ul className="space-y-4">
              <li>
                <a href="mailto:arwobashir@gmail.com" className="text-gray-500 hover:text-brand-yellow transition-colors font-medium block">
                  arwobashir@gmail.com
                </a>
              </li>
              <li>
                <div className="space-y-2">
                  <a href="tel:+252907724972" className="text-gray-500 hover:text-brand-yellow transition-colors font-medium block">
                    +252 907724972
                  </a>
                  <a href="tel:+2524114347008" className="text-gray-500 hover:text-brand-yellow transition-colors font-medium block">
                    +252 4114347008
                  </a>
                </div>
              </li>
              <li className="pt-4">
                <p className="text-xs text-gray-600 uppercase tracking-widest font-bold">Main Location:</p>
                <p className="text-gray-500 text-sm">Eastleigh, Nairobi, Kenya<br/>Garowe Branch Two, Somalia</p>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h4 className="text-xl mb-8 border-b-2 border-brand-red inline-block">Join the Flavor List</h4>
            <p className="text-gray-500 mb-8 max-w-md">Subscribe to get exclusive discounts, secret menu alerts, and priority access to new openings.</p>
            
            {subscribed ? (
              <motion.div 
                initial={{ opacity: 0, y: 10 }} 
                animate={{ opacity: 1, y: 0 }}
                className="bg-green-500/10 border border-green-500/20 text-green-500 p-4 rounded-2xl flex items-center gap-3"
              >
                <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center text-zinc-950">
                  <Send size={12} />
                </div>
                You're on the list! Check your inbox for 10% off.
              </motion.div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                <input 
                  required
                  type="email" 
                  placeholder="your@email.com"
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl py-4 px-6 focus:border-brand-yellow outline-none transition-all"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button className="px-8 py-4 bg-brand-yellow text-brand-black font-bold rounded-2xl hover:bg-brand-red hover:text-white transition-all shadow-lg shadow-brand-yellow/10">
                  SUBSCRIBE
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <p className="text-gray-600 text-sm font-medium">
            © 2025 AB BURGER MASTER. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-2 text-gray-600 text-sm font-medium">
            MADE WITH <Heart size={14} className="text-brand-red fill-brand-red" /> BY <span className="text-white hover:text-brand-yellow transition-colors cursor-pointer">BURGER DESIGN STUDIO</span>
          </div>
          <div className="flex gap-8 text-xs font-bold uppercase tracking-widest text-gray-700">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
