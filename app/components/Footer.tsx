import { footer, siteMeta } from '@/data/content';
import Link from 'next/link';
import { CopyEmail } from './CopyEmail';
import { Wordmark } from './Wordmark';

export function Footer() {
  return (
    <footer id="contact" className="scroll-mt-0 bg-marigold pb-10 pt-16 text-ink md:pt-24">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12">
          <h2 className="headline lg:col-span-6">{footer.heading}</h2>
          <div className="lg:col-span-6">
            <p className="mb-10 max-w-[34rem] text-lg leading-relaxed md:text-xl md:leading-relaxed">
              {footer.invitation}
            </p>
            <CopyEmail email={footer.email} />
            <a
              href={siteMeta.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="block border-b border-ink py-4 text-xl font-bold underline-offset-4 hover:underline"
            >
              {footer.linkedinLabel}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 md:mt-28">
          <Link href="/" aria-label={`${siteMeta.name} home`} data-closing-mark>
            <Wordmark className="-ml-2 w-56 md:w-72" />
          </Link>
          <div className="credit md:text-right">
            <p>{footer.tagline}</p>
            <p>
              © {new Date().getFullYear()} {siteMeta.name}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
