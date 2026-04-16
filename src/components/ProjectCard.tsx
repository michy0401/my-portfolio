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
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <motion.div
        whileHover={{ y: -5 }}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95 }}
        transition={{ duration: 0.4 }}
        className="group relative overflow-hidden rounded-3xl glass-card flex flex-col h-full col-span-1 border-white/5"
      >
        <div className="relative w-full h-48 overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-neutral-900 animate-pulse" /> {/* Placeholder while loading */}
          <Image
            src={project.image_url || project.imageUrl || '/project-1.jpg'}
            alt={project.title || 'Project image'}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

        <div className="flex flex-col flex-grow p-6 z-10 w-full bg-[#0a0a0a]/50">
          {/* Main content wrapped in flex-grow to push footer down */}
          <div className="flex-grow flex flex-col">
            <div className="h-14 mb-2">
              <h3 className="font-semibold text-white text-xl line-clamp-2">
                {project.title}
              </h3>
            </div>
            
            <div className="h-24 overflow-hidden mb-4 relative shrink-0 flex flex-col gap-1.5">
              <p className="text-neutral-400 text-sm leading-relaxed">
                {project.description}
              </p>
              {project.nota_privacidad && (
                <p className="text-neutral-500 text-xs italic tracking-wide">
                  * {project.nota_privacidad}
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 mb-4 shrink-0 overflow-hidden min-h-8">
              {project.stack.slice(0, 3).map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 text-xs font-medium bg-white/5 text-neutral-300 rounded-lg border border-white/5 backdrop-blur-sm"
                >
                  {tech}
                </span>
              ))}
              {project.stack.length > 3 && (
                <span className="px-2.5 py-1 text-xs font-medium text-neutral-500">
                  +{project.stack.length - 3}
                </span>
              )}
            </div>
          </div>

          {/* Footer - Pushed to bottom */}
          <div className="mt-auto pt-6 border-t border-white/5 flex flex-col gap-4">
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center w-full gap-2 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-neutral-800 text-white text-sm font-medium transition-colors backdrop-blur-md"
            >
              Ver detalles <ArrowUpRight size={16} />
            </button>

            <div className="flex items-center justify-between text-xs font-medium text-neutral-500 pb-1">
              <div className="flex items-center gap-1.5 w-1/2 overflow-hidden">
                <Layers size={14} className="shrink-0" />
                <span className="truncate">{(project.categories?.slug || project.categorySlug || 'unknown').replace('-', ' ').toUpperCase()}</span>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <Calendar size={14} />
                <span>{project.development_time}</span>
              </div>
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
