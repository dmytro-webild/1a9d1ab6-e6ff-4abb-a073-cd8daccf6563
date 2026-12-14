import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import { animate, motion, useMotionValue, useReducedMotion, useScroll, useTransform, type MotionStyle } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import NickhoOdometer from "@/components/kit/NickhoOdometer";
import Media from "@/components/kit/Media";
import GrainGradientBackground from "@/components/backgrounds/GrainGradientBackground";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const expoOut = [0.16, 1, 0.3, 1] as const;
const expoInOut = [0.87, 0, 0.13, 1] as const;
const power3InOut = [0.65, 0, 0.35, 1] as const;
const power3Out = [0.215, 0.61, 0.355, 1] as const;

const LIGHT_STEP = 0.17;
const LIGHTS_OUT = 1.0;
const WIPE = 1.08;
const WIPE_DUR = 1.0;
const REVEAL = WIPE + WIPE_DUR * 0.45;
const TEXT_AT = 1.75;
const DONE_AT = 2.2;
const LINE_DELAYS = [0.18, 0.06, 0.3, 0, 0.24, 0.12];
const FADE_MS = 800;

type Button = { text: string; href: string };

type Stat = { value: string; label: string };

type HeroStatsTakeoverProps = {
  title: string;
  description?: string;
  stats?: Stat[];
  imageSrc: string;
  imageAlt?: string;
  highlight?: { label: string; value?: string; date?: string };
  primaryButton?: Button;
  secondaryButton?: Button;
  loader?: boolean;
  ariaLabel?: string;
  className?: string;
};

const pad = (value: number) => String(value).padStart(2, "0");

