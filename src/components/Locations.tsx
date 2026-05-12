import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { motion } from "motion/react";

export default function Locations() {
  const offices = [
    {
      city: "Nairobi Eastleigh",
      address: "Eastleigh, Nairobi, Kenya",
      phone: "+252 907724972",
      hours: "Daily: 8 AM - 10 PM",
      img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80&w=600"
    },
    {
      city: "Garowe Branch Two",
      address: "Branch Two, Garowe, Somalia",
      phone: "+252 4114347008",
      hours: "Daily: 8 AM - 10 PM",
      img: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-brand-black">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-8">
            <h2 className="text-5xl md:text-7xl leading-none">Find <span className="text-brand-red">Us</span></h2>
            <div className="flex items-center gap-4 text-gray-400">
                <p className="max-w-[200px] text-right font-medium text-sm">We are expanding fast! Check back for new locations.</p>
                <div className="w-12 h-12 rounded-full border-2 border-brand-red flex items-center justify-center text-brand-red animate-pulse">
                    <MapPin size={24} />
                </div>
            </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {offices.map((office, index) => (
            <motion.div
              key={office.city}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-zinc-900 rounded-[2.5rem] overflow-hidden border border-white/5 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img 
                  src={office.img} 
                  alt={office.city} 
                  className="w-full h-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-brand-red/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
              <div className="p-8">
                <h3 className="text-3xl mb-6 text-brand-yellow font-display">{office.city}</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <MapPin className="text-brand-red flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-400 text-sm">{office.address}</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <Phone className="text-brand-red flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-400 text-sm">{office.phone}</p>
                  </div>
                  <div className="flex items-start gap-4">
                    <Clock className="text-brand-red flex-shrink-0 mt-1" size={20} />
                    <p className="text-gray-400 text-sm">{office.hours}</p>
                  </div>
                </div>
                <button className="w-full mt-8 py-4 bg-white/5 hover:bg-white/10 text-white rounded-2xl flex items-center justify-center gap-2 font-bold transition-all border border-white/5">
                  GET DIRECTIONS <ExternalLink size={16} />
                </button>
              </div>
            </motion.div>
          ))}
          
          {/* Map Placeholder */}
          <div className="lg:col-span-1 bg-zinc-900 rounded-[2.5rem] border-4 border-dashed border-white/5 flex flex-col items-center justify-center p-12 text-center group cursor-pointer hover:border-brand-yellow/20 transition-all">
             <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MapPin size={40} className="text-gray-600 group-hover:text-brand-yellow transition-colors" />
             </div>
             <p className="text-xl font-display mb-2">Google Maps Embed</p>
             <p className="text-sm text-gray-500 font-medium">Coming soon to your neighborhood!</p>
          </div>
        </div>
      </div>
    </section>
  );
}
