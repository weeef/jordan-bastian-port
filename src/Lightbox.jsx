import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const ROUND = 'flex items-center justify-center w-11 h-11 rounded-full bg-slate-800 text-white hover:bg-slate-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-white';

// Full-screen image viewer. images: [{ src, alt, label?, caption? }].
// Click the image to zoom and scroll around it; Escape, the X or the background closes it.
export default function Lightbox({ images, start = 0, onClose }) {
  const [index, setIndex] = useState(start);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef(null);
  const stage = useRef(null);
  const focusPoint = useRef({ x: 0.5, y: 0.5 });
  const image = images[index];
  const many = images.length > 1;

  const go = (step) => {
    setZoomed(false);
    setIndex((i) => (i + step + images.length) % images.length);
  };

  // A modal <dialog> keeps keyboard focus inside and gives it back on close.
  // Layout effect: close() has to run while the dialog is still on the page for that to work.
  useLayoutEffect(() => {
    const el = dialog.current;
    const overflow = document.body.style.overflow;
    el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = overflow;
      el.close();
    };
  }, []);

  // Zoom in on the spot that was clicked.
  useEffect(() => {
    const el = stage.current;
    if (!zoomed) return;
    el.scrollLeft = focusPoint.current.x * el.scrollWidth - el.clientWidth / 2;
    el.scrollTop = focusPoint.current.y * el.scrollHeight - el.clientHeight / 2;
  }, [zoomed]);

  const toggleZoom = (e) => {
    const box = e.currentTarget.getBoundingClientRect();
    // A keyboard press has no position, so it zooms to the middle.
    focusPoint.current = e.detail === 0
      ? { x: 0.5, y: 0.5 }
      : { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height };
    setZoomed((z) => !z);
  };

  const closeOnBackground = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <dialog
      ref={dialog}
      aria-label={image.label || image.alt || 'Image viewer'}
      onCancel={(e) => { e.preventDefault(); onClose(); }}
      onKeyDown={(e) => {
        if (!many || zoomed) return;
        if (e.key === 'ArrowLeft') go(-1);
        if (e.key === 'ArrowRight') go(1);
      }}
      className="m-0 p-0 w-screen h-[100dvh] max-w-none max-h-none bg-slate-950 text-white"
    >
      <div className="w-full h-full flex flex-col">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <p className="text-sm font-medium text-slate-200">
            {image.label}{' '}{many && <span className="ml-2 text-slate-400 tabular-nums">{index + 1} of {images.length}</span>}
          </p>
          <button type="button" onClick={onClose} aria-label="Close" className={ROUND}><X className="w-5 h-5" /></button>
        </div>

        <div ref={stage} onClick={closeOnBackground} className={`flex-1 min-h-0 ${zoomed ? 'overflow-auto overscroll-contain' : 'flex items-center justify-center overflow-hidden px-2 md:px-6'}`}>
          <button
            type="button"
            onClick={toggleZoom}
            aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
            className={zoomed ? 'block w-max mx-auto cursor-zoom-out' : 'flex items-center justify-center max-w-full max-h-full cursor-zoom-in'}
            style={zoomed ? undefined : { height: 'auto' }}
          >
            <img
              src={image.src}
              alt={image.alt || 'Expanded view'}
              className={zoomed ? 'max-w-none w-[max(1600px,130vw)]' : 'max-w-full max-h-[calc(100dvh-11rem)] object-contain rounded-lg'}
            />
          </button>
        </div>

        <div className="flex items-center justify-center gap-4 px-4 py-3 min-h-[5.5rem]">
          {many && <button type="button" onClick={() => go(-1)} aria-label="Previous image" className={`${ROUND} shrink-0`}><ChevronLeft className="w-5 h-5" /></button>}
          <p className="text-sm text-slate-200 text-center max-w-2xl">{image.caption || 'Click the image to zoom in.'}</p>
          {many && <button type="button" onClick={() => go(1)} aria-label="Next image" className={`${ROUND} shrink-0`}><ChevronRight className="w-5 h-5" /></button>}
        </div>
      </div>
    </dialog>
  );
}

// A screenshot that opens the viewer, with a corner icon so it's clear it can be clicked.
export function ZoomableShot({ src, alt, className = '', onOpen, loading }) {
  return (
    <button type="button" onClick={onOpen} aria-label={`Enlarge screenshot: ${alt}`} className="group/shot relative block w-full cursor-zoom-in focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-violet-500">
      <img src={src} alt={alt} loading={loading} className={className} />
      <span className="absolute bottom-3 right-3 flex items-center justify-center w-9 h-9 rounded-lg bg-slate-900/85 text-white border border-white/20 group-hover/shot:bg-slate-700 transition-colors">
        <Maximize2 className="w-4 h-4" aria-hidden="true" />
      </span>
    </button>
  );
}
