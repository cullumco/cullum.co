import Link from 'next/link';
import { Navigation } from './components/Navigation';
import { Footer } from './components/Footer';
import { PageHero } from './components/PageHero';

export const metadata = {
  title: 'Page Not Found - Cullum & Co',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main id="main-content">
        <PageHero
          label="404"
          title={{ lead: 'This page isn’t', strip: 'here.' }}
          intro="The page you’re looking for doesn’t exist or has moved."
        />
        <div className="shell flex flex-wrap items-center gap-8 pb-24">
          <Link href="/" className="button">
            Go to the homepage
          </Link>
          <Link href="/work" className="text-link">
            See the work
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
