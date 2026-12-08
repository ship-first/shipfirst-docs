'use client';

// <ImageGrid>: screenshots in two columns (one column on phones).
// Click an image to open it large; ← / → (or the arrows) move between the
// grid's images, Esc or a click outside closes it.
// In MDX, put a blank line between images so each one becomes its own grid cell.
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface Shot {
  src: string;
  alt: string;
}

// The largest file the browser can pick (next/image adds a srcset of sizes).
function largestSrc(img: HTMLImageElement): string {
  const candidates = img.srcset.split(',').map((c) => c.trim().split(/\s+/)[0]).filter(Boolean);
  return candidates.at(-1) ?? img.currentSrc ?? img.src;
}

export function ImageGrid({ children }: { children: ReactNode }) {
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [index, setIndex] = useState<number | null>(null);

  // Make every image in the grid clickable (and keyboard-openable).
  useEffect(() => {
    const imgs = Array.from(gridRef.current?.querySelectorAll('img') ?? []);
    const cleanups = imgs.map((img, i) => {
      const open = () => {
        setShots(imgs.map((el) => ({ src: largestSrc(el), alt: el.alt })));
        setIndex(i);
      };
      const onKey = (e: KeyboardEvent) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      };
      img.tabIndex = 0;
      img.setAttribute('role', 'button');
      img.setAttribute('aria-label', `Open image: ${img.alt}`);
      img.addEventListener('click', open);
      img.addEventListener('keydown', onKey);
      return () => {
        img.removeEventListener('click', open);
        img.removeEventListener('keydown', onKey);
      };
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  // Open / close the native dialog, and stop the page scrolling behind it.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (index !== null && !dialog.open) {
      dialog.showModal();
      document.documentElement.style.overflow = 'hidden';
    } else if (index === null && dialog.open) {
      dialog.close();
    }
  }, [index]);

  const close = () => {
    document.documentElement.style.overflow = '';
    setIndex(null);
  };
  const step = (by: number) =>
    setIndex((i) => (i === null ? i : (i + by + shots.length) % shots.length));

  const shot = index === null ? null : shots[index];
  const many = shots.length > 1;

  return (
    <>
      <div
        ref={gridRef}
        className="not-prose my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 [&_img]:m-0 [&_img]:w-full [&_img]:cursor-zoom-in [&_img]:rounded-lg [&_img]:border [&_img]:transition-opacity [&_img:hover]:opacity-90 [&_img:focus-visible]:outline-2 [&_img:focus-visible]:outline-fd-primary [&_p]:m-0"
      >
        {children}
      </div>

      <dialog
        ref={dialogRef}
        aria-label="Image viewer"
        onClose={close}
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none items-center justify-center bg-transparent p-4 text-white open:flex backdrop:bg-black/85 sm:p-12"
      >
        {shot && (
          <figure className="flex max-h-full flex-col items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- src is already the optimized file from the grid */}
            <img
              src={shot.src}
              alt={shot.alt}
              className="max-h-[calc(100dvh-8rem)] max-w-full rounded-lg object-contain shadow-2xl"
            />
            <figcaption className="text-sm text-white/80">
              {shot.alt}
              {many && <span className="ml-2 text-white/50">{index! + 1} / {shots.length}</span>}
            </figcaption>
          </figure>
        )}

        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="absolute top-3 right-3 rounded-full p-2 hover:bg-white/10"
        >
          <X className="size-6" />
        </button>
        {many && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Previous image"
              className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-black/40 p-2 hover:bg-white/10 sm:left-4"
            >
              <ChevronLeft className="size-7" />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Next image"
              className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-black/40 p-2 hover:bg-white/10 sm:right-4"
            >
              <ChevronRight className="size-7" />
            </button>
          </>
        )}
      </dialog>
    </>
  );
}
