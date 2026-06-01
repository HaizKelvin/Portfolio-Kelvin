/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { motion } from "motion/react";
import { ArrowRight, ChevronDown } from "lucide-react";
import workspaceImg from "../assets/images/hero_workspace_1780314063498.png";

interface HeroProps {
  onOpenHireMe: () => void;
  onPageChange: (page: string) => void;
}

export function Hero({ onOpenHireMe, onPageChange }: HeroProps) {
  const handleViewProjects = (e: React.MouseEvent) => {
    e.preventDefault();
    onPageChange("portfolio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] flex flex-col justify-center items-center px-6 overflow-hidden bg-black py-20"
    >
      {/* Background Image Layer with gradients */}
      <div id="hero-bg-image-wrapper" className="absolute inset-0 z-0 select-none pointer-events-none opacity-25">
        <img
          src={workspaceImg}
          alt=""
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        {/* Darkening and color-grading gradients to secure perfect contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
      </div>

      {/* Background Decorative Gold Ambient Radial Gradients */}
      <div 
        id="hero-ambient-glow"
        className="absolute inset-0 pointer-events-none flex items-center justify-center z-1"
      >
        <div className="w-[500px] h-[500px] bg-gold-900/10 rounded-full blur-[120px] absolute -top-40 opacity-40" />
        <div className="w-[600px] h-[600px] bg-gold-900/5 rounded-full blur-[140px] absolute -bottom-40 opacity-30" />
      </div>

      {/* Hero Content Container */}
      <div 
        id="hero-inner-container"
        className="relative z-10 max-w-4xl mx-auto text-center"
      >
        {/* Status indicator */}
        <motion.div
          id="hero-status-wrapper"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center space-x-2 bg-neutral-950/60 border border-neutral-900/80 px-4 py-2 mb-8 backdrop-blur-xs"
        >
          <span className="w-2 h-2 rounded-full bg-gold-500 animate-pulse" />
          <span className="text-xs font-mono text-neutral-400 tracking-widest uppercase">
            STUDENT FREELANCER • AVAILABLE FOR GIGS
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          id="hero-headline"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="font-sans text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-tight text-white mb-6"
        >
          I build <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-500">modern websites</span> that help businesses grow
        </motion.h1>

        {/* Supporting Hook */}
        <motion.p
          id="hero-subtext"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="font-sans text-base sm:text-lg md:text-xl text-neutral-300 max-w-2xl mx-auto mb-12 tracking-wide font-light leading-relaxed drop-shadow-sm"
        >
          High-performance, beautifully designed, and conversion-optimized websites. 
          Specializing in premium WordPress experiences, high-converting landing pages, and custom Shopify stores.
        </motion.p>

        {/* Buttons */}
        <motion.div
          id="hero-cta-group"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.45 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4"
        >
          {/* Hire Me Button */}
          <button
            id="hero-hire-me-btn"
            onClick={onOpenHireMe}
            className="w-full sm:w-auto px-8 py-4.5 bg-gold-500 text-black hover:bg-gold-400 font-sans tracking-widest text-xs uppercase font-extrabold flex items-center justify-center space-x-2 transition-all duration-300 relative shadow-lg shadow-gold-500/10 cursor-pointer z-10"
            style={{ minHeight: "48px" }}
          >
            <span>Hire Me</span>
            <ArrowRight size={14} className="ml-1" />
          </button>

          {/* View Projects Button */}
          <a
            id="hero-view-projects-btn"
            href="#portfolio"
            onClick={handleViewProjects}
            className="w-full sm:w-auto px-8 py-4.5 bg-black/60 backdrop-blur-xs text-white hover:text-gold-500 border border-neutral-800 hover:border-gold-500 font-sans tracking-widest text-xs uppercase font-bold flex items-center justify-center space-x-2 transition-all duration-300 cursor-pointer z-10"
            style={{ minHeight: "48px" }}
          >
            <span>View Projects</span>
          </a>
        </motion.div>
      </div>

      {/* Floating Gold Geometry Points */}
      <div id="deco-dot-1" className="absolute left-10 md:left-24 top-1/4 w-1.5 h-1.5 bg-gold-500/20 rounded-full animate-bounce" style={{ animationDuration: "3s" }} />
      <div id="deco-dot-2" className="absolute right-10 md:right-32 bottom-1/4 w-1 h-1 bg-gold-500/30 rounded-full animate-ping" style={{ animationDuration: "5s" }} />

      {/* Animated Arrow Down Scroll Indicator */}
      <motion.div
        id="hero-scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.4 }}
        transition={{ delay: 1, duration: 0.8 }}
        onClick={() => {
          onPageChange("about");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="absolute bottom-6 flex flex-col items-center cursor-pointer select-none group"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-neutral-500 mb-1 group-hover:text-gold-500 transition-colors">
          About Me
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown size={14} className="text-gold-500" />
        </motion.div>
      </motion.div>
    </section>
  );
}
