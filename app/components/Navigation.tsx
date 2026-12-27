'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import Link from 'next/link';
import { nav, siteMeta } from '@/data/content';
import { Wordmark } from './Wordmark';

export function Navigation() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [contactActive, setContactActive] = useState(false);
  const [closingMarkVisible, setClosingMarkVisible] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const contact = document.getElementById('contact');
    const closingMark = document.querySelector('[data-closing-mark]');

    const contactObserver = new IntersectionObserver(
      ([entry]) => setContactActive(entry.isIntersecting),
      { rootMargin: '-50% 0px -50% 0px' },
    );
    // The masthead mark steps aside while the footer mark is on screen, so only
    // one reads at a time. It returns on the way back up.
    const markObserver = new IntersectionObserver(([entry]) =>
      setClosingMarkVisible(entry.isIntersecting),
    );

    if (contact) contactObserver.observe(contact);
    if (closingMark) markObserver.observe(closingMark);
    return () => {
      contactObserver.disconnect();
      markObserver.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      menuButton.current?.focus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const showMark = menuOpen || !closingMarkVisible;
  const closeMenu = () => setMenuOpen(false);

  const links = (className: string) =>
    nav.slice(1).map((link) => {
      const isContact = link.href === '#contact';
      const isPage = !isContact && (pathname === link.href || pathname.startsWith(`${link.href}/`));
      const active = isContact ? contactActive : isPage && !contactActive;
      return (
        <Link
          key={link.href}
          href={link.href}
          onClick={closeMenu}
          aria-current={isPage ? 'page' : undefined}
          className={`${className} border-b-2 py-1 transition-colors hover:border-ink ${
            active ? 'border-ink' : 'border-transparent'
          }`}
        >
          {link.label}
        </Link>
      );
    });

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to main content
      </a>
      <nav
        aria-label="Main navigation"
        className="fixed inset-x-0 top-0 z-50 border-b border-ink bg-paper text-ink"
      >
        <div className="shell flex h-[4.5rem] items-center justify-between">
          <Link
            href="/"
            aria-label={`${siteMeta.name} home`}
            aria-hidden={!showMark}
            tabIndex={showMark ? undefined : -1}
            onClick={closeMenu}
            className={`-ml-1 shrink-0 transition-opacity duration-200 motion-reduce:transition-none ${
              showMark ? 'opacity-100' : 'pointer-events-none opacity-0'
            }`}
          >
            <Wordmark />
          </Link>

          <div className="hidden gap-8 text-[0.9375rem] font-medium md:flex">{links('')}</div>

          <button
            ref={menuButton}
            type="button"
            className="-mr-2 p-2 md:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
        </div>

        <div
          id="mobile-navigation"
          hidden={!menuOpen}
          className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-ink md:hidden"
        >
          <div className="shell flex flex-col items-start gap-4 py-6 text-2xl font-bold">
            {links('')}
          </div>
        </div>
      </nav>
    </>
  );
}
