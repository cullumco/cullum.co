'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const BAND = 24; // CSS px, height of the sampling band
const SLICE = 3; // CSS px, height of each displaced slice
const MAX_SHIFT = 12; // CSS px
const PASS_MS = 1100; // one button-triggered pass
const IDLE_MS = 90; // pointer counts as stopped after this

type Scan = {
  frame: number;
  y: number;
  shift: number;
  target: number;
  lastMove: number;
  lastX: number;
  lastY: number;
  passStart: number | null;
};

/** Stable value in [-1, 1] per image row, so a row always slips the same way. */
function rowSlip(row: number) {
  const n = Math.sin(row * 12.9898) * 43758.5453;
  return (n - Math.floor(n)) * 2 - 1;
}

/**
 * A print you can drag a scanner across. The server-rendered image is never
 * touched. A small canvas redraws one band of the same pixels, slipped sideways
 * by how fast the pointer moves, and is hidden again once motion stops.
 */
export function ScanPrint({
  src,
  alt,
  width,
  height,
  caption,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}) {
  const print = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scan = useRef<Scan>({
    frame: 0,
    y: 0,
    shift: 0,
    target: 0,
    lastMove: 0,
    lastX: 0,
    lastY: 0,
    passStart: null,
  });
  const [ready, setReady] = useState(false);

  const stop = useCallback(() => {
    const state = scan.current;
    cancelAnimationFrame(state.frame);
    state.frame = 0;
    state.shift = 0;
    state.target = 0;
    state.lastMove = 0;
    state.passStart = null;
    if (canvas.current) canvas.current.style.visibility = 'hidden';
  }, []);

  const draw = useCallback(() => {
    const img = image.current;
    const surface = canvas.current;
    const box = print.current;
    const context = surface?.getContext('2d');
    if (!img || !surface || !box || !context || !img.complete || !img.naturalWidth) return;

    const state = scan.current;
    const w = box.clientWidth;
    const h = box.clientHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    const pixelWidth = Math.round(w * ratio);
    const pixelHeight = Math.round(BAND * ratio);
    if (surface.width !== pixelWidth || surface.height !== pixelHeight) {
      surface.width = pixelWidth;
      surface.height = pixelHeight;
    }

    // Same crop the browser uses for object-fit: cover, so rows stay registered.
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const cropX = (img.naturalWidth - w / scale) / 2;
    const cropY = (img.naturalHeight - h / scale) / 2;
    const top = Math.round(Math.max(0, Math.min(h - BAND, state.y - BAND / 2)));

    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    for (let y = 0; y < BAND; y += SLICE) {
      const shift = rowSlip(Math.floor((top + y) / SLICE)) * state.shift;
      const sourceY = cropY + (top + y) / scale;
      // The unshifted row goes down first so a slipped row never leaves a gap.
      for (const x of [0, shift]) {
        context.drawImage(img, cropX, sourceY, w / scale, SLICE / scale, x, y, w, SLICE);
      }
    }
    context.fillStyle = '#F6F0DE';
    context.fillRect(0, BAND / 2 - 1, w, 1.5);

    surface.style.transform = `translateY(${top}px)`;
    surface.style.visibility = 'visible';
  }, []);

  const tick = useCallback(
    (now: number) => {
      const state = scan.current;
      if (state.passStart !== null) {
        const progress = (now - state.passStart) / PASS_MS;
        if (progress >= 1) return stop();
        state.y = Math.max(0, progress) * (print.current?.clientHeight ?? 0);
        state.shift = Math.sin(Math.PI * Math.max(0, progress)) * MAX_SHIFT;
      } else {
        if (now - state.lastMove > IDLE_MS) state.target = 0;
        state.shift += (state.target - state.shift) * 0.22;
        if (state.target === 0 && state.shift < 0.4) return stop();
      }
      draw();
      state.frame = requestAnimationFrame(tick);
    },
    [draw, stop],
  );

  const start = useCallback(() => {
    if (!scan.current.frame) scan.current.frame = requestAnimationFrame(tick);
  }, [tick]);

  useEffect(() => {
    const box = print.current;
    if (!box) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

    const onMove = (event: PointerEvent) => {
      // Touch belongs to the page: vertical scrolling always wins.
      if (event.pointerType === 'touch' || reduced.matches) return;
      const state = scan.current;
      const now = performance.now();
      const elapsed = now - state.lastMove;
      if (state.lastMove && elapsed < 200) {
        const distance = Math.hypot(event.clientX - state.lastX, event.clientY - state.lastY);
        state.target = Math.min(MAX_SHIFT, (distance / Math.max(elapsed, 8)) * 9);
      } else {
        state.target = 1;
      }
      state.passStart = null;
      state.lastMove = now;
      state.lastX = event.clientX;
      state.lastY = event.clientY;
      state.y = event.clientY - box.getBoundingClientRect().top;
      start();
    };
    const onVisibility = () => document.hidden && stop();

    box.addEventListener('pointermove', onMove);
    box.addEventListener('pointerleave', stop);
    box.addEventListener('pointercancel', stop);
    window.addEventListener('blur', stop);
    document.addEventListener('visibilitychange', onVisibility);
    reduced.addEventListener('change', stop);
    setReady(true);

    return () => {
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', stop);
      box.removeEventListener('pointercancel', stop);
      window.removeEventListener('blur', stop);
      document.removeEventListener('visibilitychange', onVisibility);
      reduced.removeEventListener('change', stop);
      stop();
    };
  }, [start, stop]);

  const scanOnce = () => {
    stop();
    scan.current.passStart = performance.now();
    start();
  };

  return (
    <figure>
      <div ref={print} className="relative overflow-hidden bg-pine">
        {/* One fixed source: the art is 760px wide, and the canvas needs its true pixel size. */}
        <Image
          ref={image}
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority
          unoptimized
          className="block h-auto w-full object-cover"
        />
        <canvas
          ref={canvas}
          aria-hidden="true"
          className="pointer-events-none invisible absolute left-0 top-0 w-full"
          style={{ height: BAND }}
        />
      </div>
      <figcaption className="credit flex min-h-[3rem] items-center justify-between gap-4">
        <span>{caption}</span>
        {/* Hidden until hydrated, so there is never a dead control. Space stays reserved. */}
        <button
          type="button"
          onClick={scanOnce}
          className={`-mr-2 shrink-0 whitespace-nowrap px-2 py-3 uppercase underline decoration-1 underline-offset-4 hover:decoration-2 motion-reduce:hidden ${
            ready ? '' : 'invisible'
          }`}
        >
          Scan print
        </button>
      </figcaption>
    </figure>
  );
}
