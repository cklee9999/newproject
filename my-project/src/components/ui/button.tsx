import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "danger" | "warning" | "positive" | "subtle";
  size?: "sm" | "md" | "lg" | "icon";
}

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonProps) {
  const variants = {
    primary: "bg-background-brand text-text-brand-inverse hover:bg-background-brand-hover",
    secondary: "bg-background-secondary text-text-default hover:bg-background-secondary-hover",
    outline: "border border-border-default text-text-default hover:bg-background-secondary",
    ghost: "text-text-default hover:bg-background-secondary",
    subtle: "bg-background-neutral-tertiary text-text-default hover:bg-background-neutral-secondary",
    danger: "bg-background-danger text-text-inverse hover:bg-background-danger-hover",
    warning: "bg-background-warning text-text-inverse hover:bg-background-warning-hover",
    positive: "bg-background-positive text-text-inverse hover:bg-background-positive-hover",
  };

  const sizes = {
    sm: "px-200 py-100 text-sm rounded-100",
    md: "px-400 py-200 text-base rounded-200",
    lg: "px-600 py-300 text-lg rounded-400",
    icon: "w-1000 h-1000 p-200 rounded-full flex items-center justify-center",
  };

  return (
    <button
      className={cn(
        "inline-flex items-center justify-center font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-brand active:scale-95 disabled:opacity-50 disabled:pointer-events-none cursor-pointer",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