const HeroStatsTakeover = ({
  title,
  description,
  stats = [],
  imageSrc,
  imageAlt = "",
  highlight,
  primaryButton,
  secondaryButton,
  loader = true,
  ariaLabel,
  className,
}: HeroStatsTakeoverProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const colourRef = useRef<HTMLImageElement>(null);
  const reduce = Boolean(useReducedMotion());
  const lenis = useLenis();
  const play = loader && !reduce;
  const [loading, setLoading] = useState(play);
  const [left, setLeft] = useState<string | null>(null);
  const count = useMotionValue(0);
  const countText = useTransform(count, (v) => pad(Math.round(v)));

  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);

  const base = play ? REVEAL : 0;
  const textAt = play ? TEXT_AT : 0.25;

  const locked = loading && play;

  useEffect(() => {
    if (!play) return;
    const controls = animate(count, 100, { duration: LIGHTS_OUT - 0.1, ease: power3InOut, delay: 0.05 });
    const timer = window.setTimeout(() => setLoading(false), DONE_AT * 1000);
    return () => {
      controls.stop();
      window.clearTimeout(timer);
    };
  }, [play, count]);

  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = previous;
      lenis?.start();
    };
  }, [locked, lenis]);

  useEffect(() => {
    const target = highlight?.date ? new Date(highlight.date).getTime() : NaN;
    if (!Number.isFinite(target)) return;
    const tick = () => {
      const ms = target - Date.now();
      if (ms <= 0) {
        setLeft(null);
        return false;
      }
      const s = Math.floor(ms / 1000);
      setLeft(`${pad(Math.floor(s / 86400))}:${pad(Math.floor((s % 86400) / 3600))}:${pad(Math.floor((s % 3600) / 60))}:${pad(s % 60)}`);
      return true;
    };
    if (!tick()) return;
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [highlight?.date]);

  useEffect(() => {
    const section = sectionRef.current;
    const layer = colourRef.current;
    if (!section || !layer || reduce) return;
    const query = window.matchMedia("(hover: hover) and (min-width: 880px)");
    let points: { x: number; y: number; t: number }[] = [];
    let frame = 0;
    const empty = "linear-gradient(transparent, transparent)";
    const paint = () => {
      const now = performance.now();
      points = points.filter((p) => now - p.t < FADE_MS);
      const mask = points.length
        ? points
            .map((p) => {
              const a = Math.round((1 - (now - p.t) / FADE_MS) * 100);
              return `radial-gradient(circle var(--brush) at ${p.x}px ${p.y}px, color-mix(in srgb, black ${a}%, transparent) 0%, transparent 100%)`;
            })
            .join(", ")
        : empty;
      layer.style.maskImage = mask;
      layer.style.webkitMaskImage = mask;
      frame = points.length ? requestAnimationFrame(paint) : 0;
    };
    const onMove = (event: PointerEvent) => {
      if (!query.matches || event.pointerType !== "mouse") return;
      const rect = layer.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const last = points[points.length - 1];
      const now = performance.now();
      if (last && Math.hypot(last.x - x, last.y - y) < 24 && now - last.t < 60) return;
      points.push({ x, y, t: now });
      if (points.length > 16) points.shift();
      if (!frame) frame = requestAnimationFrame(paint);
    };
    layer.style.maskImage = empty;
    layer.style.webkitMaskImage = empty;
    section.addEventListener("pointermove", onMove);
    return () => {
      section.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(frame);
    };
  }, [reduce]);

  const rise = (delay: number) => ({
    initial: reduce ? false : { y: "110%" },
    animate: { y: "0%" },
    transition: { duration: 0.7, ease: expoOut, delay },
  });

  const words = title.split(/\s+/).filter(Boolean);
  const hasButtons = Boolean(primaryButton || secondaryButton);
  const shown = stats.slice(0, 3);

  // Check if title has CAR BACK to split into signature 3-line layout
  const isSignatureFormat = title.toUpperCase().includes("CAR BACK");
  const signatureLines = [
    { text: "BRINGING YOUR", isRed: false },
    { text: "CAR BACK", isRed: true },
    { text: "TO LIFE.", isRed: false },
  ];

  // Floating glossy bubbles matching reference image
  const BUBBLES = [
    { size: 54, top: "18%", left: "72%", delay: 0, duration: 6 },
    { size: 76, top: "28%", left: "58%", delay: 1, duration: 7.5 },
    { size: 40, top: "42%", left: "80%", delay: 0.4, duration: 6.5 },
    { size: 96, top: "32%", left: "84%", delay: 1.8, duration: 8.5 },
    { size: 28, top: "48%", left: "25%", delay: 1.2, duration: 5.5 },
    { size: 20, top: "22%", left: "46%", delay: 0.6, duration: 6.2 },
    { size: 64, top: "70%", left: "45%", delay: 1.5, duration: 7.2 },
    { size: 36, top: "62%", left: "64%", delay: 2.0, duration: 8 },
    { size: 44, top: "80%", left: "68%", delay: 0.2, duration: 6.8 },
  ];

  return (
    <section
      ref={sectionRef}
      data-surface="deep"
      aria-label={ariaLabel || "Hero section"}
      className={cn("relative flex min-h-svh flex-col overflow-hidden bg-[#0a0a0a] text-white lg:min-h-[45rem]", className)}
    >
      {/* Rich moving gradient with film grain behind hero */}
      <GrainGradientBackground
        className="absolute inset-0 z-0 opacity-70"
        light="#160204"
        soft="#33080b"
        rich="#d91424"
        deep="#0a0a0a"
        speed={0.8}
      />

      {/* Ambient Red & Dark Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(217,20,36,0.18)_0%,transparent_70%)]"
      />

      <motion.div aria-hidden="true" style={reduce ? undefined : ({ y: photoY } as unknown as MotionStyle)} className="absolute inset-0 z-0">
        <motion.div
          initial={reduce ? false : { scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.3, ease: expoOut, delay: base }}
          className="relative size-full [--brush:clamp(9rem,15vw,15rem)]"
        >
          <Media src={imageSrc} alt="" decoding="async" fetchPriority="high" className="absolute inset-0 size-full object-cover object-center brightness-[0.88] contrast-[1.08]" />
          <Media ref={colourRef} src={imageSrc} alt="" decoding="async" className="absolute inset-0 hidden size-full object-cover object-center brightness-[0.95] lg:block" />
        </motion.div>
      </motion.div>
      {imageAlt && <p className="sr-only">{imageAlt}</p>}

      {/* Hero dark overlay gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,rgba(10,10,10,0.92)_0%,rgba(10,10,10,0.65)_50%,rgba(10,10,10,0.85)_100%)]"
      />

      {/* Floating Glossy Bubbles Effect */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
        {BUBBLES.map((bubble, i) => (
          <motion.div
            key={i}
            initial={{ y: 0, opacity: 0.35 }}
            animate={reduce ? undefined : { y: [-12, 12, -12], opacity: [0.35, 0.65, 0.35] }}
            transition={{
              duration: bubble.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: bubble.delay,
            }}
            style={{
              width: bubble.size,
              height: bubble.size,
              top: bubble.top,
              left: bubble.left,
              background: "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.08) 45%, rgba(0,0,0,0.65) 85%, rgba(255,255,255,0.2) 100%)",
              boxShadow: "inset 0 0 10px rgba(255, 255, 255, 0.3), 0 0 18px rgba(217, 20, 36, 0.2)",
            }}
            className="absolute rounded-full border border-white/25 backdrop-blur-[0.5px]"
          >
            {/* Specular reflection dot */}
            <div className="absolute top-[18%] left-[20%] h-[24%] w-[24%] rounded-full bg-white/70 blur-[0.5px]" />
          </motion.div>
        ))}
      </div>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
        {LINE_DELAYS.map((delay, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 1.1, ease: power3InOut, delay: base + 0.05 + delay / 2 }}
            style={{ left: `${((i + 1) * 100) / 7}%` }}
            className={cn("absolute inset-y-0 w-px origin-top bg-white/10", (i === 1 || i === 4) && "hidden md:block")}
          />
        ))}
      </div>

      <div className="relative z-20 mx-auto flex w-[var(--container)] flex-1 flex-col justify-between pb-[clamp(2rem,6vh,4rem)] pt-[clamp(6rem,14vh,9rem)]">
        <div className="flex-1" />

        <div className="relative flex flex-col gap-[2.5rem] lg:flex-row lg:items-end lg:justify-between">
          <div className="flex min-w-0 max-w-[42rem] flex-col gap-[1.5rem]">
            {isSignatureFormat ? (
              <h1 aria-label={title} className="text-balance text-[clamp(2.75rem,2rem+4.5vw,5.75rem)] font-[family-name:var(--font-heading)] uppercase leading-[0.95] tracking-tight">
                <div aria-hidden="true" className="flex flex-col gap-0.5">
                  {signatureLines.map((line, i) => (
                    <div key={i} className="overflow-hidden">
                      <motion.div
                        {...rise(textAt + 0.2 + i * 0.08)}
                        className={cn("whitespace-nowrap font-[family-name:var(--font-heading)] uppercase", line.isRed ? "text-[#d91424]" : "text-white")}
                      >
                        {line.text}
                      </motion.div>
                    </div>
                  ))}
                </div>
              </h1>
            ) : (
              <h1 aria-label={title} className="text-balance text-[clamp(3rem,1.8rem+4vw,6.5rem)] leading-[0.95] [overflow-wrap:anywhere]">
                <div aria-hidden="true">
                  {words.map((word, i) => (
                    <div key={`${i}-${word}`} className="inline-block overflow-hidden align-top">
                      <motion.div {...rise(textAt + 0.2 + i * 0.05)} className="whitespace-pre">
                        {`${word}${i < words.length - 1 ? " " : ""}`}
                      </motion.div>
                    </div>
                  ))}
                </div>
              </h1>
            )}

            {description && (
              <div className="overflow-hidden">
                <motion.p {...rise(textAt + 0.35)} className="max-w-md text-pretty text-[clamp(1rem,0.9rem+0.4vw,1.2rem)] font-sans leading-[1.45] text-white/85">
                  {description}
                </motion.p>
              </div>
            )}

            {hasButtons && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: "1rem" }}
                animate={{ opacity: 1, y: "0rem" }}
                transition={{ duration: 0.7, ease: expoOut, delay: textAt + 0.45 }}
                className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:gap-4"
              >
                {primaryButton && (
                  <a
                    href={primaryButton.href}
                    className="inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-[var(--radius-button)] bg-[#d91424] px-8 py-3.5 font-[family-name:var(--font-heading)] text-[length:var(--text-label)] font-bold uppercase tracking-wider text-white shadow-lg shadow-[#d91424]/30 transition-all duration-300 hover:scale-[1.02] hover:bg-[#be101e] active:scale-[0.98] sm:w-auto"
                  >
                    <NickhoRollLabel text={primaryButton.text} />
                  </a>
                )}
                {secondaryButton && (
                  <a
                    href={secondaryButton.href}
                    className="inline-flex min-h-[3.25rem] w-full items-center justify-center rounded-[var(--radius-button)] border-2 border-white/90 bg-transparent px-8 py-3.5 font-[family-name:var(--font-heading)] text-[length:var(--text-label)] font-bold uppercase tracking-wider text-white transition-all duration-300 hover:scale-[1.02] hover:border-white hover:bg-white/10 active:scale-[0.98] sm:w-auto"
                  >
                    <NickhoRollLabel text={secondaryButton.text} />
                  </a>
                )}
              </motion.div>
            )}
          </div>

          {shown.length > 0 && (
            <ul className="grid shrink-0 grid-cols-3 gap-[clamp(1rem,2.5vw,2.5rem)] lg:text-right">
              {shown.map((stat, i) => (
                <li key={`${i}-${stat.label}`} className="flex min-w-0 flex-col lg:items-end">
                  <NickhoOdometer
                    value={stat.value}
                    delay={textAt + i * 0.12}
                    duration={1.2}
                    ease={power3Out}
                    stagger={0.07}
                    className="font-[family-name:var(--font-heading)] text-[clamp(2rem,1.2rem+2.6vw,4rem)] uppercase text-white"
                  />
                  <div className="overflow-hidden">
                    <motion.p {...rise(textAt + 0.15 + i * 0.12)} className="text-[length:var(--text-small)] leading-[1.4] text-white/80">
                      {stat.label}
                    </motion.p>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {highlight && (left || highlight.value) && (
            <div className="flex shrink-0 flex-col lg:items-end lg:text-right">
              <div className="overflow-hidden">
                <motion.p {...rise(textAt + 0.4)} className="text-[length:var(--text-small)] leading-[1.4] text-white/80">
                  {highlight.label}
                </motion.p>
              </div>
              {left ? (
                <NickhoOdometer value={left} delay={0} duration={1} ease={power3Out} stagger={0.02} className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase" />
              ) : (
                <div className="overflow-hidden">
                  <motion.p {...rise(textAt + 0.45)} className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-[1.1]">
                    {highlight.value}
                  </motion.p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {loading && play && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[63] overflow-hidden">
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ duration: 0.01, delay: REVEAL }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-[clamp(1.5rem,5vh,3rem)] bg-background text-foreground"
          >
            <div className="flex gap-[clamp(0.75rem,2vw,1.25rem)]">
              {[0, 1, 2, 3, 4].map((i) => (
                <div key={i} className="relative size-[clamp(1.75rem,4vw,3rem)] overflow-hidden rounded-[calc(var(--radius)/2)] bg-border">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.4 }}
                    animate={{ opacity: [0, 1, 1, 0], scale: [0.4, 1, 1, 1] }}
                    transition={{
                      duration: LIGHTS_OUT + 0.05 - (0.05 + i * LIGHT_STEP),
                      times: [0, 0.12 / (LIGHTS_OUT - i * LIGHT_STEP), 0.99, 1],
                      ease: expoOut,
                      delay: 0.05 + i * LIGHT_STEP,
                    }}
                    className="absolute inset-0 bg-accent"
                  />
                </div>
              ))}
            </div>
            <motion.p
              initial={{ y: "0%" }}
              animate={{ y: "-30%" }}
              transition={{ duration: 0.6, ease: expoInOut, delay: WIPE }}
              className="font-[family-name:var(--font-heading)] text-[length:var(--text-display)] uppercase leading-[0.9] tabular-nums"
            >
              {countText}
            </motion.p>
          </motion.div>
          <motion.div
            initial={{ y: "101%" }}
            animate={{ y: ["101%", "0%", "0%", "-101%"] }}
            transition={{ duration: WIPE_DUR, times: [0, 0.42, 0.5, 1], ease: [expoInOut, "linear", expoInOut], delay: WIPE }}
            className="absolute inset-0 bg-accent"
          />
        </div>
      )}
    </section>
  );
};

export default HeroStatsTakeover;
