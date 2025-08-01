"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Aisha Sharma",
    role: "Business Development Manager",
    message:
      "AdMyBrand boosted our campaign performance by 200% within weeks. The AI insights are exceptional!",
  },
  {
    name: "Rahul Verma",
    role: "Founder, Startup Inc.",
    message:
      "The platform is intuitive and powerful. Our ROI improved significantly after using AdMyBrand!",
  },
  {
    name: "Priya Patel",
    role: "Marketing Lead, Acme Co.",
    message:
      "Customer support is always so responsive. The analytics dashboard is a game changer!",
  },
];

export default function TestimonialsSection() {
  const [activeCard, setActiveCard] = useState<number | null>(null);

  return (
    <section className="py-12 px-6 md:px-12 bg-gray-900 text-center">
      <motion.h2
        className="text-3xl md:text-4xl font-bold text-white mb-8 underline-animate word-wrap-fix"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        What Our Clients Say
      </motion.h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {testimonials.map((t, idx) => (
          <motion.div
            key={idx}
            className={`relative bg-gray-800 rounded-2xl p-6 shadow-lg cursor-pointer transition-transform duration-500 
              ${
                activeCard === idx
                  ? "rotate-y-180"
                  : ""
              } group border-2 border-transparent hover:border-purple-500`}
            style={{
              transformStyle: "preserve-3d",
              perspective: 1000,
            }}
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ scale: 1.03 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            onClick={() =>
              setActiveCard((prev) => (prev === idx ? null : idx))
            }
            animate={
              activeCard === idx
                ? { rotateY: 180 }
                : { rotateY: 0 }
            }
          >
            {/* Glowing border effect */}
            <div className="absolute inset-0 rounded-2xl border border-purple-500 animate-pulse pointer-events-none z-0" />

            <div className="relative z-10">
              <p className="text-gray-300 italic mb-4">&ldquo;{t.message}&rdquo;</p>
              <h3 className="text-white text-lg font-semibold">{t.name}</h3>
              <p className="text-gray-400 text-sm">{t.role}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
