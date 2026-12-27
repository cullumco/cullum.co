import { timelinePage } from '@/data/content';
import { Folio } from './Folio';

function DetailList({ heading, items }: { heading: string; items?: string[] }) {
  if (!items?.length) return null;
  return (
    <div className="mt-7">
      <h4 className="credit mb-3">{heading}</h4>
      <ul className="list-['/__'] space-y-2 pl-5 leading-relaxed marker:font-mono">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export function ExperienceTimeline() {
  const { hero, timeline, education } = timelinePage;
  return (
    <section className="shell py-16 md:py-24" aria-labelledby="experience-heading">
      <Folio label="Professional experience" />
      <h2
        id="experience-heading"
        className="mb-5 text-4xl font-bold leading-tight tracking-[-0.03em] md:text-5xl"
      >
        {hero.title}
      </h2>
      <p className="mb-12 max-w-prose text-lg leading-relaxed md:mb-16">{hero.subtitle}</p>

      <ol>
        {timeline.map((item) => (
          <li
            key={`${item.period}-${item.company}`}
            className="grid gap-4 border-t border-ink py-8 md:grid-cols-12 md:gap-10 md:py-10"
          >
            <p className="credit pt-1 md:col-span-4">{item.period}</p>
            <div className="md:col-span-8">
              <h3 className="text-2xl font-bold leading-tight tracking-[-0.02em]">{item.role}</h3>
              <p className="mt-1 text-lg">
                {item.companyUrl ? (
                  <a
                    href={item.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline underline-offset-4 hover:decoration-2"
                  >
                    {item.company}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  item.company
                )}
              </p>
              <p className="mt-1">{item.location}</p>
              {item.description.length > 0 && (
                <div className="mt-6 max-w-prose space-y-4 leading-relaxed">
                  {item.description.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              )}
              <DetailList heading="Highlights" items={item.highlights} />
              <DetailList heading="Core focus areas" items={item.focus} />
              <DetailList heading="Select clients" items={item.clients} />
            </div>
          </li>
        ))}
      </ol>

      <div className="grid gap-4 border-y border-ink py-8 md:grid-cols-12 md:gap-10">
        <h3 className="credit pt-1 md:col-span-4">Education / {education.period}</h3>
        <p className="text-2xl font-bold leading-tight tracking-[-0.02em] md:col-span-8">
          {education.school}
        </p>
      </div>
    </section>
  );
}
