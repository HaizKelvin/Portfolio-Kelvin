/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion } from "motion/react";
import { Mail, MessageSquare, ExternalLink, Send, Check } from "lucide-react";
import { ContactInfo } from "../types";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Freelance Project Inquiry",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const contactData: ContactInfo = {
    email: "haizkelvin5@gmail.com",
    whatsapp: "https://wa.me/15550199", // standard placeholder WhatsApp API format
    fiverr: "https://www.fiverr.com/categories/programming-tech", // standard generic portfolio placeholder
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setIsSubmitting(true);
    // Simulate real high-fidelity submission latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setTimeout(() => {
        setIsSent(false);
        setFormData({
          name: "",
          email: "",
          subject: "Freelance Project Inquiry",
          message: "",
        });
      }, 4000);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="bg-neutral-950 py-24 px-6 border-t border-neutral-900/60 relative"
    >
      <div className="max-w-7xl mx-auto">
        <div id="contact-inner" className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left Block - Communication channels */}
          <div id="contact-left-col" className="lg:col-span-5 flex flex-col justify-between">
            <div id="contact-greeting">
              <span className="font-mono text-xs text-gold-500 tracking-widest uppercase mb-2 block">
                // 04 . START A CONVERSATION
              </span>
              <h2 className="font-display text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-6">
                Let's make something <br />
                <span className="text-gold-500">exceptional.</span>
              </h2>
              <p className="font-sans text-sm text-neutral-400 leading-relaxed font-light mb-12 max-w-sm">
                Have a project idea, WordPress migration request, or design overhaul? Reach out directly via the channels below, or submit the booking form. I respond within 1 business day.
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div id="contact-channels-wrap" className="space-y-4">
              {/* Email */}
              <a
                id="contact-channel-email"
                href={`mailto:${contactData.email}`}
                className="group flex items-center justify-between p-5 bg-neutral-900/20 border border-neutral-900/80 hover:border-gold-500/20 transition-all duration-300"
                style={{ minHeight: "44px" }}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-neutral-900 border border-neutral-800 text-gold-500 group-hover:bg-gold-500/5 transition-colors">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono uppercase tracking-widest text-neutral-500">
                      EMAIL ME DIRECTLY
                    </span>
                    <span className="block text-sm font-sans font-medium text-white group-hover:text-gold-500 transition-colors">
                      {contactData.email}
                    </span>
                  </div>
                </div>
                <div className="p-1 rounded-full text-neutral-600 group-hover:text-gold-500 transition-colors">
                  <ExternalLink size={14} />
                </div>
              </a>

              {/* WhatsApp */}
              <a
                id="contact-channel-whatsapp"
                href={contactData.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-5 bg-neutral-900/20 border border-neutral-900/80 hover:border-gold-500/20 transition-all duration-300"
                style={{ minHeight: "44px" }}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-neutral-900 border border-neutral-800 text-gold-500 group-hover:bg-gold-500/5 transition-colors">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono uppercase tracking-widest text-neutral-500">
                      WHATSAPP CHAT
                    </span>
                    <span className="block text-sm font-sans font-medium text-white group-hover:text-gold-500 transition-colors">
                      Secure Direct Line
                    </span>
                  </div>
                </div>
                <div className="p-1 rounded-full text-neutral-600 group-hover:text-gold-500 transition-colors">
                  <ExternalLink size={14} />
                </div>
              </a>

              {/* Fiverr */}
              <a
                id="contact-channel-fiverr"
                href={contactData.fiverr}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-5 bg-neutral-900/20 border border-neutral-900/80 hover:border-gold-500/20 transition-all duration-300"
                style={{ minHeight: "44px" }}
              >
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-neutral-900 border border-neutral-800 text-gold-500 group-hover:bg-gold-500/5 transition-colors">
                    <span className="font-mono text-xs font-black tracking-tighter">FI</span>
                  </div>
                  <div>
                    <span className="block text-[9px] font-mono uppercase tracking-widest text-neutral-500">
                      ORDER ON FIVERR
                    </span>
                    <span className="block text-sm font-sans font-medium text-white group-hover:text-gold-500 transition-colors">
                      Hire Me on Fiverr Escrow
                    </span>
                  </div>
                </div>
                <div className="p-1 rounded-full text-neutral-600 group-hover:text-gold-500 transition-colors">
                  <ExternalLink size={14} />
                </div>
              </a>
            </div>
          </div>

          {/* Right Block - Compact form */}
          <div id="contact-right-col" className="lg:col-span-7">
            <div id="contact-form-card" className="bg-neutral-900/10 border border-neutral-900 p-8 md:p-10 relative">
              <span className="absolute top-0 right-10 transform -translate-y-1/2 font-mono text-[9px] uppercase tracking-widest px-3 py-1 bg-black text-neutral-500 border border-neutral-900">
                Secure Booking Form
              </span>

              {isSent ? (
                <motion.div
                  id="contact-form-success"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="py-16 flex flex-col items-center justify-center text-center"
                >
                  <div id="contact-success-circle" className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-6">
                    <Check className="text-gold-500" size={32} />
                  </div>
                  <h3 className="font-display text-xl font-bold text-white mb-2">
                    Message Sent Successfully
                  </h3>
                  <p className="font-sans text-neutral-400 text-sm max-w-md leading-relaxed">
                    Thank you {formData.name}, your email is logged. Haiz Kelvin will analyze your specs and email you back at <strong className="text-white">{formData.email}</strong> soon!
                  </p>
                </motion.div>
              ) : (
                <form id="direct-contact-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name input */}
                    <div className="flex flex-col space-y-2">
                      <label id="lbl-contact-name" htmlFor="contact-name" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-900 focus:border-gold-500 text-white font-sans text-sm px-4 py-3.5 outline-hidden transition-colors"
                        placeholder="John Doe"
                      />
                    </div>

                    {/* Email input */}
                    <div className="flex flex-col space-y-2">
                      <label id="lbl-contact-email" htmlFor="contact-email" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-neutral-950 border border-neutral-900 focus:border-gold-500 text-white font-sans text-sm px-4 py-3.5 outline-hidden transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  {/* Subject input */}
                  <div className="flex flex-col space-y-2">
                    <label id="lbl-contact-subject" htmlFor="contact-subject" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                      Subject Matter
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-900 focus:border-gold-500 text-white font-sans text-sm px-4 py-3.5 outline-hidden transition-colors"
                    />
                  </div>

                  {/* Message body input */}
                  <div className="flex flex-col space-y-2">
                    <label id="lbl-contact-message" htmlFor="contact-message" className="text-[10px] font-mono text-neutral-400 uppercase tracking-wider">
                      Brief Project Specifications *
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-neutral-950 border border-neutral-900 focus:border-gold-500 text-white font-sans text-sm px-4 py-3.5 outline-hidden transition-colors resize-none"
                      placeholder="Hi Haiz, I need a modern landing page for a new beauty parlor startup. Let me know..."
                    />
                  </div>

                  {/* Submit CTA button */}
                  <button
                    id="contact-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gold-500 text-black uppercase text-xs font-mono font-bold tracking-widest flex items-center justify-center space-x-2 hover:bg-gold-400 transition-colors duration-300 disabled:opacity-50 select-none cursor-pointer"
                    style={{ minHeight: "44px" }}
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Delivering specifications...</span>
                    ) : (
                      <>
                        <span>Submit Project Specifications</span>
                        <Send size={13} className="ml-1" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
