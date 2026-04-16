import { getProjects } from '@/src/lib/supabase';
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
  // Await searchParams in Next 15+ (in Next 14 it's recommended to await or extract cautiously)
  const resolvedParams = await searchParams;
  const categorySlug = typeof resolvedParams.category === 'string' ? resolvedParams.category : undefined;

  const projects = await getProjects(categorySlug);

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

          <FilterBar />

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
