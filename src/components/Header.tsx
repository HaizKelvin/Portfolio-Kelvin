/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { NavItem } from "../types";
import { BrandLogo } from "./BrandLogo";

interface HeaderProps {
  activePage: string;
  onPageChange: (page: string) => void;
  onOpenHireMe: () => void;
}

export function Header({ activePage, onPageChange, onOpenHireMe }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);

  const navItems: NavItem[] = [
    { id: "nav-home", label: "Home", href: "home" },
    { id: "nav-about", label: "About", href: "about" },
    { id: "nav-services", label: "Services", href: "services" },
    { id: "nav-portfolio", label: "Portfolio", href: "portfolio" },
    { id: "nav-contact", label: "Contact", href: "contact" },
  ];

  const handleNavClick = (pageId: string) => {
    setIsOpen(false);
    onPageChange(pageId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header 
      id="main-header"
      className="sticky top-0 z-50 w-full bg-black/80 backdrop-blur-md border-b border-neutral-900/50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a 
          id="header-logo"
          href="#home" 
          onClick={(e) => {
            e.preventDefault();
            handleNavClick("home");
          }}
          className="flex items-center space-x-3 group focus:outline-hidden"
        >
          <BrandLogo className="w-8 h-8 group-hover:scale-105 transition-transform duration-300" />
          <span className="font-display text-lg sm:text-xl font-bold tracking-widest text-white group-hover:text-gold-500 transition-colors duration-300">
            HAIZ KELVIN<span className="text-gold-500">.</span>
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const pageId = item.href;
            const isActive = activePage === pageId;
            return (
              <a
                key={item.id}
                id={item.id}
                href={`#${pageId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(pageId);
                }}
                className={`text-sm tracking-wider uppercase font-sans font-medium transition-all duration-300 relative py-2 ${
                  isActive ? "text-gold-500 font-semibold" : "text-neutral-400 hover:text-white"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="underline"
                    className="absolute bottom-0 left-0 w-full h-[2px] bg-gold-500"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
          <button
            id="nav-cta-desktop"
            onClick={onOpenHireMe}
            className="px-5 py-2.5 bg-neutral-900 border border-gold-500/20 hover:border-gold-500 text-gold-500 font-sans tracking-wide text-xs uppercase font-semibold rounded-none hover:bg-gold-500 hover:text-black transition-all duration-300 cursor-pointer"
            style={{ minHeight: "44px" }}
          >
            Hire Me
          </button>
        </nav>

        {/* Mobile Nav Toggle Button */}
        <button
          id="mobile-nav-toggle"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close Menu" : "Open Menu"}
          className="md:hidden flex items-center justify-center w-11 h-11 text-neutral-400 hover:text-white rounded-md hover:bg-none focus:outline-hidden cursor-pointer"
          style={{ minHeight: "44px", minWidth: "44px" }}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden w-full bg-black border-b border-neutral-900/50"
          >
            <div className="px-6 py-6 flex flex-col space-y-4">
              {navItems.map((item) => {
                const pageId = item.href;
                const isActive = activePage === pageId;
                return (
                  <a
                    key={item.id}
                    id={`${item.id}-mobile`}
                    href={`#${pageId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(pageId);
                    }}
                    className={`text-base tracking-wider uppercase font-sans font-medium py-3 border-b border-neutral-900/30 flex items-center justify-between ${
                      isActive ? "text-gold-500 font-semibold" : "text-neutral-400"
                    }`}
                    style={{ minHeight: "44px" }}
                  >
                    <span>{item.label}</span>
                    <span className={`w-1.5 h-1.5 rounded-full ${isActive ? 'bg-gold-500' : 'bg-transparent'}`} />
                  </a>
                );
              })}
              <div className="pt-4 pb-2">
                <button
                  id="mobile-cta-btn"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenHireMe();
                  }}
                  className="w-full text-center block py-3.5 bg-gold-500 text-black font-sans tracking-widest text-xs uppercase font-extrabold cursor-pointer"
                  style={{ minHeight: "44px" }}
                >
                  Hire Me
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
