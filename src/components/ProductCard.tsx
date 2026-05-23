"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Product } from "@/lib/products";

function ProductModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.8, opacity: 0, rotateY: -15 }}
        animate={{ scale: 1, opacity: 1, rotateY: 0 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 25 }}
        className="relative glass-strong rounded-2xl p-6 md:p-8 max-w-lg w-full max-h-[85vh] overflow-y-auto neon-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full glass flex items-center justify-center text-gray-400 hover:text-white transition-colors"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-3 h-3 rounded-full bg-[var(--neon-blue)] animate-pulse" />
          <span className="text-xs text-[var(--neon-blue)] font-medium uppercase tracking-wider">
            {product.category}
          </span>
        </div>

        <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
        <span className="inline-block text-xs glass rounded-full px-3 py-1 text-[var(--neon-green)] mb-6">
          {product.form}
        </span>

        <div className="space-y-4">
          <div className="glass rounded-xl p-4">
            <h4 className="text-sm font-semibold text-[var(--neon-blue)] mb-2 uppercase tracking-wider">
              Composition
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              {product.composition}
            </p>
          </div>

          <div className="glass rounded-xl p-4">
            <h4 className="text-sm font-semibold text-[var(--neon-green)] mb-2 uppercase tracking-wider">
              Dosage & Administration
            </h4>
            <p className="text-sm text-gray-300 leading-relaxed">
              {product.dosage}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {product.packSize && (
              <div className="glass rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">Pack Size</div>
                <div className="text-sm font-semibold text-white">
                  {product.packSize}
                </div>
              </div>
            )}
            {product.registrationNo && (
              <div className="glass rounded-xl p-3 text-center">
                <div className="text-xs text-gray-500 mb-1">Reg. No.</div>
                <div className="text-sm font-semibold text-white">
                  {product.registrationNo}
                </div>
              </div>
            )}
            <div className="glass rounded-xl p-3 text-center">
              <div className="text-xs text-gray-500 mb-1">Target</div>
              <div className="text-sm font-semibold text-white">
                {product.target}
              </div>
            </div>
            <div className="glass rounded-xl p-3 text-center">
              <div className="text-xs text-gray-500 mb-1">Category</div>
              <div className="text-sm font-semibold text-white">
                {product.subcategory}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mt-4">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 rounded-full bg-[var(--neon-blue)]/10 text-[var(--neon-blue)] border border-[var(--neon-blue)]/20"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ProductCard({ product }: { product: Product }) {
  const [isOpen, setIsOpen] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glowX, setGlowX] = useState(50);
  const [glowY, setGlowY] = useState(50);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setRotateX((y - 0.5) * -10);
    setRotateY((x - 0.5) * 10);
    setGlowX(x * 100);
    setGlowY(y * 100);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  const categoryColor =
    product.category === "Nutraceuticals"
      ? "var(--neon-green)"
      : product.category === "Vaccines"
        ? "#ff6b6b"
        : product.category === "New Arrivals"
          ? "#ffd700"
          : "var(--neon-blue)";

  return (
    <>
      <motion.div
        ref={cardRef}
        onClick={() => setIsOpen(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
          transition: "transform 0.1s ease-out",
        }}
        className="glass rounded-2xl p-5 cursor-pointer group relative overflow-hidden hover:neon-glow transition-all duration-300"
        whileHover={{ scale: 1.02 }}
      >
        {/* Glow effect on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${glowX}% ${glowY}%, rgba(0,212,255,0.1) 0%, transparent 60%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center justify-between mb-3">
            <span
              className="text-xs font-medium px-2 py-0.5 rounded-full"
              style={{
                color: categoryColor,
                backgroundColor: `${categoryColor}15`,
                border: `1px solid ${categoryColor}30`,
              }}
            >
              {product.target}
            </span>
            <span className="text-xs text-gray-500">{product.form}</span>
          </div>

          <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[var(--neon-blue)] transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-gray-400 line-clamp-2 mb-3">
            {product.composition}
          </p>

          <div className="flex items-center justify-between">
            {product.packSize && (
              <span className="text-xs text-gray-500">
                {product.packSize}
              </span>
            )}
            <span
              className="text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ color: categoryColor }}
            >
              View Details →
            </span>
          </div>
        </div>
      </motion.div>

      <AnimatePresence>
        {isOpen && (
          <ProductModal product={product} onClose={() => setIsOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}
