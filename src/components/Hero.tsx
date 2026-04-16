'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative py-32 overflow-hidden mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative z-10 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs font-medium text-neutral-300 mb-8"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          Disponible para nuevas oportunidades
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white"
        >
          Soluciones tecnológicas <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-neutral-300 to-neutral-600">
            diseñadas para generar impacto real.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="max-w-2xl text-lg md:text-xl text-neutral-400 mb-10"
        >
          Ingeniera de Software y Estratega de Datos enfocada en crear productos escalables que transforman información compleja en valor estratégico para las empresas.
        </motion.p>

      </div>
    </section>
  );
}
