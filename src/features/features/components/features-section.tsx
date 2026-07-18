'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, Cpu, Globe, Palette, Bot } from 'lucide-react';
import { cn } from '@/shared/lib/utils';

const features = [
  { icon: Zap,     title: 'Performance extrema',    desc: 'LCP < 2.5s, INP < 200ms, CLS < 0.1. Optimizado para Core Web Vitals.' },
  { icon: Shield,  title: 'Accesibilidad WCAG 2.2',  desc: 'ARIA completo, navegación por teclado, contraste AAA, screen readers.' },
  { icon: Cpu,     title: 'WebAssembly',             desc: 'Módulos críticos compilados a WASM para máxima velocidad de cómputo.' },
  { icon: Globe,   title: 'Edge SSR global',         desc: 'Renderizado en el edge con Vercel en < 50ms en cualquier región.' },
  { icon: Palette, title: 'Sistema de diseño',       desc: 'Tokens CSS, dark mode nativo, glassmorphism y tipografía variable.' },
  { icon: Bot,     title: 'IA generativa',           desc: 'Vercel AI SDK con streaming, asistente contextual y contenido dinámico.' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="relative py-32 px-4 overflow-hidden"
      aria-labelledby="features-heading"
    >
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-20 scroll-reveal">
          <h2
            id="features-heading"
            className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
          >
            Todo lo que necesitas,
            <br />
            <span className="text-gradient">en un solo stack</span>
          </h2>
          <p className="text-[var(--color-text-muted)] max-w-2xl mx-auto text-lg">
            Arquitectura moderna con las mejores prácticas de 2026, lista para producción.
          </p>
        </div>

        <motion.ul
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 list-none p-0 m-0"
          role="list"
        >
          {features.map(({ icon: Icon, title, desc }) => (
            <motion.li key={title} variants={item}>
              <article
                className={cn(
                  'glass rounded-2xl p-6 h-full group transition-all duration-300',
                  'hover:border-[var(--color-accent)] hover:glow hover:-translate-y-1',
                )}
              >
                <div className="mb-4 inline-flex p-3 rounded-xl bg-[var(--color-accent)] text-white group-hover:scale-110 transition-transform duration-200">
                  <Icon size={22} aria-hidden="true" />
                </div>
                <h3 className="font-bold text-lg mb-2">{title}</h3>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">{desc}</p>
              </article>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
