"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const categoryData = [
  {
    name: "Poultry",
    count: 45,
    icon: "🐔",
    color: "#00d4ff",
    desc: "Antibiotics, nutraceuticals & vaccines for poultry health",
  },
  {
    name: "Livestock",
    count: 18,
    icon: "🐄",
    color: "#00ff88",
    desc: "Dewormers, anti-inflammatories & minerals for livestock",
  },
  {
    name: "Vaccines",
    count: 10,
    icon: "💉",
    color: "#ff6b6b",
    desc: "Preventive vaccines for poultry, pigeons & livestock",
  },
  {
    name: "Feed Additives",
    count: 6,
    icon: "🌾",
    color: "#ffd700",
    desc: "Toxin binders, acidifiers & feed premixes",
  },
  {
    name: "Nutraceuticals",
    count: 15,
    icon: "🧬",
    color: "#a855f7",
    desc: "Vitamins, minerals, liver tonics & electrolytes",
  },
  {
    name: "New Arrivals",
    count: 15,
    icon: "✨",
    color: "#f97316",
    desc: "Latest additions to the QAS product portfolio",
  },
];

export default function CategoriesSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,212,255,0.03)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Product{" "}
            <span className="bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] bg-clip-text text-transparent">
              Categories
            </span>
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            Comprehensive solutions for every aspect of animal healthcare
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {categoryData.map((cat, i) => (
            <motion.a
              key={cat.name}
              href="#products"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="glass rounded-2xl p-6 group hover:neon-glow transition-all duration-500 block cursor-pointer"
              whileHover={{ scale: 1.03, y: -5 }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="text-4xl p-3 rounded-xl transition-transform duration-300 group-hover:scale-110"
                  style={{ backgroundColor: `${cat.color}10` }}
                >
                  {cat.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-lg font-bold text-white group-hover:text-[var(--neon-blue)] transition-colors">
                      {cat.name}
                    </h3>
                    <span
                      className="text-xs font-bold px-2 py-0.5 rounded-full"
                      style={{
                        color: cat.color,
                        backgroundColor: `${cat.color}15`,
                      }}
                    >
                      {cat.count}+
                    </span>
                  </div>
                  <p className="text-sm text-gray-400">{cat.desc}</p>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
