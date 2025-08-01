"use client";

import { motion } from "framer-motion";
import { FaBolt, FaCloud, FaLock } from "react-icons/fa";

export default function FeaturesSection() {
  const features = [
    {
      icon: <FaBolt />,
      title: "Lightning Fast",
      desc: "Optimize campaigns to run with maximum speed and efficiency.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Powered",
      desc: "Manage your campaigns securely from anywhere in the world.",
    },
    {
      icon: <FaLock />,
      title: "Highly Secure",
      desc: "Your data and campaigns remain private and fully protected.",
    },
  ];

  return (
    <section className="py-24 px-6 md:px-12 bg-gray-900 text-center">
      {/* Title with animated underline */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-16 relative inline-block"
      >
        <h2 className="text-3xl md:text-5xl font-bold text-white whitespace-nowrap relative z-10">
          Powerful Features
        </h2>

        {/* Underline - spaced with mt-2 to give vertical gap */}
        <motion.span
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="absolute left-0 w-full h-1 mt-2 bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 origin-left"
          style={{ top: "100%" }} // positions the underline just below the text
        />
      </motion.div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 max-w-6xl mx-auto perspective-1000">
        {features.map((f, i) => (
          <motion.div
            key={i}
            className="relative group"
            initial={{ opacity: 0, y: 60, rotateX: 20, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: i * 0.2 }}
            whileHover={{
              scale: 1.05,
              rotateX: 10,
              rotateY: -10,
              boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)",
            }}
          >
            {/* Animated Border */}
            <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 animate-border opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="w-full h-full rounded-2xl bg-gray-800" />
            </div>

            {/* Card Content */}
            <div className="relative p-8 bg-gray-800 rounded-2xl text-center border border-gray-700 z-10">
              <div className="text-6xl mb-6 text-purple-500">{f.icon}</div>
              <h3 className="text-xl font-bold mb-3 text-white">{f.title}</h3>
              <p className="text-gray-400">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
