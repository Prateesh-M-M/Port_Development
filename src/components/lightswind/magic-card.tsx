import React, { useCallback } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { cn } from "../lib/utils";

export interface MagicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  className?: string;
  /** Radius of the cursor glow in px */
  gradientSize?: number;
  /** Border outline colours (three stops, left to right) */
  gradientFrom?: string;
  gradientVia?: string;
  gradientTo?: string;
  /** Inner spotlight: [core, halo] colours for each theme (use low alpha) */
  spotlightDark?: [string, string];
  spotlightLight?: [string, string];
  /** Border outline thickness in px */
  borderWidth?: number;
}

export function MagicCard({
  children,
  className,
  gradientSize = 320,
  gradientFrom = "#6366f1", // indigo
  gradientVia = "#d946ef", // fuchsia
  gradientTo = "#fb923c", // orange
  spotlightDark = ["rgba(129, 140, 248, 0.16)", "rgba(217, 70, 239, 0.07)"],
  spotlightLight = ["rgba(99, 102, 241, 0.10)", "rgba(217, 70, 239, 0.04)"],
  borderWidth = 5,
  ...props
}: MagicCardProps) {
  const mouseX = useMotionValue(-gradientSize);
  const mouseY = useMotionValue(-gradientSize);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const { left, top } = e.currentTarget.getBoundingClientRect();
      mouseX.set(e.clientX - left);
      mouseY.set(e.clientY - top);
    },
    [mouseX, mouseY]
  );

  const handleMouseLeave = useCallback(() => {
    mouseX.set(-gradientSize);
    mouseY.set(-gradientSize);
  }, [mouseX, mouseY, gradientSize]);

  // Soft, eased spotlight (core -> halo -> transparent) so there's no hard edge.
  const spotlightDarkBg = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${spotlightDark[0]} 0%, ${spotlightDark[1]} 45%, transparent 80%)`;
  const spotlightLightBg = useMotionTemplate`radial-gradient(${gradientSize}px circle at ${mouseX}px ${mouseY}px, ${spotlightLight[0]} 0%, ${spotlightLight[1]} 45%, transparent 80%)`;

  // Outline gradient: tighter than the spotlight so it traces the edge near the cursor.
  const borderBg = useMotionTemplate`radial-gradient(${gradientSize * 0.85}px circle at ${mouseX}px ${mouseY}px, ${gradientFrom} 0%, ${gradientVia} 40%, ${gradientTo} 70%, transparent 100%)`;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/60 bg-card/80 p-8 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl cursor-pointer",
        className
      )}
      {...props}
    >
      {/* Spotlight (light mode) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:hidden"
        style={{ background: spotlightLightBg }}
      />

      {/* Spotlight (dark mode) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 hidden rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100 dark:block"
        style={{ background: spotlightDarkBg }}
      />

      {/* Glowing border outline (masked so ONLY the edge shows) */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px z-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: borderBg,
          padding: borderWidth,
          // Two stacked masks: one clipped to the content box, one to the
          // border box. XOR/exclude leaves just the padding ring visible.
          maskImage: "linear-gradient(#000, #000), linear-gradient(#000, #000)",
          maskClip: "content-box, border-box",
          maskComposite: "exclude",
          WebkitMaskImage: "linear-gradient(#000, #000), linear-gradient(#000, #000)",
          WebkitMaskClip: "content-box, border-box",
          WebkitMaskComposite: "xor",
        }}
      />

      <div className="relative z-10 flex h-full w-full flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

export default MagicCard;