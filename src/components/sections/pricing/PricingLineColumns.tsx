import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MaskedLineReveal from "@/components/animation/MaskedLineReveal";
import { useKitMotion } from "@/components/kit/kitMotion";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = {
  name: string;
  price: string;
  period?: string;
  description?: string;
  features: string[];
  cta: { text: string; href: string };
  featured?: boolean;
};

type PricingLineColumnsProps = {
  title: string;
  items: Plan[];
  ariaLabel?: string;
  className?: string;
};

const PricingLineColumns = ({ title, items, ariaLabel, className }: PricingLineColumnsProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const count = items.length;

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto flex w-[var(--container)] flex-col items-center gap-[clamp(2.5rem,5vw,4.5rem)]">
        <MaskedLineReveal
          tag="h2"
          text={title}
          from="110%"
          duration={0.6}
          stagger={0.04}
          ease={[0.16, 1, 0.3, 1]}
          className="max-w-[20ch] text-balance text-center text-[length:var(--text-h1)] leading-[1.1] [overflow-wrap:anywhere]"
        />
        <ul
          className={cn(
            "grid w-full grid-cols-1 border-foreground/10 lg:border-r",
            count >= 2 && "lg:grid-cols-2",
            count >= 3 && "lg:grid-cols-3",
            count >= 4 && "lg:grid-cols-2 xl:grid-cols-4",
            count === 1 && "mx-auto max-w-[32rem] lg:border-r-0",
          )}
        >
          {items.map((plan, index) => (
            <motion.li
              key={index}
              initial={reduce ? false : { opacity: 0, y: kit.distance }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -10% 0px" }}
              transition={{ duration: 0.8, ease: kit.ease, delay: (index % 4) * 0.12 }}
              className={cn(
                "relative flex min-w-0 flex-col border-t border-foreground/10 px-[clamp(1.25rem,2.2vw,2rem)] pb-[clamp(1.5rem,3vw,2.5rem)] pt-[clamp(1.75rem,3vw,2.5rem)] [container-type:inline-size] lg:border-l",
                count === 1 && "lg:border-x",
              )}
            >
              <motion.div
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: kit.slow, ease: kit.ease, delay: 0.2 + (index % 4) * 0.12 }}
                className={cn("absolute inset-x-0 -top-px origin-left", plan.featured ? "h-1 bg-accent" : "h-px bg-foreground/40")}
              />
              <div className="flex items-start justify-between gap-4">
                <h3 className="min-w-0 text-[length:var(--text-h3)] leading-[1.1] [overflow-wrap:anywhere]">{plan.name}</h3>
                {plan.featured && (
                  <div aria-hidden="true" className="mt-[0.2em] grid size-[0.9rem] shrink-0 grid-cols-2 grid-rows-2">
                    <div className="bg-accent" />
                    <div />
                    <div />
                    <div className="bg-accent" />
                  </div>
                )}
              </div>
              <div className="mt-[clamp(1rem,3vw,2.5rem)] flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <p className="whitespace-nowrap font-[family-name:var(--font-heading)] text-[length:min(calc(var(--text-h1)*1.4),20cqi)] uppercase leading-none tabular-nums [font-weight:var(--heading-weight)]">{plan.price}</p>
                {plan.period && <p className="text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">{plan.period}</p>}
              </div>
              {plan.description && <p className="mt-4 max-w-[30em] text-pretty text-[length:var(--text-body)] leading-[1.4] text-muted-foreground">{plan.description}</p>}
              <ul className="mb-[clamp(1.5rem,4vw,3rem)] mt-[clamp(1.25rem,3vw,2rem)] border-b border-foreground/10">
                {plan.features.map((feature, f) => (
                  <li key={f} className={cn("flex items-start gap-3 border-t py-2.5 lg:py-3", plan.featured ? "border-accent" : "border-foreground/10")}>
                    <div aria-hidden="true" className={cn("mt-[0.55em] size-1.5 shrink-0", plan.featured ? "bg-accent" : "bg-foreground/40")} />
                    <p className="min-w-0 text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{feature}</p>
                  </li>
                ))}
              </ul>
              <a href={plan.cta.href} className={cn("group mt-auto w-full", plan.featured ? "btn-primary" : "btn-secondary")}>
                <NickhoRollLabel text={plan.cta.text} />
              </a>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default PricingLineColumns;
