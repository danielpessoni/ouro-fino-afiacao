import { Children, useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";
import { cn } from "@/lib/utils";

/** Carrossel mobile: avança a cada 5s, dots, pausa ao tocar e botão pausar/reproduzir. */
export function AutoCarousel({
  children,
  label,
  className,
  interval = 5000,
}: {
  children: ReactNode;
  label: string;
  className?: string;
  interval?: number;
}) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [holdUntil, setHoldUntil] = useState(0);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      if (Date.now() < holdUntil) return;
      setIndex((i) => {
        const next = (i + 1) % count;
        goTo(next);
        return next;
      });
    }, interval);
    return () => clearInterval(id);
  }, [playing, holdUntil, count, interval, goTo]);

  const onScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    setIndex(Math.round(el.scrollLeft / el.clientWidth));
  };
  const hold = () => setHoldUntil(Date.now() + 8000);

  return (
    <div className={cn("w-full", className)} role="region" aria-roledescription="carrossel" aria-label={label}>
      <div
        ref={trackRef}
        onScroll={onScroll}
        onPointerDown={hold}
        onTouchStart={hold}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto"
      >
        {slides.map((s, i) => (
          <div key={i} className="w-full shrink-0 snap-center px-1" aria-roledescription="slide" aria-label={`${i + 1} de ${count}`}>
            {s}
          </div>
        ))}
      </div>
      <div className="mt-5 flex items-center justify-center gap-3">
        <div className="flex gap-2">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Ir para item ${i + 1}`}
              aria-current={i === index}
              onClick={() => {
                setPlaying(false);
                setIndex(i);
                goTo(i);
              }}
              className={cn(
                "h-2 rounded-full transition-all",
                i === index ? "w-6 bg-primary" : "w-2 bg-muted-foreground/40",
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pausar carrossel" : "Reproduzir carrossel"}
          className="grid h-7 w-7 place-items-center rounded-full border border-primary/40 text-primary"
        >
          {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
        </button>
      </div>
    </div>
  );
}
