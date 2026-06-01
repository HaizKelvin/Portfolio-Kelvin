/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { GraduationCap, Award, Calendar, Layers } from "lucide-react";

export function About() {
  const infoCards = [
    {
      id: "about-card-education",
      icon: <GraduationCap className="text-gold-500" size={20} />,
      label: "Education",
      value: "CS Student & Freelancer",
    },
    {
      id: "about-card-experience",
      icon: <Award className="text-gold-500" size={20} />,
      label: "Specialization",
      value: "WordPress & Landing Pages",
    },
    {
      id: "about-card-efficiency",
      icon: <Layers className="text-gold-500" size={20} />,
      label: "Tech Stack",
      value: "Next.js, Tailwind, PHP/WP",
    },
  ];

  return (
    <section
      id="about"
      className="bg-black py-24 px-6 border-t border-neutral-900/40 relative"
    >
      <div className="max-w-7xl mx-auto">
        <div id="about-inner" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          
          {/* Typographic Bento-Badge Column (Left) */}
          <div id="about-visual-col" className="lg:col-span-5 flex flex-col space-y-6">
            <span className="font-mono text-xs text-gold-500 tracking-widest uppercase">
              // 01 . THE DEVELOPER
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight text-white">
              Student Mindset.<br />
              <span className="text-neutral-500">Professional Scale.</span>
            </h2>
            <p className="font-sans text-sm text-neutral-400 max-w-md leading-relaxed">
              Balancing computer science academic rigor with real-world freelancing. I prioritize lightweight speed, structured accessibility, and clean aesthetic layouts.
            </p>

            {/* Quick cards info list */}
            <div id="about-info-cards-list" className="space-y-3 pt-4">
              {infoCards.map((item, index) => (
                <motion.div
                  key={item.id}
                  id={item.id}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-center space-x-4 bg-neutral-900/20 border border-neutral-900 px-5 py-4 hover:border-gold-500/20 transition-all duration-300"
                >
                  <div className="p-2 bg-neutral-900/60 border border-neutral-800">
                    {item.icon}
                  </div>
                  <div>
                    <span className="block text-[10px] font-mono uppercase tracking-widest text-neutral-500">
                      {item.label}
                    </span>
                    <span className="block text-sm font-sans font-medium text-white">
                      {item.value}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Description Narrative & Stats Column (Right) */}
          <div id="about-narrative-col" className="lg:col-span-7 flex flex-col justify-between h-full pt-2 lg:pt-8">
            <div id="about-paragraphs" className="space-y-6 text-neutral-300 font-sans text-base leading-relaxed font-light">
              <p>
                Hi! I'm <strong className="font-medium text-white">Haiz Kelvin</strong>, a freelance frontend web developer and student. I build bespoke websites for small businesses, agencies, and online brands. 
                I specialize in custom-tailored <span className="text-gold-500 font-medium">WordPress development</span> and pixel-perfect high-converting <span className="text-gold-500 font-medium">landing pages</span>.
              </p>
              <p>
                As a freelancer, I see websites not just as coding tasks, but as visual sales channels. By understanding your business priorities, I write clean structures, optimize loading performance, and secure your site, giving clients absolute peace of mind.
              </p>
              <p>
                Whether you need a quick Shopify store launch, an aesthetic overhaul for your local service business, or a WordPress site migration, I deliver polished results with full direct support and honest pricing models.
              </p>
            </div>

            {/* Core Skills & Capabilities */}
            <div id="about-skills-section" className="mt-8 pt-8 border-t border-neutral-900/60">
              <span className="block font-mono text-[10px] uppercase tracking-widest text-gold-500 mb-4">
                // CORE EXPERTISE & TECHNICAL SKILLS
              </span>
              <div className="flex flex-wrap gap-2.5">
                {[
                  "WordPress Dev", 
                  "Landing Pages", 
                  "AI Automation", 
                  "Graphic Design", 
                  "Next.js / React", 
                  "Tailwind CSS", 
                  "Shopify Stores", 
                  "Conversion Optimization"
                ].map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-3.5 py-1.5 bg-neutral-900/30 border border-neutral-900 hover:border-gold-500/20 text-neutral-300 hover:text-white text-xs font-sans tracking-wide transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Big typographic stats counter metrics */}
            <div id="about-stats-container" className="grid grid-cols-2 md:grid-cols-3 gap-6 pt-12 border-t border-neutral-900/80 mt-12 bg-black">
              <div id="about-stat-completed">
                <span className="block font-sans text-4xl md:text-5xl font-extrabold text-gold-500 tracking-tight">
                  25+
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-500 mt-2">
                  Completed Projects
                </span>
              </div>
              <div id="about-stat-satisfaction">
                <span className="block font-sans text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                  100%
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-500 mt-2">
                  Freelance Rating
                </span>
              </div>
              <div id="about-stat-wordpress" className="col-span-2 md:col-span-1">
                <span className="block font-sans text-4xl md:text-5xl font-extrabold text-gold-500 tracking-tight">
                  4+
                </span>
                <span className="block font-mono text-[10px] uppercase tracking-widest text-neutral-500 mt-2">
                  Years of Development
                </span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
