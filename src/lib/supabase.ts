import { createClient } from '@supabase/supabase-js';
import { Project, Category } from '../types';

// Ensure environment variables are populated, fallback to empty strings if not to prevent crash
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

export async function getCategories() {
    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name', { ascending: true });

    if (error) {
        console.error('Error fetching categories:', error);
        return [];
    }

    return (data || []) as Category[];
}



export async function getProjects(categoryId?: string) {
    let query = supabase
        .from('projects')
        .select('*, categories(*)')
        // CAMBIO AQUÍ: Cambiamos 'date' por 'created_at'
        .order('priority', { ascending: false })
        .order('created_at', { ascending: false });

    if (categoryId) {
        query = query.eq('category_id', categoryId);
    }

    const { data, error } = await query;

    if (error) {
        console.error('Error fetching projects:', error);
        // ... tu lógica de fallback o return
    }

    return data as Project[];
}

function getSampleProjects(categorySlug?: string): Project[] {
    const samples: Project[] = [
        {
            id: '1',
            title: 'Enterprise Fintech Platform',
            description: 'A comprehensive backoffice platform for financial operations, featuring real-time analytics, user management, and seamless integrations.',
            imageUrl: '/project-1.jpg',
            stack: ['Next.js', 'Tailwind CSS', 'Supabase', 'Framer Motion'],
            duration: '4 months',
            categorySlug: 'web-apps',
            priority: 5,
            date: '2026-03-10'
        },
        {
            id: '2',
            title: 'HealthCare Analytics Dashboard',
            description: 'Data visualization tool for healthcare professionals. Features robust reporting and complex data grids.',
            imageUrl: '/project-2.jpg',
            stack: ['React', 'TypeScript', 'Prisma'],
            duration: '3 months',
            categorySlug: 'dashboards',
            priority: 4,
            date: '2026-02-15'
        },
        {
            id: '3',
            title: 'E-Commerce Mobile App',
            description: 'Cross-platform mobile application with sleek UI/UX, integrated payment gateways, and real-time inventory.',
            imageUrl: '/project-3.jpg',
            stack: ['React Native', 'Node.js', 'PostgreSQL'],
            duration: '6 months',
            categorySlug: 'mobile',
            priority: 3,
            date: '2026-01-20'
        },
        {
            id: '4',
            title: 'SaaS Marketing Site',
            description: 'High-conversion landing page with modern dark mode aesthetics and complex micro-animations.',
            imageUrl: '/project-4.jpg',
            stack: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
            duration: '1 month',
            categorySlug: 'landing-pages',
            priority: 5,
            date: '2025-12-05'
        }
    ];

    if (categorySlug) {
        return samples.filter(p => p.categorySlug === categorySlug);
    }
    return samples.sort((a, b) => b.priority - a.priority || new Date(b.date).getTime() - new Date(a.date).getTime());
}
