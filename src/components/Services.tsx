/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Globe, ShoppingBag, Zap, RotateCcw, Check } from "lucide-react";
import { ServiceItem } from "../types";

export function Services() {
  const services: ServiceItem[] = [
    {
      id: "service-card-wordpress",
      title: "WordPress Websites",
      description: "Custom Gutenberg or Elementor setups built for effortless backend content management, high speed, and secure execution.",
      iconName: "Globe",
      features: ["Custom Theme Config", "Security Hardening", "SEO & Core Web Vitals Optimized", "Dynamic Blog Layouts"],
    },
    {
      id: "service-card-shopify",
      title: "Shopify Stores",
      description: "Aesthetic digital shopping storefronts configured with clean checkout setups, sales systems, and smart mobile performance.",
      iconName: "ShoppingBag",
      features: ["Sections-Ready Setup", "App Integrations", "Domain & Pixel Verification", "Speed Boost Tuning"],
    },
    {
      id: "service-card-landing",
      title: "Landing Pages",
      description: "Performance-oriented one-pagers tailored precisely to capture leads, launch product promotions, or secure service sign-ups.",
      iconName: "Zap",
      features: ["Aesthetic Typography Layout", "Compact Loading Weights", "CTA Form Integration", "A/B Layout Readiness"],
    },
    {
      id: "service-card-redesign",
      title: "Website Redesign",
      description: "Transform outdated, slow layouts into modern, fluid structures designed to captivate visitors and optimize conversions.",
      iconName: "RotateCcw",
      features: ["Visual Strategy Consultation", "Mobile UX Architecture", "Performance/Asset Cleaning", "SEO Redirection Safety"],
    },
  ];

  // Helper to map icon names to actual Lucide component nodes
  const getIcon = (name: string) => {
    switch (name) {
      case "Globe":
        return <Globe className="text-gold-500" size={24} />;
      case "ShoppingBag":
        return <ShoppingBag className="text-gold-500" size={24} />;
      case "Zap":
        return <Zap className="text-gold-500" size={24} />;
      case "RotateCcw":
        return <RotateCcw className="text-gold-500" size={24} />;
      default:
        return <Globe className="text-gold-500" size={24} />;
    }
  };

  return (
    <section
      id="services"
      className="bg-neutral-950 py-24 px-6 border-t border-neutral-900/60 relative"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div id="services-header" className="mb-16 md:mb-20 text-center md:text-left max-w-2xl">
          <span className="font-mono text-xs text-gold-500 tracking-widest uppercase mb-2 block">
            // 02 . SERVICE DELIVERABLES
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white mb-4">
            Focused Offerings.<br />
            <span className="text-neutral-500">Uncompromised Quality.</span>
          </h2>
          <p className="font-sans text-sm text-neutral-400 leading-relaxed font-light">
            I don't deliver generic, heavy templates. Every website I configure is tuned specifically to load fast, drive sales, and render perfectly across every screen size.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div
          id="services-cards-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-neutral-900/10 border border-neutral-900/80 hover:border-gold-500/35 p-8 md:p-10 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Header Icon & Title */}
                <div className="flex items-start justify-between mb-8">
                  <div className="p-3.5 bg-neutral-900 border border-neutral-800 group-hover:border-gold-500/20 transition-colors duration-300">
                    {getIcon(service.iconName)}
                  </div>
                  <span className="font-mono text-xs text-neutral-600 group-hover:text-gold-500/60 font-semibold tracking-widest uppercase">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-gold-500 transition-colors duration-300">
                  {service.title}
                </h3>

                <p className="font-sans text-sm text-neutral-400 leading-relaxed mb-8">
                  {service.description}
                </p>
              </div>

              {/* Bullet Deliverables List */}
              <div className="border-t border-neutral-900/60 pt-6 mt-auto">
                <ul className="space-y-2.5">
                  {service.features.map((feature, idx) => (
                    <li
                      key={idx}
                      id={`${service.id}-feat-${idx}`}
                      className="flex items-center space-x-2 text-xs font-sans text-neutral-400 group-hover:text-neutral-300 transition-colors"
                    >
                      <Check size={12} className="text-gold-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
