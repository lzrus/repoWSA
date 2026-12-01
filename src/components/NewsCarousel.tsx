import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NEWS } from '../data/newsData';

const AUTOPLAY_MS = 4500;

// Nombre de cartes visibles selon la largeur d'écran
const getPerView = () => {
  if (typeof window === 'undefined') return 1;
  if (window.matchMedia('(min-width: 1024px)').matches) return 3;
  if (window.matchMedia('(min-width: 640px)').matches) return 2;
  return 1;
};

export const NewsCarousel: React.FC = () => {
  const [perView, setPerView] = useState(getPerView);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const pageCount = Math.max(1, NEWS.length - perView + 1);

  useEffect(() => {
    const onResize = () => setPerView(getPerView());
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Garde l'index valide si le nombre de cartes visibles change
  useEffect(() => {
    setIndex(i => Math.min(i, pageCount - 1));
  }, [pageCount]);

  const next = useCallback(() => setIndex(i => (i + 1) % pageCount), [pageCount]);
  const prev = useCallback(() => setIndex(i => (i - 1 + pageCount) % pageCount), [pageCount]);

  // Défilement automatique (en pause au survol / au focus / onglet masqué)
  useEffect(() => {
    if (paused || pageCount <= 1) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) return;
    const id = window.setInterval(() => {
      if (!document.hidden) next();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, pageCount, next, index]);

  return (
    <div
      className="relative"
      role="region"
      aria-roledescription="carrousel"
      aria-label="Actualités du centre WSA"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onTouchStart={e => { touchStartX.current = e.touches[0].clientX; setPaused(true); }}
      onTouchEnd={e => {
        if (touchStartX.current !== null) {
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
        }
        touchStartX.current = null;
        setPaused(false);
      }}
    >
      <div className="overflow-hidden -mx-2">
        <ul
          className="flex transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${(index * 100) / perView}%)` }}
        >
          {NEWS.map((item, i) => (
            <li
              key={item.id}
              className="shrink-0 px-2"
              style={{ width: `${100 / perView}%` }}
              aria-hidden={i < index || i >= index + perView}
            >
              <figure className="group relative h-80 sm:h-96 overflow-hidden rounded-3xl shadow-md">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#29245B]/95 via-[#29245B]/30 to-transparent" />
                {item.isNew && (
                  <span className="absolute top-4 right-4 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white bg-[#E11D48] rounded-full shadow-md">
                    Nouveau
                  </span>
                )}
                <figcaption className="absolute bottom-0 left-0 right-0 p-6 text-left">
                  <span className="inline-block mb-2 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#171717] bg-[#FFE600] rounded-full">
                    {item.tag}
                  </span>
                  <h3 className="text-lg sm:text-xl font-heading font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-200 mt-1">{item.description}</p>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>

      {pageCount > 1 && (
        <>
          {/* Flèches */}
          <button
            onClick={prev}
            aria-label="Actualité précédente"
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 hidden sm:flex w-11 h-11 items-center justify-center rounded-full bg-white text-[#29245B] shadow-lg hover:bg-[#FFE600] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={next}
            aria-label="Actualité suivante"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 hidden sm:flex w-11 h-11 items-center justify-center rounded-full bg-white text-[#29245B] shadow-lg hover:bg-[#FFE600] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Points de navigation */}
          <div className="flex justify-center gap-2 mt-8">
            {Array.from({ length: pageCount }).map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Aller à l'actualité ${i + 1}`}
                aria-current={i === index}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  i === index ? 'w-8 bg-[#29245B]' : 'w-2.5 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
