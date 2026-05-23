"use client";

import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";

const partners = [
  {
    name: "Super's Diana",
    location: "Spain",
    desc: "Global leader in veterinary nutraceutical R&D",
    color: "#a855f7",
  },
  {
    name: "OZONE",
    location: "Spain",
    desc: "40+ years of pharmaceutical expertise, GMP-certified",
    color: "#00d4ff",
  },
  {
    name: "ANIVAC / SAN VET",
    location: "Germany",
    desc: "Precision veterinary vaccines & formulations",
    color: "#ff6b6b",
  },
];

export default function AboutSection() {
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
    <section id="about" ref={sectionRef} className="py-20 px-4 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(0,255,136,0.03)_0%,transparent_60%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] bg-clip-text text-transparent">
              QAS International
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Since 2008, bridging science and compassion to elevate animal
            healthcare standards globally.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-400 leading-relaxed mb-6">
              At QAS International, every formula tells a story of progress.
              Our state-of-the-art production facility in Kamoki, District
              Gujranwala produces 62+ premium-quality veterinary
              pharmaceuticals and feed additives.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Founded", value: "2008" },
                { label: "Products", value: "62+" },
                { label: "Partners", value: "3 Global" },
                { label: "Markets", value: "Multi-continent" },
              ].map((item) => (
                <div key={item.label} className="glass rounded-xl p-3 text-center">
                  <div className="text-xl font-bold bg-gradient-to-r from-[var(--neon-blue)] to-[var(--neon-green)] bg-clip-text text-transparent">
                    {item.value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{item.label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">
              Global Partners
            </h3>
            <div className="space-y-4">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="glass rounded-xl p-4 flex items-start gap-4 hover:neon-glow transition-all duration-300"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center font-bold text-white text-sm flex-shrink-0"
                    style={{ backgroundColor: `${partner.color}20` }}
                  >
                    {partner.location === "Spain" ? "🇪🇸" : "🇩🇪"}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">
                      {partner.name}
                    </div>
                    <div className="text-xs text-[var(--neon-blue)] mb-1">
                      {partner.location}
                    </div>
                    <div className="text-xs text-gray-400">{partner.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Offices */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          {[
            {
              title: "Head Office",
              addr: "Olivia Plaza 1st Floor, Block A, Phase 2, Citi Housing, Gujranwala",
            },
            {
              title: "Production House",
              addr: "Plot No. 153/155, Mustafa Abad, Tehsil Kamoki, District Gujranwala",
            },
            {
              title: "R&D Center",
              addr: "Rasquera-4, Tortosa-43500, (Tarragona), Spain",
            },
          ].map((office) => (
            <div key={office.title} className="glass rounded-xl p-5 text-center">
              <div className="text-sm font-semibold text-[var(--neon-blue)] mb-2">
                {office.title}
              </div>
              <div className="text-xs text-gray-400">{office.addr}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
