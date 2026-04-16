'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const CATEGORIES = [
  { name: 'All', slug: '' },
  { name: 'Web Apps', slug: 'web-apps' },
  { name: 'Mobile', slug: 'mobile' },
  { name: 'Dashboards', slug: 'dashboards' },
  { name: 'Landing Pages', slug: 'landing-pages' },
];

export default function FilterBar() {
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
    <div className="flex justify-center mb-12">
      <div className="glass-card flex p-1 rounded-2xl gap-1">
        {CATEGORIES.map((category) => {
          const isActive = currentCategory === category.slug;
          return (
            <button
              key={category.name}
              onClick={() => handleFilter(category.slug)}
              className={cn(
                "relative px-4 py-2 text-sm font-medium rounded-xl transition-all duration-300",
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
