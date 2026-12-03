import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import NickhoRollLabel from "@/components/kit/NickhoRollLabel";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const power3InOut = [0.65, 0, 0.35, 1] as const;
const LINE_DELAYS = [0.18, 0.06, 0.3, 0, 0.24, 0.12];

type Link = { text: string; href: string };

type Column = { title: string; links: Link[] };

type FooterColumnLinesProps = {
  brand: string;
  logoSrc?: string;
  columns: Column[];
  credit?: Link;
  legalLinks?: Link[];
  ariaLabel?: string;
  className?: string;
};

const FooterColumnLines = ({ brand, logoSrc, columns, credit, legalLinks = [], ariaLabel, className }: FooterColumnLinesProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();

  return (
    <footer aria-label={ariaLabel ?? `${brand} footer`} className={cn("relative overflow-hidden bg-background text-foreground", className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {LINE_DELAYS.map((delay, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.6, ease: power3InOut, delay }}
            style={{ left: `${((i + 1) * 100) / 7}%` }}
            className={cn("absolute inset-y-0 w-px origin-top bg-[color-mix(in_srgb,var(--foreground)_6%,transparent)]", (i === 1 || i === 4) && "hidden md:block")}
          />
        ))}
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: kit.distance }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: kit.slow, ease: kit.ease }}
        className="relative mx-auto flex w-[var(--container)] flex-col gap-[clamp(3.5rem,10vw,10rem)] pb-[clamp(1.5rem,3vw,2rem)] pt-[var(--section-space)]"
      >
        <div className="grid gap-[clamp(2.5rem,6vw,3rem)] lg:grid-cols-[1fr_auto] lg:gap-x-[var(--gap)]">
          <a href="#" aria-label={brand} className="flex min-w-0 items-start">
            {logoSrc ? (
              <Media src={logoSrc} alt={brand} decoding="async" loading="lazy" className="h-[clamp(1.25rem,1.7vw,1.5rem)] w-auto object-contain" />
            ) : (
              <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-none [overflow-wrap:anywhere]">{brand}</p>
            )}
          </a>
          {columns.length > 0 && (
            <nav aria-label="Footer" className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-[2.5rem] sm:grid-cols-3 lg:flex lg:gap-x-[clamp(2.5rem,6vw,7rem)]">
              {columns.map((column, i) => (
                <div key={`${i}-${column.title}`} className="min-w-0 lg:min-w-[9rem]">
                  <p className="text-[length:var(--text-small)] font-bold leading-[1.4]">{column.title}</p>
                  <ul className="mt-[clamp(1.25rem,2.5vw,1.75rem)] flex flex-col gap-[clamp(0.75rem,1.4vw,1rem)]">
                    {column.links.map((link, j) => (
                      <li key={`${j}-${link.text}`}>
                        <a href={link.href} className="group inline-flex max-w-full text-[length:var(--text-small)] leading-[1.4] text-muted-foreground transition-colors duration-300 hover:text-foreground">
                          <NickhoRollLabel text={link.text} className="max-w-full" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          )}
        </div>

        {(credit || legalLinks.length > 0) && (
          <div className="flex flex-col gap-[0.75rem] sm:flex-row sm:items-end sm:justify-between">
            {credit ? (
              <a href={credit.href} className="group inline-flex text-[length:var(--text-small)] leading-[1.4] text-muted-foreground transition-colors duration-300 hover:text-foreground">
                <NickhoRollLabel text={credit.text} />
              </a>
            ) : (
              <div />
            )}
            {legalLinks.length > 0 && (
              <div className="flex flex-wrap gap-x-[1.5rem] gap-y-[0.5rem]">
                {legalLinks.map((link, i) => (
                  <a key={`${i}-${link.text}`} href={link.href} className="group inline-flex text-[length:var(--text-small)] leading-[1.4] text-muted-foreground transition-colors duration-300 hover:text-foreground">
                    <NickhoRollLabel text={link.text} />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </motion.div>
    </footer>
  );
};

export default FooterColumnLines;
