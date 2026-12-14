"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import MarkerText from "@/components/kit/MarkerText";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ParticleShape = "screen" | "code" | "pen" | "bag" | "chart" | "globe";

export type ParticleBentoItem = {
  title: string;
  description?: string;
  meta?: string;
  href?: string;
  imageSrc?: string;
  imageAlt?: string;
  tags?: string[];
  shape?: ParticleShape;
};

type ParticleBentoProps = {
  items: ParticleBentoItem[];
  label?: string;
  title?: string;
  viewText?: string;
  primaryButton?: { text: string; href: string };
  secondaryButton?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
  still?: boolean;
};

const ease = [0.22, 1, 0.36, 1] as const;

const ParticleBento = ({
  items,
  label = "OUR SERVICES",
  title = "Bespoke packages for every vehicle",
  primaryButton,
  secondaryButton,
  ariaLabel,
  className,
}: ParticleBentoProps) => {
  const reduceMotion = useReducedMotion();
  const hasHeader = Boolean(label || title || primaryButton || secondaryButton);

  return (
    <section
      aria-label={ariaLabel || title || label || "Services"}
      className={cn(
        "relative bg-background px-6 py-20 text-foreground md:px-12 md:py-32",
        className
      )}
    >
      <div className="mx-auto flex max-w-[var(--container)] flex-col gap-12">
        {hasHeader && (
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-12 text-center md:text-left">
            <div className="flex min-w-0 flex-col gap-3">
              {label && (
                <p className="inline-flex w-fit mx-auto md:mx-0 items-center rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1 text-xs font-mono font-bold uppercase tracking-widest text-primary">
                  {label}
                </p>
              )}
              {title && (
                <MarkerText
                  as="h2"
                  color="var(--foreground)"
                  className="text-balance text-[clamp(2rem,1.2rem+3vw,4rem)] font-heading uppercase leading-none tracking-tight"
                >
                  {title}
                </MarkerText>
              )}
            </div>
            {(primaryButton || secondaryButton) && (
              <div className="flex max-w-md flex-col gap-5">
                <div className="flex flex-wrap gap-3 justify-center md:justify-end">
                  {primaryButton && (
                    <a
                      href={primaryButton.href}
                      className="btn-primary inline-flex h-11 items-center justify-center rounded-[var(--radius-button,999px)] bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25"
                    >
                      {primaryButton.text}
                    </a>
                  )}
                  {secondaryButton && (
                    <a
                      href={secondaryButton.href}
                      className="btn-secondary inline-flex h-11 items-center justify-center rounded-[var(--radius-button,999px)] bg-secondary px-6 text-sm font-semibold text-secondary-foreground"
                    >
                      {secondaryButton.text}
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        <div className="relative">
          <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => (
              <motion.li
                key={item.title + i}
                initial={reduceMotion ? false : { opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.7, ease, delay: (i % 3) * 0.1 }}
                className="group relative flex flex-col overflow-hidden rounded-[var(--radius-card,1.5rem)] border border-border/60 bg-card/60 backdrop-blur-sm transition-all duration-500 hover:border-primary/50 hover:bg-card hover:shadow-2xl hover:shadow-primary/10"
              >
                {/* Image Header Slot */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gradient-to-b from-primary/5 to-transparent">
                  {item.imageSrc && (
                    <img
                      src={item.imageSrc}
                      alt={item.imageAlt || item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-60" />

                  {item.meta && (
                    <div className="absolute top-4 right-4 z-10 rounded-full bg-primary/90 px-3.5 py-1 font-mono text-xs font-bold uppercase tracking-wider text-primary-foreground shadow-md backdrop-blur-md">
                      {item.meta}
                    </div>
                  )}
                </div>

                {/* Card Content Body */}
                <div className="flex flex-1 flex-col gap-3 p-6 pt-4">
                  <h3 className="font-heading text-[length:var(--text-h3)] uppercase leading-tight text-foreground transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>

                  {item.description && (
                    <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  )}

                  {item.href && (
                    <div className="mt-auto pt-3">
                      <a
                        href={item.href}
                        className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-primary transition-all hover:gap-3"
                      >
                        Book Service
                        <svg
                          className="size-4"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </a>
                    </div>
                  )}
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default ParticleBento;
