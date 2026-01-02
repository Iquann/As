import { motion } from "framer-motion";

const stats = [
  { value: "50+", label: "Countries Served" },
  { value: "2M+", label: "Containers Shipped" },
  { value: "99.8%", label: "On-Time Delivery" },
  { value: "24/7", label: "Support Coverage" },
];

export function Stats() {
  return (
    <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-white/10">
          {stats.map((stat, index) => (
            <div key={index} className="text-center px-4">
              <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2 tracking-tight">
                {stat.value}
              </div>
              <div className="text-primary-foreground/70 text-sm font-medium uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
