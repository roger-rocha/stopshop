import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const variants = {
  primary:
    "bg-brand-coral text-white hover:bg-brand-coral-dark shadow-glow-coral font-semibold",
  secondary:
    "border border-border-subtle bg-white text-text-primary hover:border-brand-coral hover:text-brand-coral hover:shadow-card",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp-dark",
  ghost: "bg-transparent text-text-secondary hover:text-brand-coral",
  "outline-light":
    "border border-white/30 bg-white/10 text-white hover:bg-white/20 hover:border-white/50",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

interface CTAButtonProps {
  children: ReactNode;
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  href?: string;
  /** Só funciona quando o CTAButton é renderizado dentro de um Client Component. */
  onClick?: () => void;
  className?: string;
  external?: boolean;
}

/*
 * Sem "use client": o hover/tap é feito em CSS, então o botão pode ser
 * renderizado no servidor sem carregar o motion no bundle.
 * O scale usa `transform` (e não a propriedade `scale` do Tailwind) porque a
 * regra global de a/button no globals.css fica fora de @layer e vence as
 * utilities de transition — e a lista dela inclui transform, mas não scale.
 */
export function CTAButton({
  children,
  variant = "primary",
  size = "md",
  href,
  onClick,
  className,
  external,
}: CTAButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-button font-medium ease-[cubic-bezier(0.16,1,0.3,1)] hover:[transform:scale(1.03)] active:[transform:scale(0.97)]",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
