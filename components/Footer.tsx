'use client';
import React from 'react';
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <section className="p-12 text-center bg-gray-900 text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h1 className="text-xl font-semibold underline-animate inline-block">
          © 2025 AdMyBrand
        </h1>
      </motion.div>
    </section>
  );
}
