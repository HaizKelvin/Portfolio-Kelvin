/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Services } from "./components/Services";
import { Portfolio } from "./components/Portfolio";
import { Contact } from "./components/Contact";
import { HireMeModal } from "./components/HireMeModal";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activePage, setActivePage] = useState<string>("home");
  const [isHireMeOpen, setIsHireMeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-black text-white font-sans flex flex-col relative selection:bg-gold-500 selection:text-black">
      {/* Sticky Top Header Navigation */}
      <Header 
        activePage={activePage} 
        onPageChange={setActivePage} 
        onOpenHireMe={() => setIsHireMeOpen(true)} 
      />

      {/* Main Sections Shell */}
      <main id="main-content" className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="w-full"
          >
            {activePage === "home" && (
              <Hero 
                onOpenHireMe={() => setIsHireMeOpen(true)} 
                onPageChange={setActivePage} 
              />
            )}
            {activePage === "about" && <About />}
            {activePage === "services" && <Services />}
            {activePage === "portfolio" && (
              <Portfolio 
                onPageChange={setActivePage} 
              />
            )}
            {activePage === "contact" && <Contact />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Branding Area */}
      <footer 
        id="main-footer"
        className="bg-black border-t border-neutral-900 py-12 px-6"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-center md:items-start space-y-2">
            <span className="font-display font-bold text-lg tracking-widest uppercase">
              HAIZ KELVIN<span className="text-gold-500">.</span>
            </span>
            <span className="text-xs font-mono text-neutral-500 tracking-wider">
              Student Freelance Web Developer • Est. 2026
            </span>
          </div>

          <div className="text-center md:text-right">
            <span className="block text-xs font-mono text-neutral-600 tracking-wide">
              © {new Date().getFullYear()} Haiz Kelvin. All rights reserved.
            </span>
            <span className="block text-[10px] font-mono text-neutral-700 uppercase mt-1 tracking-widest">
              Premium Minimal CSS Layout Crafted in React
            </span>
          </div>
        </div>
      </footer>

      {/* Global Booking Dialog Modal */}
      <HireMeModal 
        isOpen={isHireMeOpen} 
        onClose={() => setIsHireMeOpen(false)} 
      />
    </div>
  );
}
