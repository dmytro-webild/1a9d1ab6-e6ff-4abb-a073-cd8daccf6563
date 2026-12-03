import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Testimonial = { quote: string; name: string; role?: string; imageSrc?: string; imageAlt?: string };

type TestimonialHighlightSkipProps = {
  title: string;
  items: Testimonial[];
  interval?: number;
  ariaLabel?: string;
  className?: string;
};

const RollDigits = ({ value }: { value: string }) => (
  <div aria-hidden="true" className="flex leading-none">
    {value.split("").map((digit, index) => (
      <div key={index} className="h-[1em] overflow-hidden">
        <motion.div animate={{ y: `${-Number(digit)}em` }} transition={{ duration: 0.55, ease: [0.215, 0.61, 0.355, 1] }} className="flex flex-col">
          {Array.from({ length: 10 }, (_, n) => (
            <div key={n} className="h-[1em]">
              {n}
            </div>
          ))}
        </motion.div>
      </div>
    ))}
  </div>
);

const TestimonialHighlightSkip = ({ title, items, interval = 7, ariaLabel, className }: TestimonialHighlightSkipProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = items.length;
  const current = items[Math.min(active, count - 1)];
  const hasImages = items.some((item) => item.imageSrc);
  const width = String(count).length;

  useEffect(() => {
    if (reduce || paused || !inView || count < 2) return;
    const timer = setTimeout(() => setActive((index) => (index + 1) % count), interval * 1000);
    return () => clearTimeout(timer);
  }, [active, reduce, paused, inView, count, interval]);

  if (!current) return null;

  return (
    <section
      ref={ref}
      aria-label={ariaLabel ?? title}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      <div className="mx-auto flex w-[var(--container)] flex-col gap-[clamp(2.5rem,5vw,4rem)]">
        <MaskedLineReveal
          tag="h2"
          text={title}
          from="110%"
          duration={0.6}
          stagger={0.04}
          ease={[0.16, 1, 0.3, 1]}
          className="max-w-[20ch] text-balance text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
        />
        <motion.div
          initial={reduce ? false : { opacity: 0, y: kit.distance }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          transition={{ duration: 0.8, ease: kit.ease }}
          className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-8 lg:grid-cols-12"
        >
          {hasImages && (
            <div className="relative aspect-square w-full max-w-[20rem] overflow-hidden rounded-[var(--radius-image)] lg:col-span-4 lg:max-w-none xl:col-span-3">
              {items.map((item, index) =>
                item.imageSrc ? (
                  <Media
                    key={index}
                    src={item.imageSrc}
                    alt={index === active ? (item.imageAlt ?? item.name) : ""}
                    aria-hidden={index !== active}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "absolute inset-0 size-full object-cover transition-[opacity,filter] duration-[var(--dur-base)] ease-[var(--ease-out)]",
                      index === active ? "opacity-100 saturate-100 [transition-delay:0s,0.3s]" : "opacity-0 saturate-0",
                    )}
                  />
                ) : null,
              )}
            </div>
          )}
          <div className={cn("flex min-w-0 flex-col gap-[clamp(2rem,4vw,3rem)]", hasImages ? "lg:col-span-8 lg:col-start-5 xl:col-span-8 xl:col-start-5" : "lg:col-span-10")}>
            <blockquote className="grid min-w-0 [container-type:inline-size]">
              {items.map((item, index) => (
                <p
                  key={index}
                  aria-hidden="true"
                  className="invisible text-balance font-[family-name:var(--font-heading)] text-[length:clamp(var(--text-h2),5.2cqi,var(--text-h1))] uppercase leading-[1.1] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [grid-area:1/1] [overflow-wrap:anywhere]"
                >
                  {item.quote.replace(/\*/g, "")}
                </p>
              ))}
              <MaskedLineReveal
                key={active}
                tag="p"
                text={current.quote}
                accent
                from="110%"
                duration={0.6}
                stagger={0.04}
                ease={[0.16, 1, 0.3, 1]}
                className="text-balance font-[family-name:var(--font-heading)] text-[length:clamp(var(--text-h2),5.2cqi,var(--text-h1))] uppercase leading-[1.1] tracking-[var(--heading-tracking)] [font-weight:var(--heading-weight)] [grid-area:1/1] [overflow-wrap:anywhere]"
              />
            </blockquote>
            <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-6 border-t border-foreground/10 pt-6">
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.1] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">{current.name}</p>
                {current.role && <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground [overflow-wrap:anywhere]">{current.role}</p>}
              </div>
              {count > 1 && (
                <div className="flex items-center gap-[clamp(1rem,2.5vw,2rem)]">
                  <div className="flex items-center gap-3">
                    <div aria-hidden="true" className="grid size-[1.1rem] grid-cols-2 grid-rows-2">
                      <div className="bg-accent" />
                      <div />
                      <div />
                      <div className="bg-accent" />
                    </div>
                    <div className="contents">
                      <div aria-hidden="true" className="flex font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase tabular-nums [font-weight:var(--heading-weight)]">
                        <RollDigits value={String(active + 1).padStart(width, "0")} />
                        <div className="h-[1em] leading-none">/</div>
                        <RollDigits value={String(count)} />
                      </div>
                    </div>
                    <p aria-live="polite" className="sr-only">
                      {`${active + 1} / ${count}`}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" aria-label="Previous testimonial" onClick={() => setActive((index) => (index - 1 + count) % count)} className="btn-secondary min-w-[3rem]">
                      «
                    </button>
                    <button type="button" aria-label="Next testimonial" onClick={() => setActive((index) => (index + 1) % count)} className="btn-primary min-w-[3rem]">
                      »
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialHighlightSkip;
