"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function Tabs({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex flex-col gap-600", className)}>{children}</div>;
}

export function TabsList({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("flex border-b border-border-default mb-600", className)}>{children}</div>;
}

export function TabsTrigger({ 
  children, 
  active, 
  onClick 
}: { 
  children: React.ReactNode; 
  active: boolean; 
  onClick: () => void 
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "px-600 py-300 text-base font-medium transition-all border-b-2 cursor-pointer",
        active 
          ? "border-border-brand text-text-default" 
          : "border-transparent text-text-tertiary hover:text-text-secondary"
      )}
    >
      {children}
    </button>
  );
}

export function TabsContent({ children, active }: { children: React.ReactNode; active: boolean }) {
  if (!active) return null;
  return <div className="animate-in fade-in slide-in-from-top-1 duration-300">{children}</div>;
}
