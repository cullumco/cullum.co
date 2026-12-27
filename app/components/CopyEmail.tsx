'use client';

import { useEffect, useRef, useState } from 'react';

/** The address stays a real, selectable link. The button is a convenience on top. */
export function CopyEmail({ email }: { email: string }) {
  const address = useRef<HTMLAnchorElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const [ready, setReady] = useState(false);
  const [status, setStatus] = useState('');

  useEffect(() => {
    setReady(true);
    return () => clearTimeout(timer.current);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus('Copied');
    } catch {
      if (address.current) window.getSelection()?.selectAllChildren(address.current);
      setStatus('Selected');
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus(''), 2500);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 border-b border-ink py-4">
      <a
        ref={address}
        href={`mailto:${email}`}
        className="text-[1.375rem] font-bold tracking-[-0.02em] underline-offset-4 hover:underline sm:text-3xl lg:text-4xl"
      >
        {email}
      </a>
      <button
        type="button"
        onClick={copy}
        className={`credit -mx-2 min-w-[7rem] px-2 py-3 text-left underline underline-offset-4 sm:text-right ${ready ? '' : 'invisible'}`}
      >
        {status || 'Copy email'}
      </button>
      <span role="status" className="sr-only">
        {status && `Email address ${status.toLowerCase()}`}
      </span>
    </div>
  );
}
