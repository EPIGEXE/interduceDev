import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "../../lib/utils";

interface GlowIconProps {
  icon: LucideIcon;
  size?: number;
  color?: "purple" | "cyan" | "gold";
  className?: string;
  animate?: boolean;
}

const colorStyles = {
  purple: {
    icon: "text-accent-purple",
    glow: "shadow-[0_0_20px_rgba(139,92,246,0.4)]",
    bg: "bg-accent-purple/10",
    border: "border-accent-purple/30",
  },
  cyan: {
    icon: "text-accent-cyan",
    glow: "shadow-[0_0_20px_rgba(6,182,212,0.4)]",
    bg: "bg-accent-cyan/10",
    border: "border-accent-cyan/30",
  },
  gold: {
    icon: "text-accent-gold",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.4)]",
    bg: "bg-accent-gold/10",
    border: "border-accent-gold/30",
  },
};

export function GlowIcon({
  icon: Icon,
  size = 24,
  color = "purple",
  className,
  animate = true,
}: GlowIconProps) {
  const styles = colorStyles[color];

  return (
    <motion.div
      whileHover={animate ? { scale: 1.1 } : undefined}
      className={cn(
        "inline-flex items-center justify-center rounded-xl p-3",
        "border backdrop-blur-sm transition-all duration-300",
        styles.bg,
        styles.border,
        styles.glow,
        className
      )}
    >
      <Icon size={size} className={styles.icon} strokeWidth={1.5} />
    </motion.div>
  );
}
