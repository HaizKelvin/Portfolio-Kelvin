/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Layers, Eye, X, Compass, ChevronRight } from "lucide-react";
import { ProjectItem } from "../types";

import beautyImg from "../assets/images/beauty_brand_portfolio_1780313238811.png";
import restaurantImg from "../assets/images/restaurant_portfolio_1780313255112.png";
import ecommerceImg from "../assets/images/ecommerce_portfolio_1780313273475.png";

interface PortfolioProps {
  onPageChange: (page: string) => void;
}

export function Portfolio({ onPageChange }: PortfolioProps) {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const projects: ProjectItem[] = [
    {
      id: "project-beauty-brand",
      title: "Aura Skincare",
      type: "Beauty Brand Website",
      description: "A gorgeous luxury-focused skincare platform featuring seamless fluid visual animations, parallax scrolling, custom product galleries, and clean educational hubs to maximize brand loyalty and trust.",
      tags: ["WordPress/PHP", "Elementor Pro", "Performance Tuning", "SEO & Analytics"],
      imageUrl: beautyImg,
      clientName: "Aura Beauty Paris Ltd.",
      liveUrl: "#contact",
    },
    {
      id: "project-restaurant",
      title: "Prime Cut Grill",
      type: "Restaurant Website",
      description: "An elegant, atmospheric reservation webpage crafted for a high-end gourmet steakhouse. Integrates online menus, reservation schedule systems, and sensory food showcase grids to boost bookings.",
      tags: ["Next.js / React", "Tailwind CSS", "Aesthetic Typography", "Opentable API Integration"],
      imageUrl: restaurantImg,
      clientName: "Prime Cut Hospitality Group",
      liveUrl: "#contact",
    },
    {
      id: "project-ecommerce",
      title: "Sole Haven",
      type: "Ecommerce Store",
      description: "A fast-loading, mobile-optimized online storefront structured for a custom sneaker creator. Features advanced client-side search, immediate filtering controls, micro-interactions, and secure gateway routing.",
      tags: ["Shopify Liquid", "Shopify App Customization", "Headless CMS Mode", "Fulfillment Pipelines"],
      imageUrl: ecommerceImg,
      clientName: "Sole Haven Footwear Co.",
      liveUrl: "#contact",
    },
  ];

  const handleOpenDetailModal = (project: ProjectItem) => {
    setActiveProject(project);
    document.body.style.overflow = "hidden";
  };

  const handleCloseDetailModal = () => {
    setActiveProject(null);
    document.body.style.overflow = "";
  };

  return (
    <section
      id="portfolio"
      className="bg-black py-24 px-6 border-t border-neutral-900/60 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div id="portfolio-header" className="mb-16 md:mb-20 text-center md:text-left max-w-2xl">
          <span className="font-mono text-xs text-gold-500 tracking-widest uppercase mb-2 block">
            // 03 . CURATED CASE STUDIES
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Aesthetic Code.<br />
            <span className="text-neutral-500">Exceptional Results.</span>
          </h2>
          <p className="font-sans text-sm text-neutral-400 leading-relaxed font-light">
            Each project is selected to show specific strengths—from fast loading speeds on headless stacks to customizable content management under WordPress.
          </p>
        </div>

        {/* 3 Projects Showcase Grid */}
        <div
          id="portfolio-showcase-grid"
          className="grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-10"
        >
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              id={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group flex flex-col justify-between bg-neutral-900/10 border border-neutral-900 p-4 transition-all duration-300 hover:border-gold-500/25 relative"
            >
              {/* Card visual wrapper */}
              <div 
                id={`${project.id}-visual-wrapper`}
                className="relative overflow-hidden aspect-[4/3] bg-neutral-900 mb-6 cursor-pointer"
                onClick={() => handleOpenDetailModal(project)}
              >
                {/* Image */}
                <img
                  src={project.imageUrl}
                  alt={`${project.title} Interface Preview`}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  style={{ minHeight: "220px" }}
                />
                
                {/* Gold Highlight Overlay Rim */}
                <div id={`${project.id}-rim`} className="absolute inset-0 border border-transparent group-hover:border-gold-500/30 transition-all duration-300 pointer-events-none" />

                {/* Minimal Overlay Action */}
                <div id={`${project.id}-overlay`} className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                  <span id={`${project.id}-overlay-btn`} className="p-3 bg-gold-500 text-black hover:bg-gold-400 font-bold shadow-lg flex items-center justify-center pointer-events-none">
                    <Eye size={18} />
                  </span>
                </div>
              </div>

              {/* Card Meta Content */}
              <div id={`${project.id}-meta-detail`} className="flex-1 flex flex-col justify-between px-2 pb-2">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-mono text-[10px] text-gold-500 tracking-wider uppercase font-semibold">
                      {project.type}
                    </span>
                    <span className="text-xs font-mono text-neutral-600">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white mb-3 group-hover:text-gold-500 transition-colors duration-300">
                    {project.title}
                  </h3>

                  <p className="font-sans text-xs text-neutral-400 leading-relaxed mb-6 line-clamp-3">
                    {project.description}
                  </p>
                </div>

                {/* Tags and CTA */}
                <div className="mt-auto pt-4 border-t border-neutral-900/60">
                  <div id={`${project.id}-tags-wrap`} className="flex flex-wrap gap-1.5 mb-5 h-12 overflow-hidden items-start">
                    {project.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        id={`${project.id}-tag-${tagIdx}`}
                        className="text-[10px] font-mono select-none px-2 py-1 bg-neutral-900 text-neutral-500 border border-neutral-900 hover:border-gold-500/20 hover:text-neutral-300 transition-colors duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button
                    id={`${project.id}-info-trigger`}
                    onClick={() => handleOpenDetailModal(project)}
                    className="flex items-center space-x-1.5 text-xs text-white hover:text-gold-500 font-mono tracking-widest uppercase transition-colors duration-300 cursor-pointer"
                    style={{ minHeight: "44px" }}
                  >
                    <span>View Case Study</span>
                    <ChevronRight size={14} className="mt-0.5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Case Study Detail Lightbox Overlay */}
      <AnimatePresence>
        {activeProject && (
          <div id="project-lightbox" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              id="lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              onClick={handleCloseDetailModal}
              className="absolute inset-0 bg-black"
            />

            {/* Modal Body */}
            <motion.div
              id="lightbox-body"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-4xl bg-neutral-950 border border-neutral-900 p-6 md:p-8 overflow-y-auto max-h-[90vh]"
            >
              <button
                id="lightbox-close-btn"
                onClick={handleCloseDetailModal}
                className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors cursor-pointer p-2 rounded-full hover:bg-neutral-900"
                style={{ minWidth: "44px", minHeight: "44px" }}
                aria-label="Close Case Study"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mt-4">
                {/* Left - Image */}
                <div id="lightbox-image-wrap" className="border border-neutral-900 bg-neutral-900/30 overflow-hidden relative">
                  <img
                    src={activeProject.imageUrl}
                    alt={`${activeProject.title} Case Study Splash`}
                    className="w-full h-auto object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 border border-gold-500/10 pointer-events-none" />
                </div>

                {/* Right - Narrative details */}
                <div id="lightbox-col-details" className="flex flex-col justify-between">
                  <div>
                    <span className="font-mono text-xs text-gold-500 tracking-wider uppercase mb-1.5 block">
                      Case Study
                    </span>
                    <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white mb-2">
                      {activeProject.title}
                    </h3>
                    <p className="text-xs text-neutral-500 font-sans mb-6">
                      Client: <strong className="text-neutral-300 font-medium">{activeProject.clientName}</strong>
                    </p>

                    <h4 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mb-2 font-bold">
                      PROJECT SYNOPSIS
                    </h4>
                    <p className="font-sans text-neutral-300 text-sm leading-relaxed mb-6">
                      {activeProject.description}
                    </p>

                    <h4 className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest mb-2 font-bold">
                      BUILT WITH
                    </h4>
                    <div id="lightbox-active-tags" className="flex flex-wrap gap-2 mb-6">
                      {activeProject.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono px-3 py-1 bg-neutral-900 border border-neutral-800 text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-neutral-900 flex flex-col sm:flex-row items-center gap-4">
                    <a
                      id="lightbox-cta-hire"
                      href="#contact"
                      onClick={(e) => {
                        e.preventDefault();
                        handleCloseDetailModal();
                        onPageChange("contact");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="w-full sm:w-auto px-6 py-3.5 bg-gold-500 text-black hover:bg-gold-400 text-xs font-mono font-bold tracking-widest transition-all duration-300 text-center"
                      style={{ minHeight: "44px" }}
                    >
                      Project Pricing Quote
                    </a>
                    
                    <button
                      id="lightbox-cta-back"
                      onClick={handleCloseDetailModal}
                      className="w-full sm:w-auto px-6 py-3.5 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700 text-xs font-mono tracking-wider transition-all duration-300 text-center cursor-pointer"
                      style={{ minHeight: "44px" }}
                    >
                      Back to Portfolio
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
