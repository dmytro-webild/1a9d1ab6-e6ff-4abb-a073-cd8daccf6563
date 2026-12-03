import { useId, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FaqItem = { title: string; description: string };

type FaqHighlightRowsProps = {
  title: string;
  items: FaqItem[];
  ariaLabel?: string;
  className?: string;
};

const FaqHighlightRows = ({ title, items, ariaLabel, className }: FaqHighlightRowsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const id = useId();
  const [open, setOpen] = useState<number[]>([0]);

  const toggle = (index: number) => setOpen((list) => (list.includes(index) ? list.filter((n) => n !== index) : [...list, index]));

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] max-w-[56rem] flex-col items-center gap-[clamp(2.5rem,5vw,4rem)]">
        <MaskedLineReveal
          tag="h2"
          text={title}
          from="110%"
          duration={0.6}
          stagger={0.04}
          ease={[0.16, 1, 0.3, 1]}
          className="max-w-[20ch] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
        />
        <ul className="w-full">
          {items.map((item, index) => {
            const active = open.includes(index);
            return (
              <motion.li
                key={index}
                initial={reduce ? false : { opacity: 0, y: kit.distance }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -8% 0px" }}
                transition={{ duration: 0.8, ease: kit.ease, delay: Math.min(index, 5) * 0.06 }}
                className="group relative"
              >
                <h3>
                  <button
                    type="button"
                    id={`${id}-q-${index}`}
                    aria-expanded={active}
                    aria-controls={`${id}-a-${index}`}
                    onClick={() => toggle(index)}
                    className="grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] items-start gap-x-6 py-[clamp(1.25rem,2.2vw,1.75rem)] text-left"
                  >
                    <div className="min-w-0 text-balance text-[length:var(--text-h3)] leading-[1.1] [overflow-wrap:anywhere]">{item.title}</div>
                    <div aria-hidden="true" className="relative mt-[0.3em] size-4 shrink-0">
                      <div className={cn("absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 transition-colors duration-[var(--dur-fast)]", active ? "bg-accent" : "bg-foreground")} />
                      <div
                        className={cn(
                          "absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-foreground transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)]",
                          active && "scale-y-0",
                        )}
                      />
                    </div>
                  </button>
                </h3>
                <div
                  id={`${id}-a-${index}`}
                  role="region"
                  aria-labelledby={`${id}-q-${index}`}
                  inert={!active}
                  className={cn("grid transition-[grid-template-rows] duration-[var(--dur-base)] ease-[var(--ease-out)]", active ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="min-h-0 overflow-hidden">
                    <p className="max-w-[40em] pb-[clamp(1.5rem,2.5vw,2rem)] pr-10 text-pretty text-[length:var(--text-body)] leading-[1.5] text-muted-foreground">{item.description}</p>
                  </div>
                </div>
                <div aria-hidden="true" className="relative h-px bg-foreground/15">
                  <div
                    className={cn(
                      "absolute inset-0 origin-left bg-accent transition-transform duration-[var(--dur-base)] ease-[var(--ease-out)]",
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
                    )}
                  />
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default FaqHighlightRows;
