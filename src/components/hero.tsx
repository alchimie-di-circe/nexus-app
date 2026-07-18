"use client";

import { motion } from 'framer-motion';

export function Hero() {
  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center">
      <section className="text-center space-y-6 px-6">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl md:text-7xl font-bold tracking-tight"
        >
          Nexus App
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-white/70"
        >
          Experiencia web de nueva generación con Next.js 15, Tailwind 4, animaciones fluidas y arquitectura escalable.
        </motion.p>
      </section>
    </main>
  );
}
