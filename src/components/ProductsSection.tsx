"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { products, categories, targets } from "@/lib/products";
import ProductCard from "./ProductCard";

export default function ProductsSection() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeTarget, setActiveTarget] = useState("All");
  const [search, setSearch] = useState("");
  const [visibleCount, setVisibleCount] = useState(12);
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

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        activeCategory === "all" || p.category === activeCategory;
      const matchTarget =
        activeTarget === "All" || p.target === activeTarget;
      const matchSearch =
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.composition.toLowerCase().includes(search.toLowerCase()) ||
        p.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return matchCategory && matchTarget && matchSearch;
    });
  }, [activeCategory, activeTarget, search]);

  const displayed = filtered.slice(0, visibleCount);

  return (
    <section
      id="products"
      ref={sectionRef}
      className="py-20 px-4 relative"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            Our{" "}
            <span className="bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] bg-clip-text text-transparent">
              Products
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Premium veterinary pharmaceuticals, nutraceuticals, vaccines, and
            feed additives for poultry and livestock health.
          </p>
        </motion.div>

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mb-8 max-w-md mx-auto"
        >
          <div className="glass rounded-xl p-1 flex items-center">
            <svg
              className="w-5 h-5 text-gray-500 ml-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search products, ingredients, diseases..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setVisibleCount(12);
              }}
              className="w-full bg-transparent px-3 py-3 text-sm text-white placeholder-gray-500 outline-none"
            />
          </div>
        </motion.div>

        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-6"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setVisibleCount(12);
              }}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] text-white neon-glow"
                  : "glass text-gray-400 hover:text-white"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Target filter */}
        <div className="flex justify-center gap-2 mb-10">
          {targets.map((target) => (
            <button
              key={target}
              onClick={() => {
                setActiveTarget(target);
                setVisibleCount(12);
              }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 ${
                activeTarget === target
                  ? "bg-[var(--neon-blue)]/20 text-[var(--neon-blue)] border border-[var(--neon-blue)]/30"
                  : "glass text-gray-500 hover:text-gray-300"
              }`}
            >
              {target}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          <AnimatePresence mode="popLayout">
            {displayed.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.03 }}
                layout
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {displayed.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-4">🔍</div>
            <p className="text-gray-400">
              No products found. Try a different search or category.
            </p>
          </div>
        )}

        {/* Load More */}
        {filtered.length > visibleCount && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisibleCount((v) => v + 12)}
              className="glass px-8 py-3 rounded-xl text-[var(--neon-blue)] font-medium hover:neon-glow transition-all duration-300"
            >
              Load More ({filtered.length - visibleCount} remaining)
            </button>
          </div>
        )}

        <div className="text-center mt-4 text-sm text-gray-600">
          Showing {displayed.length} of {filtered.length} products
        </div>
      </div>
    </section>
  );
}
