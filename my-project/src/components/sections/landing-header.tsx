"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ButtonGroup } from "@/components/ui/button-group";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export function LandingHeader() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { name: "소개", href: "#" },
    { name: "강의이력", href: "#" },
    { name: "서비스", href: "#" },
    { name: "전문분야", href: "#" },
    { name: "연락하기", href: "#" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-background-default border-b border-border-default h-[80px] flex items-center">
      <div className="container mx-auto px-400 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-200">
          <div className="w-[40px] h-[40px] bg-background-brand rounded-200 flex items-center justify-center">
             <span className="text-white font-bold">NH</span>
          </div>
          <span className="text-xl font-bold text-text-default hidden sm:block">NH Training</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-400 bg-background-secondary p-100 rounded-full">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="px-400 py-100 text-base font-medium text-text-default hover:bg-background-default hover:shadow-sm rounded-full transition-all"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-300">
          <Button variant="primary" size="sm" className="px-600">교육 문의</Button>
          <Button variant="subtle" size="sm" className="px-600">강의 이력</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="lg:hidden p-200 text-text-default"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-background-default border-b border-border-default lg:hidden flex flex-col p-400 gap-400 shadow-lg">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-lg font-medium text-text-default py-200 px-400 hover:bg-background-secondary rounded-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-200 pt-400 border-t border-border-default">
            <Button variant="primary" className="w-full h-1200">교육 문의</Button>
            <Button variant="subtle" className="w-full h-1200">강의 이력</Button>
          </div>
        </div>
      )}
    </header>
  );
}
