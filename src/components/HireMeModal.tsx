/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { X, Send, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { BrandLogo } from "./BrandLogo";

interface HireMeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function HireMeModal({ isOpen, onClose }: HireMeModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    projectType: "WordPress Websites",
    budget: "Under $150",
    details: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  // Close modal on Escape press
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      window.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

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
          projectType: "WordPress Websites",
          budget: "Under $150",
          details: "",
        });
        onClose();
      }, 3000);
    }, 1500);
  };

  const projectTypes = [
    "WordPress Websites",
    "Shopify Stores",
    "Landing Pages",
    "Website Redesign",
    "Custom App Development"
  ];

  const budgets = [
    "Under $150",
    "$150 - $350",
    "$350 - $700",
    "$700+"
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div id="hire-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            id="hire-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black"
          />

          {/* Modal Container */}
          <motion.div
            id="hire-modal-body"
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg bg-neutral-950 border border-neutral-900 p-6 md:p-8 flex flex-col z-10"
          >
            {/* Close Button */}
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="absolute top-4 right-4 text-neutral-500 hover:text-white transition-colors duration-200 cursor-pointer p-2 rounded-full hover:bg-neutral-900"
              style={{ minWidth: "44px", minHeight: "44px" }}
              aria-label="Close dialog"
            >
              <X size={20} />
            </button>

            {/* Header */}
            <div className="mb-6 flex items-center space-x-4">
              <BrandLogo className="w-12 h-12" />
              <div>
                <span className="font-mono text-xs text-gold-500 tracking-widest uppercase mb-0.5 block">
                  Let's Collaborate
                </span>
                <h2 className="font-display text-2xl md:text-3xl font-bold tracking-tight text-white">
                  Start a Project
                </h2>
              </div>
            </div>

            {isSent ? (
              <motion.div
                id="hire-modal-success"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center"
              >
                <div id="success-icon-wrap" className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center mb-4">
                  <Check className="text-gold-500" size={32} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white mb-2">
                  Inquiry Dispatched!
                </h3>
                <p className="font-sans text-neutral-400 text-sm max-w-sm">
                  Your details have been successfully dispatched to <strong className="text-gold-500 font-medium">haizkelvin5@gmail.com</strong>. Thank you for reaching out, {formData.name}! I will review your project requirements and email you back within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form id="hire-modal-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Name field */}
                  <div className="flex flex-col space-y-1.5">
                    <label id="lbl-hire-name" htmlFor="hire-name" className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                      Your Name *
                    </label>
                    <input
                      id="hire-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-neutral-900/50 border border-neutral-900 focus:border-gold-500 text-white font-sans text-sm px-4 py-3 outline-hidden transition-colors duration-200"
                      placeholder="Kelvin Cooper"
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col space-y-1.5">
                    <label id="lbl-hire-email" htmlFor="hire-email" className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                      Email Address *
                    </label>
                    <input
                      id="hire-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-neutral-900/50 border border-neutral-900 focus:border-gold-500 text-white font-sans text-sm px-4 py-3 outline-hidden transition-colors duration-200"
                      placeholder="kelvin@company.com"
                    />
                  </div>
                </div>

                {/* Service of interest */}
                <div className="flex flex-col space-y-1.5">
                  <label id="lbl-hire-project-type" htmlFor="hire-project-type" className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                    Service Required
                  </label>
                  <select
                    id="hire-project-type"
                    value={formData.projectType}
                    onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                    className="w-full bg-neutral-900/50 border border-neutral-900 focus:border-gold-500 text-white font-sans text-sm px-4 py-3 outline-hidden transition-colors duration-200 cursor-pointer"
                  >
                    {projectTypes.map((type) => (
                      <option key={type} value={type} className="bg-neutral-950 text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Budget */}
                <div className="flex flex-col space-y-1.5">
                  <label id="lbl-hire-budget" htmlFor="hire-budget" className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                    Estimated Budget Range
                  </label>
                  <fieldset id="hire-budget" className="grid grid-cols-2 gap-2">
                    {budgets.map((val) => (
                      <button
                        key={val}
                        id={`budget-btn-${val.replace(/\s/g, "")}`}
                        type="button"
                        onClick={() => setFormData({ ...formData, budget: val })}
                        className={`py-2 px-3 text-xs font-sans tracking-wide border text-center transition-all duration-200 ${
                          formData.budget === val
                            ? "border-gold-500 bg-gold-500/5 text-white font-semibold"
                            : "border-neutral-900 bg-neutral-900/10 text-neutral-400 hover:border-neutral-700 hover:text-white"
                        }`}
                        style={{ minHeight: "44px" }}
                      >
                        {val}
                      </button>
                    ))}
                  </fieldset>
                </div>

                {/* Scope Details */}
                <div className="flex flex-col space-y-1.5">
                  <label id="lbl-hire-details" htmlFor="hire-details" className="text-xs font-mono text-neutral-400 uppercase tracking-wider">
                    Project Details
                  </label>
                  <textarea
                    id="hire-details"
                    value={formData.details}
                    onChange={(e) => setFormData({ ...formData, details: e.target.value })}
                    rows={3}
                    className="w-full bg-neutral-900/50 border border-neutral-900 focus:border-gold-500 text-white font-sans text-sm px-4 py-3 outline-hidden transition-colors duration-200 resize-none"
                    placeholder="Describe your goals, pages, and timelines..."
                  />
                </div>

                {/* Action CTA */}
                <button
                  id="submit-proposal-btn"
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-gold-500 text-black uppercase text-xs font-mono font-bold tracking-widest flex items-center justify-center space-x-2 hover:bg-gold-600 transition-colors duration-300 disabled:opacity-50 select-none cursor-pointer"
                  style={{ minHeight: "44px" }}
                >
                  {isSubmitting ? (
                    <span className="animate-pulse">Booking Project...</span>
                  ) : (
                    <>
                      <span>Submit Project Details</span>
                      <Send size={14} className="ml-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
