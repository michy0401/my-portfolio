'use client';

import { motion } from 'framer-motion';
import { Home, Briefcase, Mail } from 'lucide-react';
import Link from 'next/link';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link href="/" className="text-xl font-bold tracking-tighter text-white">
              MICHELLE A. | SOFTWARE & BUSINESS<span className="text-neutral-500">.</span>
            </Link>
          </motion.div>

          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex space-x-8"
          >
            <Link href="/" className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
              <Home size={16} /> Menu
            </Link>
            <Link href="#work" className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
              <Briefcase size={16} /> Proyectos
            </Link>
            <Link href="#contact" className="text-neutral-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium">
              <Mail size={16} /> Contacto
            </Link>
          </motion.nav>
        </div>
      </div>
    </header>
  );
}
