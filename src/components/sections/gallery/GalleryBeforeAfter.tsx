import { useState, useRef, useEffect, type PointerEvent } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { MotionMedia } from "@/components/kit/Media";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Photo = { imageSrc: string; imageAlt?: string; title?: string; tag?: string };

type SocialLink = {
  platform: string;
  handle: string;
  href: string;
  icon: string;
};

type GalleryBeforeAfterProps = {
  title?: string;
  subtitle?: string;
  beforeImageSrc: string;
  beforeImageAlt?: string;
  afterImageSrc: string;
  afterImageAlt?: string;
  seatImageSrc: string;
  seatImageAlt?: string;
  cardImageSrc?: string;
  cardImageAlt?: string;
  socials: SocialLink[];
  galleryItems: Photo[];
  ariaLabel?: string;
  className?: string;
};

const STEP = 45;
const SNAP: [number, number, number, number] = [0.215, 0.61, 0.355, 1];
const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const wrap = (value: number, n: number) => {
  const m = ((value % n) + n) % n;
  return m >= n / 2 ? m - n : m;
};

const ArcCard = ({ item, index, count, position }: { item: Photo; index: number; count: number; position: MotionValue<number> }) => {
  const offset = useTransform(position, (p) => wrap(index - p, count));
  const transform = useTransform(
    offset,
    (d) => `translate(-50%, -50%) rotate(${d * STEP}deg) translateY(calc(var(--arc-r) * -1)) scale(${1 - 0.32 * Math.min(1, Math.abs(d))})`
  );
  const filter = useTransform(offset, (d) => `grayscale(${Math.min(1, Math.abs(d))})`);
  const opacity = useTransform(offset, (d) => Math.max(0, Math.min(1, 2 - Math.abs(d))));
  const zIndex = useTransform(offset, (d) => Math.round(10 - Math.abs(d) * 2));

  return (
    <motion.div
      style={{ transform, opacity, zIndex }}
      className="absolute left-1/2 top-[calc(var(--arc-card)/2+var(--arc-r))] size-[var(--arc-card)] overflow-hidden rounded-[var(--radius-image,1rem)] border border-border/40 bg-card shadow-2xl"
    >
      <MotionMedia
        src={item.imageSrc}
        alt={item.imageAlt ?? ""}
        loading="lazy"
        decoding="async"
        draggable={false}
        style={{ filter }}
        className="size-full select-none object-cover"
      />
      {item.tag && (
        <span className="absolute left-3 top-3 rounded-full bg-primary/90 px-3 py-1 font-mono text-[0.65rem] font-bold uppercase tracking-wider text-primary-foreground shadow-md backdrop-blur-sm">
          {item.tag}
        </span>
      )}
    </motion.div>
  );
};

