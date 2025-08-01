"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQSection() {
  const [question, setQuestion] = useState("");
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim()) {
      setShowPopup(true);
      setTimeout(() => setShowPopup(false), 3000);
      setQuestion("");
    }
  };

  return (
    <section className="p-12 text-center relative bg-gray-900 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="relative inline-block mb-8">
          <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
          {/* Animated Gradient Underline */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="h-1 mt-1 origin-left bg-gradient-to-r from-purple-600 via-pink-500 to-purple-400 rounded-full"
          />
        </div>

        <form onSubmit={handleSubmit} className="max-w-xl mx-auto">
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Type your question here..."
            className="w-full p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 transition text-black font-semibold text-base"
          />
          <button
            type="submit"
            className="mt-4 px-6 py-3 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 transition"
          >
            Submit
          </button>
        </form>
      </motion.div>

      {/* Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.8 }}
            transition={{ duration: 0.4 }}
            className="fixed bottom-10 left-1/2 transform -translate-x-1/2 bg-purple-600 text-white px-6 py-4 rounded-xl shadow-lg z-50"
          >
            Your question has been sent!
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
