'use client';

import { motion } from 'framer-motion';
import { Button } from '@/shared/ui/button';
import { ArrowRight } from 'lucide-react';

export function CtaSection() {
  return (
    <section
      id="cta"
      className="py-32 px-4"
      aria-labelledby="cta-heading"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-4xl glass rounded-3xl p-12 text-center space-y-6 glow"
      >
        <h2
          id="cta-heading"
          className="text-4xl md:text-5xl font-extrabold tracking-tight"
        >
          Listo para
          <span className="text-gradient"> empezar</span>?
        </h2>
        <p className="text-[var(--color-text-muted)] max-w-xl mx-auto text-lg">
          Clona el repositorio, configura tu .env y despliega en Vercel en menos de 5 minutos.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg">
            Deploy en Vercel <ArrowRight size={18} />
          </Button>
          <Button size="lg" variant="secondary">
            Ver documentación
          </Button>
        </div>
      </motion.div>
    </section>
  );
}
