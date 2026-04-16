'use client';

import { Project } from '../types';
import ProjectCard from './ProjectCard';
import { AnimatePresence } from 'framer-motion';

interface ProjectGridProps {
  projects: Project[];
}

export default function ProjectGrid({ projects }: ProjectGridProps) {
  if (!projects || projects.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-neutral-500">
        <p className="text-lg">No projects found for this category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto auto-rows-[minmax(0,1fr)]">
      <AnimatePresence mode="popLayout">
        {projects.map((project) => {
          // Priority 5 means it spans 2 columns on tablet/desktop to form a bento grid
          const isBento = project.priority === 5;
          return <ProjectCard key={project.id} project={project} isBento={isBento} />;
        })}
      </AnimatePresence>
    </div>
  );
}
