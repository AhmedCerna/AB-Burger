import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Plus } from "lucide-react";

type Category = "Burgers" | "Sides" | "Drinks";

const menuItems = [
  {
    id: 1,
    name: "Classic OG",
    category: "Burgers",
    price: 12.99,
    description: "Beef patty, cheddar, lettuce, tomato, pickles & secret sauce.",
    img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    name: "The Beast",
    category: "Burgers",
    price: 15.99,
    description: "Double beef, double cheese, caramelized onions, bacon & BBQ.",
    img: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    name: "Spicy Chick",
    category: "Burgers",
    price: 13.99,
    description: "Zesty crispy chicken, jalapeños, slaw & spicy sriracha mayo.",
    img: "https://images.unsplash.com/photo-1525059696034-4767759f9621?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    name: "Truffle Fries",
    category: "Sides",
    price: 6.99,
    description: "Hand-cut potatoes, truffle oil, parmesan & fresh parsley.",
    img: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    name: "Onion Rings",
    category: "Sides",
    price: 5.99,
    description: "Beer-battered jumbo rings served with spicy ranch dip.",
    img: "https://images.unsplash.com/photo-1639024471283-03518883511d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    name: "AB Shake",
    category: "Drinks",
    price: 7.99,
    description: "Thick vanilla milkshake topped with crushed cookies & cream.",
    img: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=800"
  }
];

export default function Menu() {
  const [activeTab, setActiveTab] = useState<Category>("Burgers");

  const filteredItems = menuItems.filter(item => item.category === activeTab);

  return (
    <section id="menu" className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <h2 className="text-5xl md:text-7xl mb-4 leading-none">Featured <span className="text-brand-yellow">Menu</span></h2>
            <p className="text-gray-400 max-w-lg">From our signature beef patties to hand-crafted shakes, every bite is a masterpiece of street-food logic.</p>
          </div>
          
          <div className="flex bg-zinc-900 p-1.5 rounded-full border border-white/5">
            {["Burgers", "Sides", "Drinks"].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat as Category)}
                className={`px-8 py-3 rounded-full font-bold uppercase text-sm tracking-widest transition-all ${
                  activeTab === cat ? "bg-brand-red text-white shadow-lg" : "text-gray-500 hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <motion.div 
          layout
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-brand-red/30 transition-all group shadow-2xl"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 right-4 bg-brand-yellow text-brand-black font-bold px-4 py-1 rounded-full skew-x-[-10deg]">
                    ${item.price}
                  </div>
                </div>
                
                <div className="p-8">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-3xl font-display group-hover:text-brand-red transition-colors">{item.name}</h3>
                  </div>
                  <p className="text-gray-400 text-sm mb-8 leading-relaxed">
                    {item.description}
                  </p>
                  
                  <button className="w-full py-4 bg-transparent border-2 border-white/10 hover:border-brand-yellow hover:bg-brand-yellow hover:text-brand-black transition-all font-bold rounded-2xl flex items-center justify-center gap-3 active:scale-95 group/btn">
                    <Plus size={20} className="group-hover/btn:rotate-90 transition-transform" />
                    ADD TO ORDER
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        
        <div className="mt-20 text-center">
            <button className="px-12 py-5 bg-transparent border-2 border-brand-red text-brand-red font-bold rounded-full hover:bg-brand-red hover:text-white transition-all transform hover:scale-105 active:scale-95">
                VIEW FULL MENU
            </button>
        </div>
      </div>
    </section>
  );
}
