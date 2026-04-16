'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

import { Category } from '../types';

interface FilterBarProps {
  dbCategories: Category[];
}

export default function FilterBar({ dbCategories }: FilterBarProps) {
  const safeCategories = Array.isArray(dbCategories) ? dbCategories : [];
  const CATEGORIES = [{ name: 'All', slug: '' }, ...safeCategories];

  const searchParams = useSearchParams();
  const router = useRouter();
  
  const currentCategory = searchParams.get('category') || '';

  const handleFilter = (slug: string) => {
    if (slug === '') {
      router.push('/#work', { scroll: false });
    } else {
      router.push(`/?category=${slug}#work`, { scroll: false });
    }
  };

  return (
    <div className="flex justify-center mb-12 px-2 sm:px-6 w-full">
      <div className="glass-card flex flex-wrap justify-center p-1.5 rounded-2xl gap-1.5 sm:gap-2 shadow-sm border border-white/5">
        {CATEGORIES.map((category) => {
          const isActive = currentCategory === category.slug;
          return (
            <button
              key={category.name}
              onClick={() => handleFilter(category.slug)}
              className={cn(
                "relative px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-medium rounded-xl transition-all duration-300",
                isActive ? "text-white" : "text-neutral-500 hover:text-neutral-300"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="activeFilter"
                  className="absolute inset-0 bg-neutral-800 rounded-xl"
                  initial={false}
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
              <span className="relative z-10">{category.name}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
