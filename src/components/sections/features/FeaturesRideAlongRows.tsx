import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { usePreloadImages } from "@/components/kit/kitMotion";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import FilmPreviewLayers, { useFilmPreview } from "@/components/animation/FilmPreview";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Row = { title: string; description?: string; meta?: string; href?: string; imageSrc?: string; imageAlt?: string };

type FeaturesRideAlongRowsProps = {
  title: string;
  items: Row[];
  viewText?: string;
  ariaLabel?: string;
  className?: string;
};

const EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

const FeaturesRideAlongRows = ({ title, items, viewText = "View", ariaLabel, className }: FeaturesRideAlongRowsProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef);
  const { listProps, enterRow, layers } = useFilmPreview<HTMLDivElement>();
  const hasImages = items.some((item) => item.imageSrc);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} data-scene="" className={cn("relative overflow-clip bg-deep py-[var(--section-space)] text-deep-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <MaskedLineReveal tag="h2" text={title} duration={0.6} stagger={0.04} ease={EXPO} className="mx-auto max-w-[16em] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]" />
        <div {...listProps} className="relative mt-[clamp(3rem,7vw,7.5rem)]">
          <ul className="flex flex-col">
            {items.map((item, index) => {
              const body = (
                <div className="flex flex-col gap-[1rem] py-[clamp(1.25rem,2vw,1.75rem)] md:flex-row md:items-center md:justify-between md:gap-[var(--gap)]">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    {item.imageSrc && (
                      <div className="relative h-32 w-full shrink-0 overflow-hidden rounded-[var(--radius-image)] bg-deep-foreground/10 sm:h-20 sm:w-32 md:h-24 md:w-36">
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt || item.title}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    )}
                    <div className="flex min-w-0 flex-col gap-[0.375rem]">
                      <h3 className="text-[length:var(--text-h3)] font-semibold leading-[1.2] [overflow-wrap:anywhere]">{item.title}</h3>
                      {item.description && <p className="text-[length:var(--text-small)] leading-[1.4] text-deep-foreground/80">{item.description}</p>}
                    </div>
                  </div>
                  {item.meta && (
                    <p className="shrink-0 whitespace-nowrap text-[length:var(--text-body)] font-medium leading-[1.4] tabular-nums text-accent md:self-center">
                      {item.meta}
                    </p>
                  )}
                </div>
              );
              return (
                <motion.li
                  key={index}
                  initial={reduce ? false : { opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                  transition={{ duration: 0.8, ease: EXPO, delay: Math.min(index, 3) * 0.06 }}
                  onMouseEnter={() => enterRow(index)}
                  className="border-b border-deep-foreground/20 text-deep-foreground transition-[color,border-color] duration-[600ms] ease-[cubic-bezier(0.45,0,0.55,1)] hover:border-accent hover:text-accent hover:duration-200 hover:ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
                >
                  {item.href ? (
                    <a href={item.href} className="block">
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </motion.li>
              );
            })}
          </ul>
          {hasImages && (
            <div className="hidden [@media(hover:hover)_and_(pointer:fine)]:contents">
              <FilmPreviewLayers
                layers={layers}
                count={items.length}
                viewText={viewText}
                frameClassName="w-[clamp(10rem,22vw,20rem)] rounded-[var(--radius-image)]"
                labelClassName="font-[family-name:var(--font-heading)] uppercase"
                renderSlide={(index) => (
                  <div key={index} className="relative aspect-square w-full bg-deep-foreground/10">
                    {items[index].imageSrc && <Media src={items[index].imageSrc} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
                  </div>
                )}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default FeaturesRideAlongRows;
