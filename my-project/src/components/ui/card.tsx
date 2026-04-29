import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "outline" | "ghost";
}

export function Card({ className, variant = "default", ...props }: CardProps) {
  const variants = {
    default: "bg-background-default shadow-sm border border-border-default",
    outline: "border border-border-tertiary bg-transparent",
    ghost: "bg-background-secondary border-none",
  };

  return (
    <div
      className={cn("rounded-xl overflow-hidden", variants[variant], className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-600 py-400 flex flex-col gap-100", className)} {...props} />;
}

export function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-600 pb-600 pt-0", className)} {...props} />;
}

export function CardFooter({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-600 py-400 flex items-center border-t border-border-default", className)} {...props} />;
}
