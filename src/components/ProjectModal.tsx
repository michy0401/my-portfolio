'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Layers, ExternalLink } from 'lucide-react';
import Image from 'next/image';
import { Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    
    // Cleanup on unmount
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl z-10 flex flex-col hide-scrollbar bg-neutral-950/80"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/40 hover:bg-white/10 text-white backdrop-blur-md transition-colors border border-white/5"
            >
              <X size={20} />
            </button>

            <div className="relative w-full h-64 sm:h-80 md:h-96 flex-shrink-0">
               <div className="absolute inset-0 bg-neutral-900 animate-pulse" />
               <Image
                  src={project.image_url || project.imageUrl || '/project-1.jpg'}
                  alt={project.title || 'Project image'}
                  fill
                  sizes="(max-width: 1200px) 100vw, 1200px"
                  className="object-cover"
                />
               <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/90 via-black/40 to-transparent" />
            </div>

            <div className="p-6 sm:p-10 -mt-20 relative z-10 flex-1 flex flex-col">
               <div className="flex flex-wrap items-center gap-3 mb-4">
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/10 text-xs font-semibold text-white">
                    <Layers size={14} />
                    <span>{(project.categories?.slug || project.categorySlug || 'unknown').replace('-', ' ').toUpperCase()}</span>
                  </div>
                  <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/5 text-xs font-medium text-neutral-300">
                    <Calendar size={14} />
                    <span>{project.development_time}</span>
                  </div>
               </div>

               <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
                 {project.title}
               </h2>

               <div className="prose prose-invert prose-neutral max-w-none mb-8">
                 <p className="text-neutral-300 text-lg leading-relaxed mix-blend-plus-lighter">
                   {project.description}
                 </p>
                 {project.nota_privacidad && (
                   <div className="mt-6 border-l-2 border-emerald-500/50 pl-4">
                     <p className="text-neutral-400 text-sm italic m-0">
                       {project.nota_privacidad}
                     </p>
                   </div>
                 )}
               </div>

               <div className="mt-auto pt-6 border-t border-white/10">
                 <h4 className="text-sm font-semibold text-white mb-4 uppercase tracking-wider">Technology Stack</h4>
                 <div className="flex flex-wrap items-center gap-2">
                   {project.stack.map((tech) => (
                     <span
                       key={tech}
                       className="px-3 py-1.5 text-sm font-medium bg-white/5 text-neutral-300 rounded-lg border border-white/5"
                     >
                       {tech}
                     </span>
                   ))}
                 </div>
               </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
