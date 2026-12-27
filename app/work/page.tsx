import { workPage } from '@/data/content';
import { pageMetadata } from '@/data/brand';
import Link from 'next/link';
import Image from 'next/image';
import { Navigation } from '@/app/components/Navigation';
import { Footer } from '@/app/components/Footer';
import { Folio } from '@/app/components/Folio';
import { PageHero } from '@/app/components/PageHero';

export const metadata = pageMetadata({
  title: 'Work - Cullum & Co',
  description:
    'Interactive work by Scott Cullum, including WWF Together and Verizon Express Store at AKQA, projects at World Wide Technology and independent experiments.',
  path: '/work',
});

export default function WorkPage() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <PageHero {...workPage.hero} />

        {workPage.groups.map((group, groupIndex) => (
          <section key={group.company} className="shell pb-16 md:pb-24">
            <Folio label={group.label} number={`0${groupIndex + 1}`} />
            <h2 className="mb-10 text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:mb-14 md:text-5xl">
              {group.heading}
            </h2>
            <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
              {workPage.projects
                .filter((project) => project.company === group.company)
                .map((project) => (
                  <Link key={project.slug} href={`/work/${project.slug}`} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden bg-mint">
                      <Image
                        src={project.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                    <div className="mt-4 border-t border-ink pt-4">
                      <h3 className="mb-3 text-2xl font-bold leading-tight tracking-[-0.02em] underline-offset-4 group-hover:underline md:text-3xl">
                        {project.name}
                      </h3>
                      <p className="max-w-prose text-lg leading-relaxed">{project.tagline}</p>
                    </div>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </main>
      <Footer />
    </>
  );
}
