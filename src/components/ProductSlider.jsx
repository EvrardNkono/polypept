import { useRef, useState, useEffect, useCallback } from 'react';

export default function ProductSlider({
  children,
  title,
  subtitle,
  accent = 'red',
  autoSlide = true,
  speed = 3500,
}) {
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setProgress(maxScroll > 0 ? (el.scrollLeft / maxScroll) * 100 : 0);
  }, []);

  useEffect(() => {
    if (!autoSlide || isHovered || isDragging) return;
    const el = scrollRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft >= maxScroll - 5) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollBy({ left: 320, behavior: 'smooth' });
      }
    }, speed);

    return () => clearInterval(interval);
  }, [autoSlide, isHovered, isDragging, speed]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollState, { passive: true });
    window.addEventListener('resize', updateScrollState);
    updateScrollState();
    return () => {
      el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [updateScrollState]);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: direction === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e) => {
    isDown.current = true;
    setIsDragging(true);
    startX.current = e.pageX - scrollRef.current.offsetLeft;
    scrollLeft.current = scrollRef.current.scrollLeft;
  };
  const onMouseUp = () => {
    isDown.current = false;
    setIsDragging(false);
  };
  const onMouseLeave = () => {
    isDown.current = false;
    setIsDragging(false);
    setIsHovered(false);
  };
  const onMouseEnter = () => setIsHovered(true);
  const onMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const accentColor =
    accent === 'green'
      ? 'bg-brand-green'
      : accent === 'gold'
      ? 'bg-brand-gold'
      : 'bg-brand-red';

  return (
    <div onMouseEnter={onMouseEnter} onMouseLeave={onMouseLeave}>
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
        <div>
          <div className="flex items-center gap-3 mb-3">
            <span className={`h-px w-8 ${accentColor}`} />
            <span className="text-xs font-semibold uppercase tracking-widest text-brand-muted">
              {subtitle}
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-brand-text tracking-tight">
            {title}
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            aria-label="Previous"
            className="w-11 h-11 rounded-full border border-brand-border bg-white flex items-center justify-center hover:border-brand-gold transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            onClick={() => scroll('right')}
            aria-label="Next"
            className="w-11 h-11 rounded-full border border-brand-border bg-white flex items-center justify-center hover:border-brand-gold transition"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUp}
        onMouseMove={onMouseMove}
        className="flex gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth pb-2 cursor-grab active:cursor-grabbing select-none"
      >
        {children}
      </div>

      <div className="mt-6 h-1 w-full bg-brand-border/60 rounded-full overflow-hidden">
        <div
          className={`h-full ${accentColor} transition-all duration-150`}
          style={{ width: `${Math.max(progress, 8)}%` }}
        />
      </div>
    </div>
  );
}