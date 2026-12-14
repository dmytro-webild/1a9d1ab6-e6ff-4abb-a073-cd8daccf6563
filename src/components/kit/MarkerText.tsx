"use client";

import { type ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type MarkerTextProps = {
  as?: "h1" | "h2" | "h3" | "h4" | "p" | "div";
  children: ReactNode;
  className?: string;
  color?: string;
};

const MarkerText = ({
  as = "p",
  children,
  className,
}: MarkerTextProps) => {
  const Tag = as;
  return (
    <Tag className={cn("relative font-[family-name:var(--font-heading)] uppercase leading-none tracking-tight", className)}>
      {children}
    </Tag>
  );
};

export default MarkerText;
