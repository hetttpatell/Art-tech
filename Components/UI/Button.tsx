import type { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";
type ButtonSize = "sm" | "md" | "lg" | "small" | "medium" | "large" | "full";

const sizeClassMap: Record<ButtonSize, string> = {
  sm: "sm",
  md: "md",
  lg: "lg",
  small: "sm",
  medium: "md",
  large: "lg",
  full: "full",
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  children?: ReactNode;
}

function Button({
  variant = "primary",
  size = "medium",
  className = "",
  children,
  ...props
}: ButtonProps) {
  const classes = ["btn", `btn--${variant}`, `btn--${sizeClassMap[size]}`, className]
    .filter(Boolean)
    .join(" ");

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
