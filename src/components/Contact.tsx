'use client';

import { Mail, MessageSquare, ArrowUpRight } from 'lucide-react';
import Link from 'next/link';

const LinkedinIcon = ({ size = 24, className = "" }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" />
  </svg>
);

import { siteConfig } from '../config';

export default function Contact() {
  const contactLinks = [
    {
      title: 'Email',
      value: 'Contáctame por correo',
      icon: Mail,
      href: `mailto:${siteConfig.email}`,
      color: 'hover:border-blue-500/50',
      iconColor: 'text-blue-400'
    },
    {
      title: 'LinkedIn',
      value: 'Conecta conmigo',
      icon: LinkedinIcon,
      href: siteConfig.linkedinUrl,
      color: 'hover:border-sky-500/50',
      iconColor: 'text-sky-400'
    },
    {
      title: 'WhatsApp',
      value: 'Mensaje directo',
      icon: MessageSquare,
      href: siteConfig.whatsappUrl,
      color: 'hover:border-emerald-500/50',
      iconColor: 'text-emerald-400'
    }
  ];

  return (
    <section id="contact" className="py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background glow subtlety */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-64 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Construyamos soluciones de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">
              alto impacto.
            </span>
          </h2>
          <p className="text-neutral-400 text-lg max-w-2xl mx-auto">
            ¿Listo para optimizar tus procesos o transformar tus datos en decisiones estratégicas? Estoy disponible para nuevas oportunidades y consultorías técnicas.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {contactLinks.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group glass-card p-8 rounded-3xl flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-2 cursor-pointer ${item.color}`}
            >
              <div className={`p-4 rounded-full bg-white/5 mb-6 transition-transform duration-300 group-hover:scale-110 border border-white/5 ${item.iconColor}`}>
                <item.icon size={32} />
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-neutral-400 mb-6 font-medium">{item.value}</p>

              <div className="mt-auto flex items-center gap-2 text-sm font-semibold text-neutral-300 group-hover:text-white transition-colors">
                Connect <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
