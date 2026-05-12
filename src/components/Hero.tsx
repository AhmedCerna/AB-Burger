import { ChevronRight, Play } from "lucide-react";
import { motion } from "motion/react";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-brand-black/80 to-transparent z-10"></div>
      
      {/* Background Image Placeholder */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-transform duration-1000 scale-105"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=2072')`,
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-20 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-1 bg-brand-red text-white font-bold text-xs rounded-full mb-6 tracking-widest uppercase"
          >
            Limited Time: BOGO Fridays!
          </motion.span>
          <h1 className="text-7xl md:text-9xl leading-[0.85] mb-6 drop-shadow-2xl">
            Taste the <span className="text-brand-red">Legend</span>
          </h1>
          <p className="text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
            Handcrafted burgers. Real ingredients. Unreal flavor. Experience the street food revolution that everyone is talking about.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <a 
              href="#order"
              className="px-10 py-5 bg-brand-yellow text-brand-black font-bold text-lg rounded-full flex items-center gap-2 hover:bg-brand-red hover:text-white transition-all transform hover:scale-105"
            >
              Order Online <ChevronRight size={20} />
            </a>
            <a 
              href="#menu"
              className="px-10 py-5 border-2 border-white/20 hover:border-brand-yellow transition-all text-white font-bold text-lg rounded-full flex items-center gap-2 hover:bg-white/5"
            >
              <div className="w-8 h-8 rounded-full bg-brand-red flex items-center justify-center">
                <Play size={12} className="ml-0.5 fill-white" />
              </div>
              View Menu
            </a>
          </div>

          <div className="mt-12 flex items-center gap-6">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-12 h-12 rounded-full border-2 border-brand-black bg-gray-800 overflow-hidden">
                  <img 
                    src={`https://i.pravatar.cc/100?u=${i}`} 
                    alt="User" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
            <div>
              <p className="font-bold text-brand-yellow">10K+ Happy Eaters</p>
              <div className="flex text-brand-yellow">
                {"★".repeat(5)}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
           whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
           transition={{ duration: 1, type: "spring" }}
           viewport={{ once: true }}
           className="hidden lg:block relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1899" 
            alt="Signature Burger"
            className="w-full drop-shadow-[0_35px_35px_rgba(230,57,70,0.3)] rounded-3xl"
            referrerPolicy="no-referrer"
          />
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -top-10 -right-10 bg-brand-yellow text-brand-black p-6 rounded-2xl shadow-2xl skew-x-[-12deg] z-30"
          >
            <p className="font-display text-4xl leading-none">VOTED #1</p>
            <p className="font-bold text-sm">IN THE CITY</p>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Floating CTA fixed on mobile */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%]">
        <a 
          href="#order" 
          className="w-full py-4 bg-brand-red text-white font-bold rounded-xl shadow-2xl flex items-center justify-center gap-2 animate-bounce"
        >
          ORDER NOW 🍔
        </a>
      </div>
    </section>
  );
}
