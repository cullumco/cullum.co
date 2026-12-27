import { homePage, workPage } from '@/data/content';
import Link from 'next/link';
import Image from 'next/image';
import { Folio } from './Folio';

const featuredProjects = homePage.featuredWork.projects.flatMap((feature) => {
  const project = workPage.projects.find(({ slug }) => slug === feature.slug);
  return project ? [{ ...project, ...feature }] : [];
});

export function Work() {
  const { heading, archive } = homePage.featuredWork;
  return (
    <section id="work" className="shell py-16 md:py-24" aria-labelledby="selected-work">
      <Folio label="Client work / AKQA" number="02" />
      <h2 id="selected-work" className="headline mb-12 md:mb-20">
        {heading}
      </h2>

      <div className="space-y-16 md:space-y-24">
        {featuredProjects.map((project, index) => (
          <article key={project.slug} className="grid gap-6 md:grid-cols-12 md:gap-10">
            <div className={`md:col-span-8 ${index % 2 ? 'md:order-2' : ''}`}>
              <div className="relative aspect-[16/10] overflow-hidden bg-mint">
                <Image
                  src={project.image}
                  alt={project.imageAlt}
                  fill
                  sizes="(max-width: 768px) 100vw, 66vw"
                  className="object-cover"
                />
              </div>
            </div>
            <div className="flex flex-col items-start border-t border-ink pt-4 md:col-span-4">
              <p className="credit mb-6">{project.credit}</p>
              <h3 className="mb-4 text-3xl font-bold leading-tight tracking-[-0.03em] lg:text-4xl">
                {project.name}
              </h3>
              <p className="mb-6 text-lg leading-relaxed">{project.description}</p>
              <Link href={`/work/${project.slug}`} className="text-link">
                {project.linkLabel}
              </Link>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-16 border-t border-ink pt-6 md:mt-24">
        <Link href={archive.href} className="text-link text-xl">
          {archive.label}
        </Link>
      </div>
    </section>
  );
}
