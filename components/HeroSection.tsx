"use client";

import { motion, HTMLMotionProps } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center text-center bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 px-6 md:px-12 overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Hero Content */}
      <motion.div
        {...({
          className: "relative z-10",
          initial: { opacity: 0, y: 40, rotateX: -20 },
          animate: { opacity: 1, y: 0, rotateX: 0 },
          transition: { duration: 1, ease: "easeOut" },
        } as HTMLMotionProps<"div">)}
      >
        {/* Heading with underline */}
        <div className="relative inline-block">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-7xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 drop-shadow-lg"
            initial={{ opacity: 0, y: 20, rotateX: -15 }}
            animate={{
              opacity: 1,
              y: [0, -5, 5, -5, 0],
              rotateX: [0, 10, -10, 10, 0],
            }}
            transition={{
              duration: 3,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "mirror",
            }}
          >
            Elevate Your Brand with AI
          </motion.h1>

          <motion.div
            className="absolute left-0 bottom-0 h-[2px] w-full bg-gradient-to-r from-pink-500 to-purple-500"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ transformOrigin: "left" }}
          />
        </div>

        {/* Bouncy Paragraph Animation */}
        <motion.p
          className="text-base sm:text-lg md:text-xl text-gray-300 max-w-xl mx-auto mt-6 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{
            opacity: 1,
            y: [0, -4, 4, -2, 2, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            repeatType: "mirror",
            ease: "easeInOut",
          }}
        >
          Transform your marketing campaigns with AI-powered tools that deliver
          smarter, faster, and more impactful results.
        </motion.p>

        {/* CTA Button */}
        <motion.button
          {...({
            whileHover: { scale: 1.1 },
            whileTap: { scale: 0.95 },
            className:
              "px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full text-white font-semibold shadow-lg hover:shadow-xl transition-all",
          } as HTMLMotionProps<"button">)}
        >
          Get Started
        </motion.button>
      </motion.div>
    </section>
  );
}
