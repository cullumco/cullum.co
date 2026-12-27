import { homePage } from '@/data/content';
import { ScanPrint } from './ScanPrint';

export function Home() {
  const { hero } = homePage;
  return (
    <section id="home" className="shell pb-16 pt-28 md:pb-24 lg:pt-36">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <p className="credit mb-6">{hero.eyebrow}</p>
          <h1 className="text-[2.375rem] font-bold leading-[1.04] tracking-[-0.035em] min-[390px]:text-[2.75rem] sm:text-6xl lg:text-[clamp(2.75rem,4vw,3.75rem)]">
            {hero.title.lead} <span className="strip">{hero.title.strip}</span>
          </h1>
          <p className="mt-8 max-w-[34rem] text-lg leading-relaxed md:text-xl md:leading-relaxed">
            {hero.intro}
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-5">
            <a href={hero.primary.href} className="button">
              {hero.primary.label}
            </a>
            <a href={hero.secondary.href} className="text-link">
              {hero.secondary.label}
            </a>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ScanPrint {...hero.print} />
        </div>
      </div>
    </section>
  );
}
