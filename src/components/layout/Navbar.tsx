"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import Image from "next/image";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
    setMobileMenuOpen(false); // close mobile menu on click
  };

  const navLinks = [
    { label: "About", id: "about" },
    { label: "Services", id: "services" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <header className="fixed top-0 w-full bg-white/95 backdrop-blur-sm border-b border-gray-100 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            {/* Show coloured logo on md+ screens */}
            <div className="hidden md:block">
              <Image
                src="/images/ramz-logo-coloured.png"
                alt="RAMZ Contractors Logo"
                width={160}
                height={40}
                priority
              />
            </div>
            {/* Show icon logo on small screens */}
            <div className="md:hidden">
              <Image
                src="/images/ramz-logo-icon.png"
                alt="RAMZ Contractors Logo Icon"
                width={40}
                height={40}
                priority
              />
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="text-gray-600 hover:text-red-600 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <Button
              className="bg-red-600 hover:bg-red-700 text-white"
              onClick={() => scrollToSection("contact")}
            >
              Get Quote
            </Button>
          </nav>

          {/* Mobile Hamburger */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 rounded-md text-gray-600 hover:text-red-600 transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      {/* Full-screen Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed top-0 left-0 w-full h-screen bg-white z-50 flex flex-col items-center justify-center space-y-8 relative">
          {/* Close Icon */}
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="absolute top-6 right-6 p-2 rounded-md text-gray-600 hover:text-red-600"
          >
            <X className="w-6 h-6" />
          </button>

          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="text-2xl font-semibold text-gray-700 hover:text-red-600"
            >
              {link.label}
            </button>
          ))}
          <Button
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3"
            onClick={() => scrollToSection("contact")}
          >
            Get Quote
          </Button>
        </div>
      )}
    </header>
  );
}