export default function GalleryBeforeAfter({
  title = "BEFORE & AFTER TRANSFORMATIONS",
  subtitle = "Drag the slider to see the dramatic difference professional mobile detailing makes to your vehicle.",
  beforeImageSrc,
  beforeImageAlt = "Vehicle before detailing dirty exterior",
  afterImageSrc,
  afterImageAlt = "Vehicle after detailing clean glossy finish",
  seatImageSrc,
  seatImageAlt = "Car interior upholstery seat before and after steam cleaning restoration",
  socials,
  galleryItems,
  ariaLabel,
  className,
}: GalleryBeforeAfterProps) {
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const sliderRef = useRef<HTMLDivElement>(null);

  const reduce = useReducedMotion() ?? false;
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  usePreloadImages(sectionRef);
  const count = Math.max(1, galleryItems.length);
  const position = useMotionValue(reduce ? 0 : -Math.min(3, count - 1));
  const dragRef = useRef<{ x: number; start: number; width: number } | null>(null);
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

  const handleSliderMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = (x / rect.width) * 100;
    setSliderPos(percent);
  };

  const onSliderPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
    handleSliderMove(e.clientX);
  };

  const onSliderPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    handleSliderMove(e.clientX);
  };

  const onSliderPointerUp = (e: PointerEvent<HTMLDivElement>) => {
    setIsDragging(false);
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const onDown = (event: PointerEvent<HTMLDivElement>) => {
    if (count < 2) return;
    position.stop();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = { x: event.clientX, start: position.get(), width: event.currentTarget.offsetWidth };
  };

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const unit = Math.max(160, dragRef.current.width * 0.28);
    position.set(dragRef.current.start - (event.clientX - dragRef.current.x) / unit);
  };

  const onUp = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    go(Math.round(position.get()));
  };

  const ghostChars = Math.max(4, title.replace(/\s/g, "").length + 1);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title}
      className={cn("relative overflow-clip py-[var(--section-space)] text-foreground bg-background", className)}
    >
      <div className="relative mx-auto w-[var(--container)] flex flex-col gap-[clamp(2.5rem,5vw,5rem)]">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-primary font-semibold">
            Showroom Transformation Results
          </span>
          <MaskedLineReveal
            tag="h2"
            text={title}
            from="110%"
            duration={0.6}
            stagger={0.04}
            ease={[0.16, 1, 0.3, 1]}
            className="text-[clamp(2rem,1.2rem+3vw,4rem)] font-heading uppercase leading-none tracking-tight"
          />
          <p className="text-[length:var(--text-body)] text-muted-foreground mt-2">{subtitle}</p>
        </div>

        {/* Feature 1: Interactive Before/After Split Comparison Slider */}
        <div className="relative w-full rounded-[var(--radius-card,1.5rem)] overflow-hidden border border-border/50 bg-card p-3 md:p-6 shadow-2xl">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 px-2">
            <div className="flex items-center gap-2">
              <span className="size-3 rounded-full bg-primary animate-pulse" />
              <h3 className="font-heading uppercase text-[length:var(--text-h3)]">Interactive Exterior Restoration</h3>
            </div>
            <p className="text-xs text-muted-foreground font-mono uppercase">Drag handle to compare</p>
          </div>

          <div
            ref={sliderRef}
            onPointerDown={onSliderPointerDown}
            onPointerMove={onSliderPointerMove}
            onPointerUp={onSliderPointerUp}
            onPointerCancel={onSliderPointerUp}
            className="relative aspect-[16/10] md:aspect-[16/9] w-full select-none overflow-hidden rounded-[var(--radius-image,1rem)] cursor-ew-resize touch-none"
          >
            {/* AFTER Image (Full background) */}
            <img src={afterImageSrc} alt={afterImageAlt} className="absolute inset-0 size-full object-cover" />
            <div className="absolute top-4 right-4 z-10 rounded-full bg-black/70 px-3.5 py-1.5 backdrop-blur-md border border-white/20 text-xs font-mono font-bold uppercase text-white shadow-lg">
              AFTER • Showroom Gloss
            </div>

            {/* BEFORE Image (Clipped overlay) */}
            <div
              style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
              className="absolute inset-0 size-full"
            >
              <img src={beforeImageSrc} alt={beforeImageAlt} className="absolute inset-0 size-full object-cover" />
              <div className="absolute top-4 left-4 z-10 rounded-full bg-primary/90 px-3.5 py-1.5 backdrop-blur-md text-xs font-mono font-bold uppercase text-white shadow-lg">
                BEFORE • Heavy Dirt
              </div>
            </div>

            {/* Divider Line & Slider Handle */}
            <div
              style={{ left: `${sliderPos}%` }}
              className="absolute inset-y-0 z-20 w-1 -translate-x-1/2 bg-white shadow-[0_0_12px_rgba(255,255,255,0.8)]"
            >
              <div className="absolute top-1/2 left-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-primary text-white shadow-2xl transition-transform active:scale-95">
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="m9 18-6-6 6-6" />
                  <path d="m15 6 6 6-6 6" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Feature 2: Side-by-Side Interior Restoration & Social Media Connect Card Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Interior Upholstery Restoration Card */}
          <div className="flex flex-col justify-between rounded-[var(--radius-card,1.5rem)] border border-border/50 bg-card p-6 shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="rounded-full bg-primary/20 text-primary border border-primary/30 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                  Interior Deep Clean
                </span>
                <span className="text-xs text-muted-foreground font-mono">100% Stain Extraction</span>
              </div>
              <h3 className="font-heading text-[length:var(--text-h3)] uppercase mb-2">Upholstery Seat Steam Restoration</h3>
              <p className="text-muted-foreground text-[length:var(--text-small)] mb-4">
                Professional heat steam extraction removes years of deeply embedded grime, beverage spills, and upholstery stains.
              </p>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-image,1rem)] border border-border/40 shadow-inner">
              <img src={seatImageSrc} alt={seatImageAlt} className="size-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 flex justify-between p-3 bg-gradient-to-t from-black/80 via-black/40 to-transparent">
                <span className="rounded-md bg-black/60 px-2.5 py-1 text-[0.7rem] font-mono font-bold uppercase text-white backdrop-blur-sm">
                  BEFORE (Left)
                </span>
                <span className="rounded-md bg-primary/90 px-2.5 py-1 text-[0.7rem] font-mono font-bold uppercase text-white backdrop-blur-sm">
                  AFTER (Right)
                </span>
              </div>
            </div>
          </div>

          {/* Direct Social Media Connect Card */}
          <div className="flex flex-col justify-between rounded-[var(--radius-card,1.5rem)] border border-border/50 bg-card p-6 md:p-8 shadow-xl">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="rounded-full bg-primary/20 text-primary border border-primary/30 px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider">
                  Connect With Us
                </span>
                <span className="text-xs text-muted-foreground font-mono">Official Channels</span>
              </div>
              <h3 className="font-heading text-[length:var(--text-h3)] uppercase mb-2">Follow LA Mobile Detailing</h3>
              <p className="text-muted-foreground text-[length:var(--text-small)] mb-6">
                Follow our latest transformations, customer reviews, and behind-the-scenes detailing videos across social media.
              </p>
            </div>

            {/* Social Links List */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-auto">
              {socials.map((soc) => (
                <a
                  key={soc.platform}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center justify-center p-4 rounded-[var(--radius-button,0.75rem)] border border-border/60 bg-muted/40 hover:bg-primary hover:border-primary hover:text-primary-foreground transition-all duration-300 text-center group shadow-sm"
                >
                  <div className="mb-2.5 p-2 rounded-full bg-background/60 group-hover:bg-white/20 text-foreground group-hover:text-primary-foreground transition-colors">
                    {soc.platform.toLowerCase().includes("instagram") ? (
                      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                      </svg>
                    ) : soc.platform.toLowerCase().includes("tiktok") ? (
                      <svg className="size-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 1 1-5.2-1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V5.9a6.34 6.34 0 0 0-1-.08A6.34 6.34 0 1 0 15.7 12V8.2a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.88.37z" />
                      </svg>
                    ) : soc.platform.toLowerCase().includes("facebook") ? (
                      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                      </svg>
                    ) : (
                      <span className="text-xs font-bold font-mono">{soc.platform[0]}</span>
                    )}
                  </div>
                  <span className="text-xs font-mono uppercase font-bold text-muted-foreground group-hover:text-primary-foreground/90 mb-0.5">
                    {soc.platform}
                  </span>
                  <span className="text-xs font-semibold truncate max-w-full group-hover:text-primary-foreground">
                    {soc.handle}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Feature 3: Radial Arc Transformations Gallery Carousel */}
        <div className="relative mt-8 pt-8 border-t border-border/30">
          <div className="text-center mb-6">
            <h3 className="font-heading text-[length:var(--text-h3)] uppercase">More Detailing Showcase Work</h3>
            <p className="text-xs text-muted-foreground font-mono uppercase mt-1">Swipe or click arrows to explore gallery</p>
          </div>

          <motion.h2
            style={{
              fontSize: `calc(100cqi / ${(ghostChars * 0.46).toFixed(2)})`,
              ...(reduce ? { scaleY: 1.9 } : { scaleY: ghostStretch, y: ghostY }),
            }}
            className="absolute inset-x-0 top-12 origin-top select-none whitespace-nowrap text-center leading-[0.82] text-foreground/[0.04] pointer-events-none [mask-image:linear-gradient(to_bottom,black_35%,transparent_95%)]"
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
            className={cn(
              "relative mx-auto h-[calc(var(--arc-card)*2.05)] w-full touch-pan-y select-none pt-[calc(var(--arc-card)*0.25)]",
              count > 1 && "cursor-grab active:cursor-grabbing"
            )}
          >
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[calc(var(--arc-card)/2)] size-[calc(var(--arc-r)*2)] -translate-x-1/2 rounded-full border border-foreground/10" />
            <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[var(--arc-card)] h-[calc(var(--arc-card)*0.55)] w-px bg-foreground/10" />
            {galleryItems.map((item, i) => (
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
              <div className="absolute bottom-0 left-1/2 h-[55%] w-[3px] -translate-x-1/2 bg-primary" />
              <div className="absolute bottom-0 left-1/2 size-[0.625rem] -translate-x-1/2 translate-y-1/2 bg-primary" />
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
      </div>
    </section>
  );
}
