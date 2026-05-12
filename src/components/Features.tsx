import { Flame, Truck, Zap, Star } from "lucide-react";
import { motion } from "motion/react";

const features = [
  {
    icon: Flame,
    title: "Fresh Ingredients",
    description: "Every morning, we source the freshest local produce and high-quality beef for our legendary patties.",
    color: "text-brand-red"
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Cravings wait for no one. Our delivery ninjas ensure your burger arrives hot and juicy every time.",
    color: "text-brand-yellow"
  },
  {
    icon: Zap,
    title: "Secret Sauce",
    description: "The AB mystery sauce. A blend of 12 spices and flavors that'll make your taste buds dance.",
    color: "text-orange-500"
  },
  {
    icon: Star,
    title: "Customer First",
    description: "Founded with passion, local ingredients, and a community-first approach. You're family here.",
    color: "text-blue-500"
  }
];

export default function Features() {
  return (
    <section className="py-24 bg-zinc-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-5xl md:text-6xl mb-4">Why Choose <span className="text-brand-red">AB Burger</span>?</h2>
          <p className="text-gray-400 text-lg">We don't just make burgers; we craft experiences that keep you coming back for more.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-brand-black p-8 rounded-3xl border border-white/5 hover:border-brand-yellow/50 transition-all group cursor-pointer"
            >
              <div className={`mb-6 p-4 bg-white/5 rounded-2xl inline-block group-hover:scale-110 transition-transform`}>
                <feature.icon size={40} className={feature.color} />
              </div>
              <h3 className="text-2xl mb-3">{feature.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
