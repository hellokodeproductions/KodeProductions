"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, MessageCircle, ArrowRight, Loader2 } from "lucide-react";

interface ContactFormProps {
  initialService?: string;
  initialPackage?: string;
}

export default function ContactForm({
  initialService = "Resort & Hospitality Production",
  initialPackage = "",
}: ContactFormProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    brandName: "",
    email: "",
    phone: "",
    industry: "Resorts & Hospitality",
    serviceRequired: initialService,
    packageSelection: initialPackage,
    budget: "₹25,000 – ₹50,000",
    description: "",
  });

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const industries = [
    "Resorts & Hospitality",
    "Cafes & Restaurants",
    "Real Estate & Property",
    "Lifestyle & Brands",
    "Commercial & Industrial",
    "Other",
  ];

  const services = [
    "Resort & Hospitality Production",
    "Cafe Production",
    "Property Production",
    "Photography & Videography",
    "Performance Marketing & Ads",
    "Social Media Marketing",
    "Website Development",
    "Branding & Creative Strategy",
    "Other",
  ];

  const budgetRanges = [
    "Under ₹25,000",
    "₹25,000 – ₹50,000",
    "₹50,000 – ₹1,00,000",
    "₹1,00,000 – ₹2,50,000",
    "₹2,50,000+",
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setStatus("error");
      setErrorMessage("Please fill in your name, email, and phone number.");
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    try {
      // Functional mock submit with client confirmation
      await new Promise((resolve) => setTimeout(resolve, 800));
      setStatus("success");
    } catch {
      setStatus("error");
      setErrorMessage("Something went wrong while submitting. Please reach us directly via WhatsApp.");
    }
  };

  const generateWhatsAppUrl = () => {
    const text = encodeURIComponent(
      `Hello KODE Productions! I would like to discuss a project.\n\n` +
        `*Name:* ${formData.fullName || "Not specified"}\n` +
        `*Brand:* ${formData.brandName || "Not specified"}\n` +
        `*Service:* ${formData.serviceRequired}\n` +
        (formData.packageSelection ? `*Package:* ${formData.packageSelection}\n` : "") +
        `*Industry:* ${formData.industry}\n` +
        `*Budget:* ${formData.budget}\n` +
        `*Brief:* ${formData.description || "Looking for details on your services."}`
    );
    return `https://wa.me/919746304568?text=${text}`;
  };

  if (status === "success") {
    return (
      <div className="rounded-3xl bg-[#0f0f1c]/90 border border-[#703fed]/40 p-8 sm:p-12 text-center space-y-6 shadow-[0_20px_50px_rgba(112,63,237,0.15)] animate-in fade-in duration-300">
        <div className="w-16 h-16 rounded-full bg-[#703fed]/20 border border-[#703fed]/50 flex items-center justify-center mx-auto text-[#703fed]">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-white font-heading">
            Enquiry Received Successfully
          </h3>
          <p className="text-sm text-zinc-300 max-w-md mx-auto leading-relaxed">
            Thank you, <span className="text-[#bfaeff] font-semibold">{formData.fullName}</span>. Our creative director and production team will review your project brief and connect with you within 24 hours.
          </p>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={generateWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#25D366] text-black font-semibold text-sm hover:bg-[#20ba59] transition-colors shadow-[0_0_20px_rgba(37,211,102,0.3)]"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            Continue on WhatsApp Immediately
          </a>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white text-sm font-medium border border-white/[0.08] transition-colors"
          >
            Submit Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl bg-[#0f0f1c]/80 backdrop-blur-xl border border-white/[0.08] p-6 sm:p-10 space-y-6 shadow-[0_20px_50px_rgba(0,0,0,0.4)]"
    >
      {initialPackage && (
        <div className="p-3.5 rounded-xl bg-[#703fed]/15 border border-[#703fed]/40 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#703fed] animate-ping" />
            <span className="text-xs text-zinc-300 font-mono">Selected Package:</span>
            <span className="text-xs font-bold text-white uppercase">{initialPackage}</span>
          </div>
          <span className="text-[11px] text-[#bfaeff]">Pre-filled</span>
        </div>
      )}

      {status === "error" && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 flex items-start space-x-3 text-red-300 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            Full Name <span className="text-[#703fed]">*</span>
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Rahul Menon"
            value={formData.fullName}
            onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#703fed] focus:ring-1 focus:ring-[#703fed] transition-all"
          />
        </div>

        {/* Brand Name */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            Company / Brand Name
          </label>
          <input
            type="text"
            placeholder="e.g. Amber Resort & Spa"
            value={formData.brandName}
            onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#703fed] focus:ring-1 focus:ring-[#703fed] transition-all"
          />
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            Email Address <span className="text-[#703fed]">*</span>
          </label>
          <input
            type="email"
            required
            placeholder="e.g. contact@amberresort.com"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#703fed] focus:ring-1 focus:ring-[#703fed] transition-all"
          />
        </div>

        {/* Phone */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            Phone / WhatsApp Number <span className="text-[#703fed]">*</span>
          </label>
          <input
            type="tel"
            required
            placeholder="e.g. +91 98765 43210"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#703fed] focus:ring-1 focus:ring-[#703fed] transition-all"
          />
        </div>

        {/* Industry */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            Industry
          </label>
          <select
            value={formData.industry}
            onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#121224] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#703fed] focus:ring-1 focus:ring-[#703fed] transition-all"
          >
            {industries.map((ind) => (
              <option key={ind} value={ind} className="bg-[#121224] text-white">
                {ind}
              </option>
            ))}
          </select>
        </div>

        {/* Service Required */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
            Primary Service Required
          </label>
          <select
            value={formData.serviceRequired}
            onChange={(e) => setFormData({ ...formData, serviceRequired: e.target.value })}
            className="w-full px-4 py-3 rounded-xl bg-[#121224] border border-white/[0.08] text-white text-sm focus:outline-none focus:border-[#703fed] focus:ring-1 focus:ring-[#703fed] transition-all"
          >
            {services.map((srv) => (
              <option key={srv} value={srv} className="bg-[#121224] text-white">
                {srv}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Estimated Budget */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
          Estimated Project Budget
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {budgetRanges.map((b) => (
            <button
              key={b}
              type="button"
              onClick={() => setFormData({ ...formData, budget: b })}
              className={`py-2 px-3 text-xs font-medium rounded-xl border transition-all ${
                formData.budget === b
                  ? "bg-[#703fed] border-[#703fed] text-white shadow-[0_0_15px_rgba(112,63,237,0.4)]"
                  : "bg-white/[0.03] border-white/[0.08] text-zinc-400 hover:text-white hover:bg-white/[0.06]"
              }`}
            >
              {b}
            </button>
          ))}
        </div>
      </div>

      {/* Project Description */}
      <div className="space-y-1.5">
        <label className="text-xs font-semibold text-zinc-300 uppercase tracking-wider font-mono">
          Project Overview & Objectives
        </label>
        <textarea
          rows={4}
          placeholder="Tell us about your property or business, upcoming launch dates, specific challenges, or goals..."
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-white text-sm placeholder:text-zinc-500 focus:outline-none focus:border-[#703fed] focus:ring-1 focus:ring-[#703fed] transition-all resize-none"
        />
      </div>

      {/* Buttons */}
      <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full sm:flex-1 py-4 px-6 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-semibold text-sm transition-all shadow-[0_0_25px_rgba(112,63,237,0.4)] hover:shadow-[0_0_35px_rgba(112,63,237,0.7)] flex items-center justify-center disabled:opacity-50"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              Transmitting Brief...
            </>
          ) : (
            <>
              <Send className="w-4 h-4 mr-2" />
              Submit Project Brief
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </>
          )}
        </button>

        <a
          href={generateWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto py-4 px-6 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 text-[#25D366] font-semibold text-sm border border-[#25D366]/40 transition-all flex items-center justify-center"
        >
          <MessageCircle className="w-4 h-4 mr-2" />
          Send via WhatsApp
        </a>
      </div>

      <p className="text-[11px] text-center text-zinc-500">
        Strict privacy guaranteed. We never share your contact information with third parties.
      </p>
    </form>
  );
}

