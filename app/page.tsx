import { getProjects, getCategories } from '@/src/lib/supabase';
import Navbar from '@/src/components/Navbar';
import Hero from '@/src/components/Hero';
import FilterBar from '@/src/components/FilterBar';
import ProjectGrid from '@/src/components/ProjectGrid';
import Contact from '@/src/components/Contact';
import Footer from '@/src/components/Footer';

// Forces the page to be dynamic so we can process searchParams correctly on the server
export const dynamic = 'force-dynamic';

interface PageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function Home({ searchParams }: PageProps) {
  const resolvedParams = await searchParams;
  const categorySlug = typeof resolvedParams.category === 'string' ? resolvedParams.category : undefined;
  
  const categories = await getCategories();
  
  // Resolve category id for Supabase query
  let categoryIdFilter: string | undefined = undefined;
  if (categorySlug) {
    const matchedCategory = categories.find(c => c.slug === categorySlug);
    if (matchedCategory) {
      categoryIdFilter = matchedCategory.id;
    }
  }

  const projects = await getProjects(categoryIdFilter);

  return (
    <>
      <Navbar />
      <main className="flex-1 flex flex-col">
        <Hero />

        <section id="work" className="py-20 px-4 sm:px-6 lg:px-8 bg-neutral-950/50">
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-white mb-4">
              Portafolio de Ingeniería & Datos
            </h2>
            <p className="text-neutral-400 text-center max-w-2xl">
              Implementaciones de software y Business Intelligence enfocadas en arquitecturas escalables, automatización de procesos y resolución de necesidades de negocio.
            </p>
          </div>

          <FilterBar dbCategories={categories} />

          <div className="mt-8">
            <ProjectGrid projects={projects} />
          </div>
        </section>

        <Contact />
      </main>

      <Footer />
    </>
  );
}
