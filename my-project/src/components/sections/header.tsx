"use client";

import * as React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";

export interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { name: "Products", href: "#" },
    { name: "Solutions", href: "#" },
    { name: "Community", href: "#" },
    { name: "Resources", href: "#" },
    { name: "Pricing", href: "#" },
    { name: "Contact", href: "#" },
  ];

  return (
    <header className={cn("sticky top-0 z-50 w-full bg-background-default border-b border-border-default h-[80px] flex items-center", className)}>
      <div className="container mx-auto px-400 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-200">
          <div className="w-[40px] h-[40px] bg-background-brand rounded-200 flex items-center justify-center">
             <span className="text-white font-bold">NH</span>
          </div>
          <span className="text-xl font-bold text-text-default">NH Investment & Securities</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-600">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-base font-medium text-text-default hover:text-text-brand transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-400">
          <Button variant="ghost" size="sm">Sign in</Button>
          <Button variant="primary" size="sm">Register</Button>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-200 text-text-default"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-background-default border-b border-border-default md:hidden flex flex-col p-400 gap-400 shadow-lg">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href}
              className="text-lg font-medium text-text-default py-200"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex flex-col gap-200 pt-400 border-t border-border-default">
            <Button variant="ghost" className="w-full justify-start">Sign in</Button>
            <Button variant="primary" className="w-full">Register</Button>
          </div>
        </div>
      )}
    </header>
  );
}
