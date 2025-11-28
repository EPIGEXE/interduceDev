import { motion } from "framer-motion";
import { cn } from "../../lib/utils";

interface GlowTextProps {
  children: React.ReactNode;
  className?: string;
  color?: "purple" | "cyan" | "gold";
  as?: "h1" | "h2" | "h3" | "p" | "span";
  delay?: number;
}

const colorStyles = {
  purple: "from-accent-purple to-accent-cyan text-glow-purple",
  cyan: "from-accent-cyan to-accent-purple text-glow-cyan",
  gold: "from-accent-gold to-accent-purple",
};

export function GlowText({
  children,
  className,
  color = "purple",
  as: Component = "span",
  delay = 0,
}: GlowTextProps) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.6 }}
    >
      <Component
        className={cn(
          "bg-gradient-to-r bg-clip-text text-transparent",
          colorStyles[color],
          className
        )}
      >
        {children}
      </Component>
    </motion.span>
  );
}
