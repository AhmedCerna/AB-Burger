import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Phone, User, Package, CheckCircle, Loader2 } from "lucide-react";

export default function OrderForm() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    item: "Classic OG",
    quantity: 1,
    type: "Delivery"
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [orderInfo, setOrderInfo] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");

    try {
      const response = await fetch("/api/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success) {
        setOrderInfo(data);
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  };

  return (
    <section id="order" className="py-24 bg-gradient-to-b from-brand-black to-zinc-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-zinc-900 rounded-[3rem] p-1 shadow-2xl border border-white/5">
          <div className="grid lg:grid-cols-2 gap-0">
            {/* Left Decor */}
            <div className="hidden lg:block relative overflow-hidden rounded-l-[2.8rem]">
               <img 
                 src="https://images.unsplash.com/photo-1594212699903-ec8a3ecc50f6?auto=format&fit=crop&q=80&w=1200" 
                 alt="Burger Prep"
                 className="absolute inset-0 w-full h-full object-cover"
                 referrerPolicy="no-referrer"
               />
               <div className="absolute inset-0 bg-brand-red/60 mix-blend-multiply"></div>
               <div className="absolute inset-0 flex flex-col justify-end p-12 bg-gradient-to-t from-brand-black via-transparent to-transparent">
                 <h2 className="text-7xl text-white mb-4">Craving <br/>Satisfied?</h2>
                 <p className="text-white/80 max-w-sm">Place your order now and get it delivered in under 30 minutes or pick it up at your nearest location.</p>
               </div>
            </div>

            {/* Right Form */}
            <div className="p-12 md:p-16">
              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="h-full flex flex-col items-center justify-center text-center"
                  >
                    <div className="w-24 h-24 bg-brand-yellow rounded-full flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(255,214,10,0.4)]">
                      <CheckCircle size={48} className="text-brand-black" />
                    </div>
                    <h3 className="text-4xl mb-4">ORDER CONFIRMED!</h3>
                    <p className="text-gray-400 mb-8 max-w-xs">{orderInfo.message}</p>
                    <div className="bg-brand-black px-6 py-4 rounded-2xl border border-white/10 mb-8 w-full max-w-xs">
                       <p className="text-[10px] text-gray-500 font-bold tracking-widest uppercase mb-1">Order ID</p>
                       <p className="text-2xl font-display text-brand-yellow font-bold tracking-widest">{orderInfo.orderId}</p>
                    </div>
                    <button 
                      onClick={() => setStatus("idle")}
                      className="text-brand-red font-bold hover:underline"
                    >
                      Place Another Order
                    </button>
                  </motion.div>
                ) : (
                  <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <div className="flex items-center gap-4 mb-10">
                       <div className="w-12 h-1 bg-brand-red"></div>
                       <h2 className="text-4xl md:text-5xl">Order <span className="text-brand-yellow">Online</span></h2>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                            <User size={14} /> Full Name
                          </label>
                          <input 
                            required
                            type="text" 
                            placeholder="John Doe"
                            className="w-full bg-brand-black border border-white/10 rounded-2xl py-4 px-6 focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow outline-none transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                          />
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                            <Phone size={14} /> Phone Number
                          </label>
                          <input 
                            required
                            type="tel" 
                            placeholder="+1 (555) 000-0000"
                            className="w-full bg-brand-black border border-white/10 rounded-2xl py-4 px-6 focus:border-brand-yellow focus:ring-1 focus:ring-brand-yellow outline-none transition-all"
                            value={formData.phone}
                            onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-400 flex items-center gap-2">
                            <Package size={14} /> Choose Item
                          </label>
                          <select 
                            className="w-full bg-brand-black border border-white/10 rounded-2xl py-4 px-6 focus:border-brand-yellow outline-none transition-all appearance-none"
                            value={formData.item}
                            onChange={(e) => setFormData({...formData, item: e.target.value})}
                          >
                            <option>Classic OG</option>
                            <option>The Beast</option>
                            <option>Spicy Chick</option>
                            <option>Truffle Fries</option>
                            <option>AB Shake</option>
                          </select>
                        </div>
                        <div className="space-y-2">
                          <label className="text-xs font-bold uppercase tracking-widest text-gray-400">Quantity</label>
                          <div className="flex bg-brand-black border border-white/10 rounded-2xl p-1 gap-1">
                            {[1, 2, 3, 4, 5].map((q) => (
                              <button
                                key={q}
                                type="button"
                                onClick={() => setFormData({...formData, quantity: q})}
                                className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                                  formData.quantity === q ? "bg-brand-red text-white" : "text-gray-500 hover:text-white"
                                }`}
                              >
                                {q}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2 pt-4">
                        <div className="flex bg-zinc-800 p-2 rounded-2xl gap-2">
                          {["Pickup", "Delivery"].map((type) => (
                            <button
                                key={type}
                                type="button"
                                onClick={() => setFormData({...formData, type})}
                                className={`flex-1 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                                  formData.type === type ? "bg-brand-yellow text-brand-black shadow-lg" : "text-gray-400 hover:text-white"
                                }`}
                            >
                                {type === "Delivery" ? "🚀 Delivery" : "🏢 Pickup"}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button 
                        disabled={status === "loading"}
                        className="w-full py-5 bg-brand-red text-white font-bold text-xl rounded-[2rem] flex items-center justify-center gap-3 hover:bg-red-700 transition-all transform hover:scale-[1.02] active:scale-95 shadow-xl disabled:opacity-50"
                      >
                        {status === "loading" ? (
                          <Loader2 className="animate-spin" />
                        ) : (
                          <>PLACE MY ORDER <Send size={20} /></>
                        )}
                      </button>
                      
                      <p className="text-center text-[10px] text-gray-500 uppercase tracking-widest font-bold">
                        Secure Checkout Powered by AB Burger Payments
                      </p>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
