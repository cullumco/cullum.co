import { homePage } from '@/data/content';
import { Folio } from './Folio';

export function HowIHelp() {
  const { heading, items } = homePage.howIHelp;
  return (
    <section className="bg-pine py-16 text-paper md:py-24" aria-labelledby="bring-me-in">
      <div className="shell">
        <Folio label="Working together" number="01" />
        <h2 id="bring-me-in" className="headline mb-12 md:mb-20">
          {heading}
        </h2>
        <ol>
          {items.map((item, index) => (
            <li
              key={item.title}
              className="grid gap-x-10 gap-y-4 border-t border-paper/50 py-8 md:grid-cols-12 md:py-10"
            >
              <h3 className="flex items-start gap-4 text-2xl font-bold leading-tight tracking-[-0.02em] md:col-span-6 lg:text-3xl">
                <span
                  aria-hidden="true"
                  className="shrink-0 bg-marigold px-2 py-1 font-mono text-base font-normal tracking-normal text-ink"
                >
                  0{index + 1}
                </span>
                {item.title}
              </h3>
              <p className="max-w-prose text-lg leading-relaxed md:col-span-6">{item.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
