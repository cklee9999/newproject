import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Globe, Mail, Info, User, Play } from "lucide-react";

export interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const footerGroups = [
    {
      title: "Use cases",
      links: ["UI design", "UX design", "Wireframing", "Diagramming", "Brainstorming", "Online whiteboard", "Team collaboration"],
    },
    {
      title: "Explore",
      links: ["Design", "Prototyping", "Development features", "Design systems", "Collaboration features", "Design process", "FigJam"],
    },
    {
      title: "Resources",
      links: ["Blog", "Best practices", "Colors", "Color wheel", "Support", "Developers", "Resource library"],
    },
  ];

  return (
    <footer className={cn("w-full bg-background-secondary pt-1600 pb-800", className)}>
      <div className="container mx-auto px-400">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-800 mb-1600">
          {/* Logo & Social */}
          <div className="col-span-2 flex flex-col gap-600">
            <div className="flex items-center gap-200">
              <div className="w-800 h-800 bg-background-brand rounded-100 flex items-center justify-center">
                <span className="text-white text-xs font-bold">NH</span>
              </div>
              <span className="text-lg font-bold text-text-default">NH Investment</span>
            </div>
            <div className="flex gap-400 text-text-secondary">
              <Globe size={20} className="hover:text-text-brand cursor-pointer transition-colors" />
              <Mail size={20} className="hover:text-text-brand cursor-pointer transition-colors" />
              <Info size={20} className="hover:text-text-brand cursor-pointer transition-colors" />
              <User size={20} className="hover:text-text-brand cursor-pointer transition-colors" />
              <Play size={20} className="hover:text-text-brand cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Link Groups */}
          {footerGroups.map((group) => (
            <div key={group.title} className="flex flex-col gap-400">
              <h4 className="text-sm font-bold text-text-default uppercase tracking-wider">{group.title}</h4>
              <ul className="flex flex-col gap-200">
                {group.links.map((link) => (
                  <li key={link}>
                    <Link href="#" className="text-sm text-text-secondary hover:text-text-brand transition-colors">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="pt-800 border-t border-border-default flex flex-col md:flex-row justify-between items-center gap-400">
          <p className="text-xs text-text-tertiary">
            © 2026 NH Investment & Securities Co., Ltd. All rights reserved.
          </p>
          <div className="flex gap-600">
            <Link href="#" className="text-xs text-text-tertiary hover:text-text-brand transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-xs text-text-tertiary hover:text-text-brand transition-colors">Terms of Service</Link>
            <Link href="#" className="text-xs text-text-tertiary hover:text-text-brand transition-colors">Cookie Settings</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
