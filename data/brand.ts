import type { Metadata } from 'next';
import { siteMeta } from './content';

// Shared by every page so case-study metadata cannot override the sharing card.
export const socialImage = {
  url: '/images/cullum-and-co-share.jpg',
  width: 1200,
  height: 630,
  alt: 'Cullum & Co. Some ideas need to be made before they can be understood. Beside it, a print of a microphone at a Baltimore window.',
};

/** One place for a page's title, description, canonical URL and social previews. */
export function pageMetadata({
  title,
  description,
  path,
  type = 'website',
}: {
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'article';
}): Metadata {
  const url = `${siteMeta.url}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteMeta.name,
      locale: 'en_US',
      type,
      images: [socialImage],
    },
    twitter: { card: 'summary_large_image', title, description, images: [socialImage] },
  };
}
