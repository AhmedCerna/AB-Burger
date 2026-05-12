import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Alex Johnson",
    role: "Food Blogger",
    text: "The best burger I've had in 10 years. That secret sauce is actually life-changing. Highly recommend the Beast!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=alex"
  },
  {
    name: "Sarah Miller",
    role: "Local Resident",
    text: "I come here every Friday for the BOGO deal. The quality is consistent and the staff is always energetic and friendly.",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=sarah"
  },
  {
    name: "Mike Chen",
    role: "Vlogger",
    text: "The truffle fries are out of this world. Perfectly crispy and the aroma is just incredible. My favorite spot!",
    rating: 4,
    avatar: "https://i.pravatar.cc/150?u=mike"
  },
  {
    name: "Emma Wilson",
    role: "Graphic Designer",
    text: "Love the aesthetic and the burgers are just as good as they look. Perfect high-contract, appetite-stimulating brand!",
    rating: 5,
    avatar: "https://i.pravatar.cc/150?u=emma"
  }
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-24 bg-brand-black overflow-hidden relative">
       {/* Background Decoration */}
       <div className="absolute top-0 right-0 p-20 opacity-5">
         <Quote size={400} />
       </div>

      <div className="container mx-auto px-6 relative z-10">
        <h2 className="text-5xl md:text-7xl text-center mb-20 leading-none">
          What Our <span className="text-brand-red">Fans</span> Say
        </h2>

        <div className="max-w-5xl mx-auto">
          <div className="relative h-[450px] md:h-[350px]">
            {reviews.map((review, idx) => {
              const isActive = idx === activeIndex;
              return (
                <motion.div
                  key={review.name}
                  initial={{ opacity: 0, x: 100, scale: 0.8 }}
                  animate={{ 
                    opacity: isActive ? 1 : 0, 
                    x: isActive ? 0 : (idx < activeIndex ? -100 : 100),
                    scale: isActive ? 1 : 0.8,
                    zIndex: isActive ? 10 : 0
                  }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-0 flex flex-col md:flex-row items-center gap-12 bg-zinc-900 md:bg-transparent rounded-3xl p-8 md:p-0"
                >
                  <div className="w-48 h-48 md:w-64 md:h-64 flex-shrink-0 rounded-[2.5rem] overflow-hidden border-4 border-brand-yellow skew-x-[-5deg] rotate-[-2deg]">
                    <img 
                      src={review.avatar} 
                      alt={review.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="flex-1 text-center md:text-left">
                    <div className="flex justify-center md:justify-start gap-1 mb-6 text-brand-yellow">
                       {[...Array(review.rating)].map((_, i) => (
                         <Star key={i} size={20} fill="#FFD60A" />
                       ))}
                    </div>
                    <p className="text-2xl md:text-3xl italic font-light mb-8 text-gray-300 leading-relaxed">
                      "{review.text}"
                    </p>
                    <div>
                      <h4 className="text-2xl font-display">{review.name}</h4>
                      <p className="text-brand-red font-bold text-xs tracking-widest uppercase mt-1">{review.role}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="flex justify-center gap-4 mt-12">
            {reviews.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveIndex(idx)}
                className={`h-2 transition-all duration-300 rounded-full ${
                   activeIndex === idx ? "w-12 bg-brand-red" : "w-2 bg-zinc-800"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
