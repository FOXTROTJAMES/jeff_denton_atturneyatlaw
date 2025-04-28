"use client"

import Link from 'next/link';
import React, { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/">
            <span className="font-bold text-xl">Jeff Denton</span>
            <span className="text-slate-300 ml-2 hidden sm:block">Attorney at Law</span>
            </Link>
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-8">
              <a href="about" className="text-slate-200 hover:text-white hover:underline font-medium">
                About
              </a>
              <a href="contact" className="text-slate-200 hover:text-white hover:underline font-medium">
                Contact
              </a>
              <a href="testimonials" className="text-slate-200 hover:text-white hover:underline font-medium">
                Testimonials
              </a>
            </div>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-slate-300 hover:text-white hover:bg-slate-700 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {/* Menu icon */}
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth="2" 
                  d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} 
                />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a 
              href="about" 
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-slate-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </a>
            <a 
              href="contact" 
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-slate-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </a>
            <a 
              href="testimonials" 
              className="block px-3 py-2 rounded-md text-base font-medium text-white hover:bg-slate-700"
              onClick={() => setMobileMenuOpen(false)}
            >
              Testimonials
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}