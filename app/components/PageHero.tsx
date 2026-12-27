import { Folio } from './Folio';

export function PageHero({
  label,
  title,
  intro,
}: {
  label: string;
  title: string | { lead: string; strip: string };
  intro: string;
}) {
  return (
    <header className="shell pb-16 pt-28 md:pb-24 lg:pt-32">
      <Folio label={label} />
      <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
        <h1 className="headline lg:col-span-7">
          {typeof title === 'string' ? (
            title
          ) : (
            <>
              {title.lead} <span className="strip">{title.strip}</span>
            </>
          )}
        </h1>
        <p className="max-w-[34rem] text-lg leading-relaxed md:text-xl md:leading-relaxed lg:col-span-5">
          {intro}
        </p>
      </div>
    </header>
  );
}
