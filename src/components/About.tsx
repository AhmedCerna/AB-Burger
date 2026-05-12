import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const stats = [
    { label: "Burgers Sold", value: "100K+" },
    { label: "Happy Clients", value: "45K+" },
    { label: "Rating", value: "4.9★" },
    { label: "Locations", value: "5+" }
  ];

  return (
    <section id="about" className="py-24 bg-zinc-900">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-7xl mb-8">Crafting Burgers <span className="text-brand-red">With Passion</span></h2>
            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
              Founded in 2020 by two childhood friends, AB Burger started with a simple mission: to bring authentic, high-quality, and bold flavors to the local street-food scene.
            </p>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed">
              We believe that a burger is more than just meat and bread. It's a craft. That's why we use 100% grass-fed beef, baked-daily brioche buns, and our proprietary secret sauces.
            </p>
            
            <ul className="space-y-4 mb-12">
              {["No Frozen Patties – Ever", "Sourced from Local Farmers", "Zero Preservatives", "Eco-Friendly Packaging"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white font-medium">
                  <CheckCircle2 className="text-brand-yellow" size={24} />
                  {item}
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-8 border-t border-white/5">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-4xl font-display text-brand-yellow">{stat.value}</p>
                  <p className="text-xs text-gray-500 uppercase tracking-widest mt-1 font-bold">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden border-4 border-brand-black shadow-2xl relative z-10">
              <img 
                src="https://images.unsplash.com/photo-1550950158-d0d960dff51b?auto=format&fit=crop&q=80&w=1200" 
                alt="Our Story" 
                className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Decal */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-yellow rounded-full z-20 flex items-center justify-center p-4 border-8 border-brand-black"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full fill-brand-black font-bold text-[15px] uppercase tracking-widest">
                <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                <text>
                  <textPath href="#circlePath">
                    • Pure Taste • Real Flavor • Fresh Quality • Local Beef •
                  </textPath>
                </text>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-3xl">🍔</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
