import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Globe, Mail, Info, User, Play } from "lucide-react";

export function LandingFooter() {
  const footerGroups = [
    {
      title: "소개",
      links: ["강의이력", "서비스", "전문분야", "연락하기"],
    },
    {
      title: "커뮤니티",
      links: ["Figmapedia", "Figma Community", "Design System", "AI Design"],
    },
    {
      title: "소셜",
      links: ["Instagram", "LinkedIn", "YouTube", "GitHub"],
    },
  ];

  return (
    <footer className="w-full bg-background-default border-t border-border-default pt-1600 pb-4000 px-400">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-1200">
        {/* Logo & Social */}
        <div className="flex flex-col gap-800">
          <div className="flex items-center gap-200">
            <div className="w-1000 h-1000 bg-background-brand rounded-200 flex items-center justify-center">
              <span className="text-white font-bold text-lg">NH</span>
            </div>
            <span className="text-xl font-bold text-text-default">NH Training</span>
          </div>
          <div className="flex gap-600 text-text-secondary">
            <Globe size={24} className="hover:text-text-brand cursor-pointer transition-colors" />
            <Mail size={24} className="hover:text-text-brand cursor-pointer transition-colors" />
            <Info size={24} className="hover:text-text-brand cursor-pointer transition-colors" />
            <User size={24} className="hover:text-text-brand cursor-pointer transition-colors" />
            <Play size={24} className="hover:text-text-brand cursor-pointer transition-colors" />
          </div>
        </div>

        {/* Link Groups */}
        {footerGroups.map((group) => (
          <div key={group.title} className="flex flex-col gap-600">
            <h4 className="text-base font-bold text-text-default">{group.title}</h4>
            <ul className="flex flex-col gap-400">
              {group.links.map((link) => (
                <li key={link}>
                  <Link href="#" className="text-base text-text-secondary hover:text-text-brand transition-colors">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </footer>
  );
}
