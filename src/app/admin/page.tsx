"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { products, categories } from "@/lib/products";
import type { Product } from "@/lib/products";

function ProductRow({
  product,
  onView,
}: {
  product: Product;
  onView: (p: Product) => void;
}) {
  return (
    <motion.tr
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
    >
      <td className="py-3 px-4">
        <div className="font-semibold text-white text-sm">{product.name}</div>
        <div className="text-xs text-gray-500">{product.form}</div>
      </td>
      <td className="py-3 px-4">
        <span className="text-xs glass rounded-full px-2 py-0.5 text-[var(--neon-blue)]">
          {product.category}
        </span>
      </td>
      <td className="py-3 px-4 text-xs text-gray-400">{product.target}</td>
      <td className="py-3 px-4 text-xs text-gray-500">{product.packSize || "—"}</td>
      <td className="py-3 px-4">
        <button
          onClick={() => onView(product)}
          className="text-xs text-[var(--neon-blue)] hover:underline"
        >
          View
        </button>
      </td>
    </motion.tr>
  );
}

export default function AdminPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<"products" | "analytics" | "pdf">(
    "products"
  );

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        activeCategory === "all" || p.category === activeCategory;
      const matchSearch =
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.composition.toLowerCase().includes(search.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [search, activeCategory]);

  const stats = useMemo(() => {
    const catCounts: Record<string, number> = {};
    const targetCounts: Record<string, number> = {};
    products.forEach((p) => {
      catCounts[p.category] = (catCounts[p.category] || 0) + 1;
      targetCounts[p.target] = (targetCounts[p.target] || 0) + 1;
    });
    return { catCounts, targetCounts, total: products.length };
  }, []);

  return (
    <div className="min-h-screen bg-[var(--dark-bg)]">
      {/* Admin navbar */}
      <div className="glass-strong border-b border-white/5 px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="w-10 h-10 rounded-xl bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] flex items-center justify-center font-bold text-white"
          >
            Q
          </Link>
          <div>
            <div className="font-bold text-white text-sm">Admin Panel</div>
            <div className="text-[10px] text-gray-500">QAS International</div>
          </div>
        </div>
        <Link
          href="/"
          className="text-sm text-gray-400 hover:text-[var(--neon-blue)] transition-colors"
        >
          ← Back to Website
        </Link>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Products", value: stats.total, color: "#00d4ff" },
            {
              label: "Poultry Products",
              value: stats.targetCounts["Poultry"] || 0,
              color: "#00ff88",
            },
            {
              label: "Livestock Products",
              value: stats.targetCounts["Livestock"] || 0,
              color: "#a855f7",
            },
            {
              label: "Categories",
              value: Object.keys(stats.catCounts).length,
              color: "#ffd700",
            },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass rounded-xl p-5"
            >
              <div
                className="text-3xl font-bold mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-xs text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          {(["products", "analytics", "pdf"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab
                  ? "bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] text-white"
                  : "glass text-gray-400 hover:text-white"
              }`}
            >
              {tab === "pdf"
                ? "PDF Upload"
                : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === "products" && (
          <>
            {/* Search and filter */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <div className="flex-1 glass rounded-xl flex items-center px-4">
                <svg
                  className="w-4 h-4 text-gray-500"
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
                  placeholder="Search products..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent px-3 py-3 text-sm text-white placeholder-gray-500 outline-none"
                />
              </div>
              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value)}
                className="glass rounded-xl px-4 py-3 text-sm text-white bg-transparent outline-none cursor-pointer"
              >
                {categories.map((cat) => (
                  <option
                    key={cat.id}
                    value={cat.id}
                    className="bg-[var(--dark-bg)]"
                  >
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Products table */}
            <div className="glass rounded-2xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10 text-left">
                      <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                        Product
                      </th>
                      <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                        Category
                      </th>
                      <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                        Target
                      </th>
                      <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                        Pack Size
                      </th>
                      <th className="py-3 px-4 text-xs font-semibold text-gray-500 uppercase">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((product) => (
                      <ProductRow
                        key={product.id}
                        product={product}
                        onView={setSelectedProduct}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="px-4 py-3 border-t border-white/5 text-xs text-gray-500">
                Showing {filtered.length} of {products.length} products
              </div>
            </div>
          </>
        )}

        {activeTab === "analytics" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                Products by Category
              </h3>
              <div className="space-y-3">
                {Object.entries(stats.catCounts)
                  .sort((a, b) => b[1] - a[1])
                  .map(([cat, count]) => (
                    <div key={cat}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">{cat}</span>
                        <span className="text-white font-medium">{count}</span>
                      </div>
                      <div className="h-2 glass rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)]"
                          style={{
                            width: `${(count / stats.total) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            <div className="glass rounded-2xl p-6">
              <h3 className="text-lg font-bold text-white mb-4">
                Products by Target
              </h3>
              <div className="space-y-3">
                {Object.entries(stats.targetCounts).map(([target, count]) => (
                  <div key={target}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-400">{target}</span>
                      <span className="text-white font-medium">{count}</span>
                    </div>
                    <div className="h-2 glass rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[var(--neon-green)] to-[var(--neon-blue)]"
                        style={{
                          width: `${(count / stats.total) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "pdf" && (
          <div className="glass rounded-2xl p-8 text-center max-w-xl mx-auto">
            <div className="w-20 h-20 rounded-2xl bg-[var(--neon-blue)]/10 flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-10 h-10 text-[var(--neon-blue)]"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                />
              </svg>
            </div>
            <h3 className="text-xl font-bold text-white mb-2">
              Upload Product Catalogue PDF
            </h3>
            <p className="text-sm text-gray-400 mb-6">
              Upload a new QAS catalogue PDF. The AI will automatically extract
              products, compositions, dosages, and categories.
            </p>
            <div className="glass rounded-xl border-2 border-dashed border-[var(--neon-blue)]/30 p-8 mb-4 cursor-pointer hover:border-[var(--neon-blue)]/50 transition-colors">
              <input
                type="file"
                accept=".pdf"
                className="hidden"
                id="pdf-upload"
              />
              <label htmlFor="pdf-upload" className="cursor-pointer">
                <div className="text-sm text-gray-400 mb-2">
                  Drag & drop your PDF here, or click to browse
                </div>
                <div className="text-xs text-gray-600">
                  Supports PDF files up to 50MB
                </div>
              </label>
            </div>
            <p className="text-xs text-gray-600">
              Current catalogue: QAS Catalogue 2025 PDF ({products.length}{" "}
              products loaded)
            </p>
          </div>
        )}
      </div>

      {/* Product detail modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProduct(null)}
          >
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative glass-strong rounded-2xl p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto neon-glow"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>

              <h3 className="text-xl font-bold text-white mb-1">
                {selectedProduct.name}
              </h3>
              <p className="text-sm text-[var(--neon-blue)] mb-4">
                {selectedProduct.category} &bull; {selectedProduct.form}
              </p>

              <div className="space-y-3">
                <div className="glass rounded-xl p-3">
                  <div className="text-xs text-gray-500 mb-1">Composition</div>
                  <div className="text-sm text-gray-300">
                    {selectedProduct.composition}
                  </div>
                </div>
                <div className="glass rounded-xl p-3">
                  <div className="text-xs text-gray-500 mb-1">Dosage</div>
                  <div className="text-sm text-gray-300">
                    {selectedProduct.dosage}
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="glass rounded-xl p-2 text-center">
                    <div className="text-xs text-gray-500">Pack Size</div>
                    <div className="text-sm text-white font-medium">
                      {selectedProduct.packSize || "—"}
                    </div>
                  </div>
                  <div className="glass rounded-xl p-2 text-center">
                    <div className="text-xs text-gray-500">Target</div>
                    <div className="text-sm text-white font-medium">
                      {selectedProduct.target}
                    </div>
                  </div>
                  <div className="glass rounded-xl p-2 text-center">
                    <div className="text-xs text-gray-500">Reg No</div>
                    <div className="text-sm text-white font-medium">
                      {selectedProduct.registrationNo || "—"}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
