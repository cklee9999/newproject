import * as React from "react";
import { cn } from "@/lib/utils";
import { 
  Zap, 
  Shield, 
  Smile, 
  Globe, 
  Cpu, 
  Layers 
} from "lucide-react";

export interface FeatureGridProps {
  className?: string;
  title?: string;
  subtitle?: string;
}

export function FeatureGrid({ 
  className,
  title = "Heading",
  subtitle = "Subheading"
}: FeatureGridProps) {
  const features = [
    {
      icon: <Zap className="text-text-brand" size={24} />,
      title: "Title",
      description: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.",
    },
    {
      icon: <Shield className="text-text-brand" size={24} />,
      title: "Title",
      description: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.",
    },
    {
      icon: <Smile className="text-text-brand" size={24} />,
      title: "Title",
      description: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.",
    },
    {
      icon: <Globe className="text-text-brand" size={24} />,
      title: "Title",
      description: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.",
    },
    {
      icon: <Cpu className="text-text-brand" size={24} />,
      title: "Title",
      description: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.",
    },
    {
      icon: <Layers className="text-text-brand" size={24} />,
      title: "Title",
      description: "Body text for whatever you'd like to say. Add main takeaway points, quotes, anecdotes, or even a very very short story.",
    },
  ];

  return (
    <section className={cn("w-full py-2400 bg-background-default", className)}>
      <div className="container mx-auto px-400">
        <div className="mb-1600 text-center md:text-left">
          <h2 className="text-4xl font-bold text-text-default mb-200">{title}</h2>
          <p className="text-xl text-text-secondary">{subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-800 gap-y-1200">
          {features.map((feature, index) => (
            <div key={index} className="flex flex-col gap-400">
              <div className="w-1200 h-1200 rounded-200 bg-background-secondary flex items-center justify-center">
                {feature.icon}
              </div>
              <div className="flex flex-col gap-200">
                <h3 className="text-xl font-bold text-text-default">{feature.title}</h3>
                <p className="text-base text-text-secondary leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
