"use client";

import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";

export default function PricingSection() {
  const plans = [
    {
      name: "Basic",
      price: "₹499/month",
      features: ["1 Campaign", "Basic Analytics", "Email Support"],
    },
    {
      name: "Standard",
      price: "₹999/month",
      features: ["5 Campaigns", "Advanced Analytics", "Priority Support"],
    },
    {
      name: "Premium",
      price: "₹1999/month",
      features: ["Unlimited Campaigns", "AI Insights", "24/7 Dedicated Support"],
    },
  ];

  return (
    <section className="bg-gray-900 py-24 flex flex-col justify-center items-center min-h-screen">
      {/* Animated Underlined Title */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="relative inline-block mb-16"
      >
        <h2 className="text-3xl md:text-5xl font-extrabold text-white">
          Pricing
        </h2>
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "100%" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="h-1 mt-2 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500"
        />
      </motion.div>

      {/* Pricing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 px-6 max-w-6xl">
        {plans.map((plan, idx) => (
          <motion.div
            key={idx}
            className="relative group transform-gpu"
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.2 }}
            whileHover={{
              scale: 1.05,
              y: -10,
              rotateX: 5,
              rotateY: -5,
              boxShadow: "0 20px 40px rgba(168, 85, 247, 0.4)",
            }}
          >
            {/* Animated Border */}
            <div className="absolute inset-0 rounded-2xl p-[2px] bg-gradient-to-r from-purple-500 via-pink-500 to-purple-500 animate-border opacity-0 group-hover:opacity-100 transition-opacity duration-500">
              <div className="w-full h-full rounded-2xl bg-gray-800" />
            </div>

            {/* Card */}
            <div className="relative rounded-2xl p-8 shadow-lg bg-gray-800 border border-gray-700 z-10">
              <h3 className="text-white text-2xl font-bold mb-4 text-center">
                {plan.name}
              </h3>
              <p className="text-3xl font-extrabold mb-6 text-center text-purple-400">
                {plan.price}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-center text-gray-200">
                    <CheckCircle className="text-green-400 w-5 h-5 mr-2" />
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.button
                className="w-full py-3 rounded-full bg-purple-500 hover:bg-purple-600 text-white font-semibold"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Choose Plan
              </motion.button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
