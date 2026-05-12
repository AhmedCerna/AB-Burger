import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Clock } from "lucide-react";

export default function Offers() {
  const [timeLeft, setTimeLeft] = useState({
    hours: 12,
    minutes: 45,
    seconds: 30
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const format = (n: number) => n.toString().padStart(2, '0');

  return (
    <section className="relative py-20 overflow-hidden bg-brand-red">
      {/* Background Decorative Text */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 opacity-10 whitespace-nowrap text-[20vw] font-display select-none pointer-events-none">
        MEGA OFFER MEGA OFFER MEGA OFFER
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="text-center md:text-left">
          <motion.div 
            initial={{ rotate: -5 }}
            animate={{ rotate: 5 }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
            className="inline-block bg-brand-yellow text-brand-black font-bold px-6 py-2 rounded-full mb-6 transform rotate-[-5deg]"
          >
            LIMITED TIME ONLY!
          </motion.div>
          <h2 className="text-6xl md:text-8xl leading-none mb-4 uppercase font-display text-white">
            Buy 2 Get 1 <span className="text-brand-yellow underline decoration-brand-black underline-offset-8">Free</span>
          </h2>
          <p className="text-xl text-white/80 font-medium">Every Friday on all Signature Burgers. Only for today!</p>
        </div>

        <div className="bg-brand-black p-8 rounded-[2rem] shadow-2xl border border-white/10 skew-x-[-3deg]">
          <div className="flex items-center gap-3 mb-6 text-brand-yellow">
            <Clock size={24} />
            <span className="font-bold tracking-widest text-sm uppercase">Deals End In:</span>
          </div>
          
          <div className="flex gap-6">
            {[
              { label: "HRS", val: timeLeft.hours },
              { label: "MIN", val: timeLeft.minutes },
              { label: "SEC", val: timeLeft.seconds }
            ].map((t) => (
              <div key={t.label} className="text-center">
                <div className="text-5xl md:text-6xl font-display text-white tabular-nums">{format(t.val)}</div>
                <div className="text-[10px] text-gray-400 font-bold tracking-tighter mt-1">{t.label}</div>
              </div>
            ))}
          </div>
          
          <button className="w-full mt-8 py-4 bg-brand-yellow text-brand-black font-bold rounded-xl hover:scale-105 transition-transform active:scale-95 shadow-lg">
            CLAIM THIS DEAL
          </button>
        </div>
      </div>
    </section>
  );
}
