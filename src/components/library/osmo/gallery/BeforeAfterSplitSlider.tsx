"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

gsap.registerPlugin(Draggable);

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

interface BeforeAfterSplitSliderProps {
  beforeSrc?: string;
  afterSrc?: string;
  beforeAlt?: string;
  afterAlt?: string;
  initial?: number;
  ariaLabel?: string;
  className?: string;
}

const BeforeAfterSplitSlider = ({
  beforeSrc = "https://images.pexels.com/photos/6339488/pexels-photo-6339488.jpeg?auto=compress&cs=tinysrgb&w=1200",
  afterSrc = "https://images.pexels.com/photos/6339488/pexels-photo-6339488.jpeg?auto=compress&cs=tinysrgb&w=1200",
  beforeAlt = "",
  afterAlt = "",
  initial = 50,
  ariaLabel = "Compare before and after detailing results",
  className,
}: BeforeAfterSplitSliderProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const afterRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const wrap = ref.current;
      const handle = handleRef.current;
      const after = afterRef.current;
      if (!wrap || !handle || !after) return;
      let percent = initial;
      let width = wrap.getBoundingClientRect().width;

      const apply = (value: number) => {
        percent = Math.min(100, Math.max(0, value));
        gsap.set(after, { clipPath: `inset(0 0 0 ${percent}%)` });
        handle.setAttribute("aria-valuenow", String(Math.round(percent)));
      };

      const setPositions = (value: number) => {
        width = wrap.getBoundingClientRect().width;
        gsap.set(handle, { x: (value / 100) * width, left: "unset" });
        apply(value);
      };

      setPositions(percent);

      const [drag] = Draggable.create(handle, {
        type: "x",
        bounds: wrap,
        cursor: "ew-resize",
        activeCursor: "grabbing",
        onDrag() {
          apply((this.x / width) * 100);
        },
      });

      const onKey = (event: KeyboardEvent) => {
        const step = event.shiftKey ? 10 : 2;
        if (event.key === "ArrowLeft") setPositions(percent - step);
        else if (event.key === "ArrowRight") setPositions(percent + step);
        else return;
        event.preventDefault();
        drag.update();
      };
      handle.addEventListener("keydown", onKey);

      const ro = new ResizeObserver(() => {
        setPositions(percent);
        drag.update();
      });
      ro.observe(wrap);

      return () => {
        ro.disconnect();
        handle.removeEventListener("keydown", onKey);
        drag.kill();
      };
    },
    { scope: ref, dependencies: [initial] }
  );

  return (
    <div ref={ref} className={cn("relative aspect-[16/10] md:aspect-[16/9] w-full select-none overflow-hidden rounded-[var(--radius-image,1rem)] bg-muted", className)}>
      {/* BEFORE Image (base background) */}
      <div className="absolute inset-0 z-0">
        <img src={beforeSrc} alt={beforeAlt} draggable={false} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute top-4 left-4 z-10 rounded-full bg-primary/90 px-3.5 py-1.5 backdrop-blur-md text-xs font-mono font-bold uppercase text-white shadow-lg">
          BEFORE • Detailing
        </div>
      </div>

      {/* AFTER Image (clipped overlay) */}
      <div ref={afterRef} className="absolute inset-0 z-0" style={{ clipPath: `inset(0 0 0 ${initial}%)` }}>
        <img src={afterSrc} alt={afterAlt} draggable={false} loading="lazy" className="h-full w-full object-cover" />
        <div className="absolute top-4 right-4 z-10 rounded-full bg-black/80 px-3.5 py-1.5 backdrop-blur-md border border-white/20 text-xs font-mono font-bold uppercase text-white shadow-lg">
          AFTER • Showroom Finish
        </div>
      </div>

      {/* Slider Handle */}
      <div
        ref={handleRef}
        role="slider"
        tabIndex={0}
        aria-label={ariaLabel}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={initial}
        className="group absolute top-0 bottom-0 z-[2] -ml-[0.125em] flex h-full w-[0.25em] cursor-ew-resize touch-none items-center justify-center bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)] focus-visible:outline-none"
        style={{ left: `${initial}%` }}
      >
        <div className="relative flex h-[2.75rem] w-[2.75rem] flex-none items-center justify-center rounded-full border-2 border-white bg-primary text-white shadow-2xl transition-transform active:scale-95 group-focus-visible:ring-2 group-focus-visible:ring-primary/50">
          <div className="absolute top-1/2 left-1/2 z-[1] h-full w-full -translate-x-1/2 -translate-y-1/2 rounded-full border border-white opacity-100 transition-all duration-[400ms] ease-[cubic-bezier(0.35,1,0.6,1)] group-hover:h-[130%] group-hover:w-[130%] group-hover:opacity-50" />
          <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m9 18-6-6 6-6" />
            <path d="m15 6 6 6-6 6" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterSplitSlider;
