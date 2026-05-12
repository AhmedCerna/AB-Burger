import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Menu", href: "#menu" },
    { name: "About", href: "#about" },
    { name: "Order", href: "#order" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-brand-black/95 backdrop-blur-md py-3 border-b border-white/10" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-3xl font-display text-brand-red flex items-center gap-2">
          AB <span className="text-brand-yellow">BURGER</span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium uppercase tracking-widest">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="hover:text-brand-yellow transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-yellow transition-all group-hover:w-full"></span>
            </a>
          ))}
          <a 
            href="#order"
            className="px-6 py-2 bg-brand-red hover:bg-red-700 text-white rounded-full font-bold transition-all transform hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            ORDER NOW
          </a>
        </div>

        {/* Mobile Toggle */}
        <div className="flex md:hidden items-center gap-4">
           <button className="relative p-2 text-white">
            <ShoppingCart size={24} />
            <span className="absolute top-0 right-0 bg-brand-yellow text-brand-black text-[10px] font-bold px-1.5 rounded-full">3</span>
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-white">
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-brand-black border-t border-white/10 py-8 px-6 shadow-2xl flex flex-col gap-6 text-center"
          >
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={() => setIsOpen(false)}
                className="text-2xl font-display hover:text-brand-red transition-colors"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#order"
              onClick={() => setIsOpen(false)}
              className="mt-4 px-8 py-4 bg-brand-red text-white text-xl rounded-full font-bold"
            >
              ORDER NOW
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
