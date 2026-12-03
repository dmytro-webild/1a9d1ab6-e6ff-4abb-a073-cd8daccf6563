import { useEffect, useRef, type PointerEvent } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string };

type GalleryRadialArcProps = {
  title: string;
  items: Photo[];
  ariaLabel?: string;
  className?: string;
};

const STEP = 45;
const SNAP: [number, number, number, number] = [0.215, 0.61, 0.355, 1];
const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const wrap = (value: number, n: number) => {
  const m = (((value % n) + n) % n);
  return m >= n / 2 ? m - n : m;
};

const ArcCard = ({ item, index, count, position }: { item: Photo; index: number; count: number; position: MotionValue<number> }) => {
  const offset = useTransform(position, (p) => wrap(index - p, count));
  const transform = useTransform(offset, (d) => `translate(-50%, -50%) rotate(${d * STEP}deg) translateY(calc(var(--arc-r) * -1)) scale(${1 - 0.32 * Math.min(1, Math.abs(d))})`);
  const filter = useTransform(offset, (d) => `grayscale(${Math.min(1, Math.abs(d))})`);
  const opacity = useTransform(offset, (d) => Math.max(0, Math.min(1, 2 - Math.abs(d))));
  const zIndex = useTransform(offset, (d) => Math.round(10 - Math.abs(d) * 2));

  return (
    <motion.div style={{ transform, opacity, zIndex }} className="absolute left-1/2 top-[calc(var(--arc-card)/2+var(--arc-r))] size-[var(--arc-card)] overflow-hidden rounded-[var(--radius-image)]">
      <MotionMedia
        src={item.imageSrc}
        alt={item.imageAlt ?? ""}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ filter }}
        className="size-full select-none object-cover"
      />
    </motion.div>
  );
};

const GalleryRadialArc = ({ title, items, ariaLabel, className }: GalleryRadialArcProps) => {
  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  usePreloadImages(sectionRef);
  const count = Math.max(1, items.length);
  const position = useMotionValue(reduce ? 0 : -Math.min(3, count - 1));
  const drag = useRef<{ x: number; start: number; width: number } | null>(null);
  const inView = useInView(sectionRef, { once: true, margin: "0px 0px -20% 0px" });
  const ready = useImageReady(stageRef, inView);
  const dial = useTransform(position, (p) => `rotate(${-p * 30}deg)`);

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start end", "end start"] });
  const ghostStretch = useTransform(scrollYProgress, [0, 0.35, 0.65, 1], [0.38, 1.9, 1.9, 0.38]);
  const ghostY = useTransform(scrollYProgress, [0.65, 1], ["0%", "80%"]);

  useEffect(() => {
    if (!inView || !ready || reduce) return;
    const controls = animate(position, 0, { duration: 1.6, ease: EXPO });
    return () => controls.stop();
  }, [inView, ready, reduce, position]);

  const go = (target: number) => {
    animate(position, target, reduce ? { duration: 0 } : { duration: 0.75, ease: SNAP });
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    if (count < 2) return;
    position.stop();
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { x: event.clientX, start: position.get(), width: event.currentTarget.offsetWidth };
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    const unit = Math.max(160, drag.current.width * 0.28);
    position.set(drag.current.start - (event.clientX - drag.current.x) / unit);
  };

  const onUp = () => {
    if (!drag.current) return;
    drag.current = null;
    go(Math.round(position.get()));
  };

  const ghostChars = Math.max(4, title.replace(/\s/g, "").length + 1);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative overflow-clip py-[var(--section-space)] text-foreground", className)}>
      <div className="relative mx-auto w-[var(--container)] [container-type:inline-size]">
        <motion.h2
          style={{ fontSize: `calc(100cqi / ${(ghostChars * 0.46).toFixed(2)})`, ...(reduce ? { scaleY: 1.9 } : { scaleY: ghostStretch, y: ghostY }) }}
          className="absolute inset-x-0 top-0 origin-top select-none whitespace-nowrap text-center leading-[0.82] text-foreground/[0.06] [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)]"
        >
          {title}
        </motion.h2>
        <div
          ref={stageRef}
          data-carousel
          role="group"
          aria-roledescription="carousel"
          aria-label={title}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerCancel={onUp}
          style={{ ["--arc-card" as string]: "clamp(10rem, 19vw, 17rem)", ["--arc-r" as string]: "calc(var(--arc-card) * 2.1)" }}
          className={cn("relative mx-auto h-[calc(var(--arc-card)*2.05)] w-full touch-pan-y select-none pt-[calc(var(--arc-card)*0.25)]", count > 1 && "cursor-grab active:cursor-grabbing")}
        >
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[calc(var(--arc-card)/2)] size-[calc(var(--arc-r)*2)] -translate-x-1/2 rounded-full border border-foreground/10" />
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[var(--arc-card)] h-[calc(var(--arc-card)*0.55)] w-px bg-foreground/10" />
          {items.map((item, i) => (
            <ArcCard key={i} item={item} index={i} count={count} position={position} />
          ))}
          <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[calc(var(--arc-card)*1.55)] h-[calc(var(--arc-card)*0.3)] w-[calc(var(--arc-card)*0.6)] -translate-x-1/2 overflow-hidden">
            <motion.div style={{ transform: dial }} className="absolute left-1/2 top-full size-[calc(var(--arc-card)*0.6)] -translate-x-1/2 -translate-y-1/2">
              {Array.from({ length: 12 }, (_, t) => (
                <div key={t} style={{ transform: `rotate(${t * 30}deg)` }} className="absolute inset-0">
                  <div className="absolute left-1/2 top-0 h-[18%] w-px -translate-x-1/2 bg-foreground/70" />
                </div>
              ))}
            </motion.div>
            <div className="absolute bottom-0 left-1/2 h-[55%] w-[3px] -translate-x-1/2 bg-accent" />
            <div className="absolute bottom-0 left-1/2 size-[0.625rem] -translate-x-1/2 translate-y-1/2 bg-accent" />
          </div>
        </div>
        {count > 1 && (
          <div className="relative mt-[var(--gap)] flex justify-center gap-[1rem]">
            <button type="button" aria-label="Previous photo" onClick={() => go(Math.round(position.get()) - 1)} className="btn-secondary min-w-[4.75rem]">
              «
            </button>
            <button type="button" aria-label="Next photo" onClick={() => go(Math.round(position.get()) + 1)} className="btn-secondary min-w-[4.75rem]">
              »
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default GalleryRadialArc;
