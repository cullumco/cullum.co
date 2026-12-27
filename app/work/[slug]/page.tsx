import { workPage, siteMeta } from '@/data/content';
import { pageMetadata } from '@/data/brand';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Navigation } from '@/app/components/Navigation';
import { Footer } from '@/app/components/Footer';
import { Folio } from '@/app/components/Folio';

interface PageProps {
  params: {
    slug: string;
  };
}

type Project = (typeof workPage.projects)[number];

/** Search and sharing copy. Falls back to the visible tagline. */
function descriptionOf(project: Project) {
  return ('description' in project && project.description) || project.tagline;
}

export async function generateStaticParams() {
  return workPage.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const project = workPage.projects.find((p) => p.slug === params.slug);

  if (!project) {
    return {
      title: 'Project Not Found - Cullum & Co',
    };
  }

  return pageMetadata({
    title: `${project.name} - Cullum & Co`,
    description: descriptionOf(project),
    path: `/work/${project.slug}`,
    type: 'article',
  });
}

export default function ProjectPage({ params }: PageProps) {
  const project = workPage.projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const [introduction, ...sections] = project.sections;

  const isIndependent = project.company === siteMeta.name;
  const scott = {
    '@type': 'Person',
    name: 'Scott Cullum',
    '@id': `${siteMeta.url}/about#scott-cullum`,
    url: `${siteMeta.url}/about`,
  };
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.name,
    description: descriptionOf(project),
    // Scott is one contributor to agency and employer work, not its author.
    ...(isIndependent ? { author: scott } : { contributor: scott }),
    publisher: { '@type': 'Organization', name: project.company },
    url: `${siteMeta.url}/work/${project.slug}`,
    image: `${siteMeta.url}${project.image}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Navigation />
      <main id="main-content" className="shell pb-16 pt-28 md:pb-24 lg:pt-32">
        <Folio
          label={isIndependent ? 'Independent experiment / Scott Cullum' : `Scott Cullum at ${project.company}`}
        />

        <header className="mb-12 grid gap-8 md:mb-16 lg:grid-cols-12 lg:gap-10">
          <h1 className="headline lg:col-span-7">{project.name}</h1>
          <div className="lg:col-span-5 lg:pt-2">
            <p className="max-w-[34rem] text-2xl font-bold leading-snug tracking-[-0.02em]">
              {project.tagline}
            </p>
            {introduction && (
              <div className="mt-6 max-w-prose space-y-5 text-lg leading-relaxed">
                {introduction.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            )}
            {'externalUrl' in project && project.externalUrl && (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-link mt-6"
              >
                {('externalLabel' in project && project.externalLabel) || 'Read full case study →'}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        </header>

        <div className="relative -mx-5 aspect-video bg-ink sm:mx-0">
          {'videoUrl' in project && project.videoUrl ? (
            <iframe
              src={project.videoUrl}
              title={`${project.name} video`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <Image
              src={project.image}
              alt={project.imageAlt}
              fill
              sizes="(max-width: 1440px) 100vw, 1312px"
              className="object-cover"
              priority
            />
          )}
        </div>

        <div className="mt-12 md:mt-16">
          {sections.map((section) => (
            <section
              key={section.heading}
              className="grid gap-5 border-t border-ink py-8 md:grid-cols-12 md:gap-10 md:py-12"
            >
              <h2 className="text-3xl font-bold leading-tight tracking-[-0.03em] md:col-span-5">
                {section.heading}
              </h2>
              <div className="max-w-prose space-y-5 text-lg leading-relaxed md:col-span-7">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </section>
          ))}
        </div>

        <div className="border-t border-ink pt-6">
          <Link href="/work" className="text-link text-xl">
            Back to all the work
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
