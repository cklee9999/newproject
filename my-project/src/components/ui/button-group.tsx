import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  align?: "start" | "end" | "center" | "justify" | "stack";
  gap?: "none" | "sm" | "md" | "lg";
}

export function ButtonGroup({ 
  className, 
  align = "start", 
  gap = "md",
  children, 
  ...props 
}: ButtonGroupProps) {
  const alignClasses = {
    start: "flex-row justify-start",
    end: "flex-row justify-end",
    center: "flex-row justify-center",
    justify: "flex-row",
    stack: "flex-col",
  };

  const gapClasses = {
    none: "gap-0",
    sm: "gap-100",
    md: "gap-200",
    lg: "gap-400",
  };

  return (
    <div
      className={cn(
        "flex w-full",
        alignClasses[align],
        gapClasses[gap],
        align === "justify" && "[&>*]:flex-1",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
