import { aboutPage } from '@/data/content';
import { pageMetadata } from '@/data/brand';
import Image from 'next/image';
import Link from 'next/link';
import { Navigation } from '@/app/components/Navigation';
import { Footer } from '@/app/components/Footer';
import { PageHero } from '@/app/components/PageHero';
import { ExperienceTimeline } from '@/app/components/ExperienceTimeline';

export const metadata = pageMetadata({
  title: 'About - Cullum & Co',
  description:
    'Scott Cullum started in graphic design and got into code to make his work respond. He has worked at Under Armour, AKQA, Red Antler and WWT.',
  path: '/about',
});

export default function AboutPage() {
  const { hero, scanner, sections } = aboutPage;
  return (
    <>
      <Navigation />
      <main id="main-content">
        <PageHero {...hero} />

        <section className="bg-mint" aria-labelledby="scanner-heading">
          <div className="grid lg:grid-cols-12">
            <div className="relative aspect-[1086/712] lg:col-span-7 lg:aspect-auto lg:min-h-[34rem]">
              <Image
                src={scanner.src}
                alt={scanner.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center px-5 py-12 sm:px-8 lg:col-span-5 lg:px-14">
              <h2
                id="scanner-heading"
                className="mb-6 text-3xl font-bold leading-tight tracking-[-0.03em] md:text-4xl"
              >
                {scanner.heading}
              </h2>
              <div className="max-w-prose space-y-5 text-lg leading-relaxed">
                {scanner.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-10 md:py-24">
          <div className="md:col-span-4">
            <div className="relative aspect-square max-w-sm overflow-hidden md:sticky md:top-28">
              <Image
                src="/images/scott-cullum.jpg"
                alt="Scott Cullum"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>
          <div className="space-y-14 md:col-span-8">
            {sections.map((section) => (
              <section key={section.id} id={section.id} className="border-t border-ink pt-5">
                <h2 className="mb-6 text-3xl font-bold leading-tight tracking-[-0.03em]">
                  {section.heading}
                </h2>
                <div className="max-w-prose space-y-5 text-lg leading-relaxed">
                  {section.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>

        <ExperienceTimeline />

        <div className="shell pb-16 md:pb-24">
          <Link href="/services" className="text-link text-xl">
            See how a first project works
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
