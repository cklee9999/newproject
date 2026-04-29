import * as React from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export interface HeroPanelProps {
  className?: string;
}

export function HeroPanel({ className }: HeroPanelProps) {
  return (
    <section className={cn("w-full py-2400 bg-background-secondary", className)}>
      <div className="container mx-auto px-400">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-1600 items-center">
          {/* Text Content */}
          <div className="flex flex-col gap-800">
            <div className="flex flex-col gap-400">
              <h1 className="text-5xl md:text-6xl font-bold text-text-default leading-tight">
                Invest in your future with <span className="text-text-brand">NH Investment</span>
              </h1>
              <p className="text-xl text-text-secondary leading-relaxed max-w-xl">
                Experience the next generation of financial services. We provide innovative solutions for your investment success.
              </p>
            </div>
            <div className="flex flex-wrap gap-400">
              <Button size="lg" className="px-800">Get Started</Button>
              <Button variant="outline" size="lg" className="px-800">Learn More</Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-800 pt-800 border-t border-border-default">
              <div className="flex flex-col gap-100">
                <span className="text-3xl font-bold text-text-default">4,000+</span>
                <span className="text-sm text-text-tertiary">Active Users</span>
              </div>
              <div className="flex flex-col gap-100">
                <span className="text-3xl font-bold text-text-default">165+</span>
                <span className="text-sm text-text-tertiary">Countries</span>
              </div>
              <div className="flex flex-col gap-100">
                <span className="text-3xl font-bold text-text-default">10+</span>
                <span className="text-sm text-text-tertiary">Years Experience</span>
              </div>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative h-[500px] md:h-[600px] grid grid-cols-2 gap-400">
            <div className="relative h-full rounded-400 overflow-hidden shadow-2xl translate-y-800">
              <Image 
                src="/images/hero-1.png" 
                alt="Investment Growth" 
                fill 
                className="object-cover"
              />
            </div>
            <div className="relative h-full rounded-400 overflow-hidden shadow-2xl -translate-y-400">
              <Image 
                src="/images/hero-2.png" 
                alt="Professional Atmosphere" 
                fill 
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
