import * as React from "react";
import { cn } from "@/lib/utils";

export interface StatCardProps {
  label: string;
  value: string;
  className?: string;
}

export function StatCard({ label, value, className }: StatCardProps) {
  return (
    <div className={cn(
      "bg-background-secondary border border-border-default p-600 rounded-400 flex flex-col items-center justify-center gap-200 text-center",
      className
    )}>
      <span className="text-3xl font-bold text-text-default tracking-tight">{value}</span>
      <span className="text-base text-text-secondary">{label}</span>
    </div>
  );
}
