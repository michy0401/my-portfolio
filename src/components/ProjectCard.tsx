'use client';

import { useState } from 'react';
import { Project } from '../types';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Calendar, Layers, ArrowUpRight } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import ProjectModal from './ProjectModal';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

interface ProjectCardProps {
  project: Project;
  isBento?: boolean;
}

export default function ProjectCard({ project, isBento = false }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4 }}
        className={cn(
          "group relative overflow-hidden rounded-3xl glass-card flex flex-col h-full",
          isBento ? "md:col-span-2 md:row-span-2" : "col-span-1 border-white/5"
        )}
      >
        <div className={cn("relative w-full overflow-hidden", isBento ? "h-64 sm:h-80 md:h-96" : "h-56")}>
          <div className="absolute inset-0 bg-neutral-900 animate-pulse" /> {/* Placeholder while loading */}
          <Image
            src={project.image_url || project.imageUrl || '/project-1.jpg'}
            alt={project.title || 'Project image'}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-black/40 to-transparent" />
        </div>

        <div className="flex flex-col flex-grow p-6 relative z-10 -mt-16">
          <h3 className={cn("font-semibold text-white mb-2", isBento ? "text-3xl" : "text-xl")}>
            {project.title}
          </h3>
          
          <p className="line-clamp-3 text-neutral-400 text-sm mb-4 leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap items-center gap-2 mb-6 flex-grow content-start">
            {project.stack.slice(0, isBento ? 5 : 3).map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 text-xs font-medium bg-white/5 text-neutral-300 rounded-lg border border-white/5 backdrop-blur-sm"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > (isBento ? 5 : 3) && (
              <span className="px-2.5 py-1 text-xs font-medium text-neutral-500">
                +{project.stack.length - (isBento ? 5 : 3)}
              </span>
            )}
          </div>

          <button
            onClick={() => setIsModalOpen(true)}
            className="mb-4 flex items-center justify-center w-full gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-neutral-800 text-white text-sm font-medium transition-colors backdrop-blur-md"
          >
            Ver detalles <ArrowUpRight size={16} />
          </button>

          <div className="flex items-center justify-between text-xs font-medium text-neutral-500 border-t border-white/5 pt-4 mt-auto">
            <div className="flex items-center gap-1.5">
              <Layers size={14} />
              <span>{(project.categories?.slug || project.categorySlug || 'unknown').replace('-', ' ').toUpperCase()}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar size={14} />
              <span>{project.duration}</span>
            </div>
          </div>
        </div>
      </motion.div>

      <ProjectModal 
        project={project} 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}
