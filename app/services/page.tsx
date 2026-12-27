import { servicesPage } from '@/data/content';
import { pageMetadata } from '@/data/brand';
import Link from 'next/link';
import { Navigation } from '@/app/components/Navigation';
import { Footer } from '@/app/components/Footer';
import { Folio } from '@/app/components/Folio';
import { PageHero } from '@/app/components/PageHero';

export const metadata = pageMetadata({
  title: 'Services - Cullum & Co',
  description:
    'Bring Scott Cullum a live agency brief. Agree on one question, a fixed fee, scope and handoff date, and leave with a working prototype your client can try.',
  path: '/services',
});

function NumberedList({ items }: { items: { title: string; body: string }[] }) {
  return (
    <ol className="grid gap-x-10 md:grid-cols-2">
      {items.map((item, index) => (
        <li key={item.title} className="flex gap-4 border-t border-current py-7">
          <span
            aria-hidden="true"
            className="h-fit shrink-0 bg-marigold px-2 py-1 font-mono text-sm text-ink"
          >
            0{index + 1}
          </span>
          <div>
            <h3 className="mb-2 text-2xl font-bold leading-tight tracking-[-0.02em]">
              {item.title}
            </h3>
            <p className="max-w-prose text-lg leading-relaxed">{item.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

const sectionHeading =
  'mb-10 max-w-[18ch] text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:mb-14 md:text-5xl';

export default function ServicesPage() {
  const { hero, agreement, example, handoff, together } = servicesPage;
  return (
    <>
      <Navigation />
      <main id="main-content">
        <PageHero {...hero} />

        <section id={agreement.id} className="shell pb-16 md:pb-24">
          <Folio label={agreement.label} number="01" />
          <h2 className={sectionHeading}>{agreement.heading}</h2>
          <NumberedList items={agreement.items} />
        </section>

        <section className="bg-pine py-16 text-paper md:py-24" aria-labelledby="example-heading">
          <div className="shell">
            <Folio label={example.label} number="02" />
            <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-6">
                <h2 id="example-heading" className={sectionHeading}>
                  {example.heading}
                </h2>
                <div className="max-w-[34rem] space-y-5 text-lg leading-relaxed md:text-xl md:leading-relaxed">
                  {example.body.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <p className="credit mt-8 text-marigold">{example.note}</p>
              </div>
              <dl className="lg:col-span-6">
                {example.facts.map((fact) => (
                  <div key={fact.label} className="border-t border-paper/50 py-6 last:border-b">
                    <dt className="credit mb-3">{fact.label}</dt>
                    <dd className="text-xl font-bold leading-snug md:text-2xl md:leading-snug">
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section id={handoff.id} className="shell py-16 md:py-24">
          <Folio label={handoff.label} number="03" />
          <h2 className={sectionHeading}>{handoff.heading}</h2>
          <NumberedList items={handoff.items} />
        </section>

        <section id={together.id} className="shell pb-16 md:pb-24">
          <Folio label={together.label} number="04" />
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
            <h2 className="max-w-[14ch] text-4xl font-bold leading-[1.08] tracking-[-0.03em] md:text-5xl lg:col-span-6">
              {together.heading}
            </h2>
            <div className="max-w-prose space-y-5 text-lg leading-relaxed lg:col-span-6">
              {together.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              <Link href={together.cta.href} className="text-link">
                {together.cta.label}
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
