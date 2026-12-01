"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  AlertCircle,
} from "lucide-react";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from "@/components/SocialIcons";

type FieldErrorKey = "fullName" | "email" | "phone";
type FieldErrors = Partial<Record<FieldErrorKey, string>>;

const INDUSTRIES = [
  "Resorts & Hospitality",
  "Cafes & Restaurants",
  "Real Estate & Property",
  "Lifestyle & Brands",
  "Commercial & Industrial",
  "Other",
];

const SERVICES = [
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

const BUDGET_RANGES = [
  "Under ₹25,000",
  "₹25,000 – ₹50,000",
  "₹50,000 – ₹1,00,000",
  "₹1,00,000 – ₹2,50,000",
  "₹2,50,000+",
];

const SOCIAL_CHANNELS = [
  {
    label: "Instagram",
    href: "https://instagram.com/kodeproductions",
    icon: "instagram",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/919746304568",
    icon: "whatsapp",
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com",
    icon: "linkedin",
  },
  {
    label: "YouTube",
    href: "https://youtube.com",
    icon: "youtube",
  },
  {
    label: "Facebook",
    href: "https://facebook.com",
    icon: "facebook",
  },
] as const;

const NEXT_STEPS = [
  "Typical response window under 3 hours",
  "Connect directly with KODE leadership",
  "Tailored visual & booking roadmap",
];

function norm(s: string) {
  return String(s || "")
    .toLowerCase()
    .replace(/[\s–—-]+/g, "");
}

function isEmailValid(s: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(s || "").trim());
}

function getStudioOpenState(): { open: boolean; label: string } {
  try {
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(new Date());
    const get = (t: string) =>
      parts.find((p) => p.type === t)?.value || "";
    const weekday =
      ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].indexOf(
        get("weekday")
      ) + 1;
    const mins = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
    // Mon-Sat (1-6) 09:00 - 19:00 IST
    const open = weekday >= 1 && weekday <= 6 && mins >= 540 && mins < 1140;
    return {
      open,
      label: open ? "Open · till 19:00 IST" : "Closed · opens 09:00 IST",
    };
  } catch {
    return { open: true, label: "Mon–Sat · 09:00–19:00 IST" };
  }
}

function SocialGlyph({ kind }: { kind: string }) {
  if (kind === "instagram") return <InstagramIcon className="w-3.5 h-3.5" />;
  if (kind === "whatsapp") return <MessageCircle className="w-3.5 h-3.5" />;
  if (kind === "linkedin") return <LinkedinIcon className="w-3.5 h-3.5" />;
  if (kind === "youtube") return <YoutubeIcon className="w-3.5 h-3.5" />;
  return <FacebookIcon className="w-3.5 h-3.5" />;
}

export interface RwContactProps {
  initialService?: string;
  initialPackage?: string;
}

export default function RwContact({
  initialService = "Resort & Hospitality Production",
  initialPackage = "",
}: RwContactProps) {
  const searchParams = useSearchParams();
  const queryPackage = searchParams?.get("package") || initialPackage || "";
  const queryService =
    searchParams?.get("service") ||
    initialService ||
    "Resort & Hospitality Production";

  const rootRef = useRef<HTMLElement>(null);
  const colRef = useRef<HTMLDivElement>(null);
  const formElRef = useRef<HTMLFormElement>(null);
  const okHeadingRef = useRef<HTMLHeadingElement>(null);

  const [entered, setEntered] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    brandName: "",
    email: "",
    phone: "",
    industry: "Resorts & Hospitality",
    serviceRequired: queryService,
    packageSelection: queryPackage,
    budget: "₹25,000 – ₹50,000",
    description: "",
    honeypot: "",
  });
  const [extraServices, setExtraServices] = useState<string[]>(() =>
    SERVICES.includes(queryService) ? [queryService] : []
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [serverMsg, setServerMsg] = useState("");
  const [enquiryId, setEnquiryId] = useState("");

  // Live IST clock and open status
  const [istTime, setIstTime] = useState("--:--:--");
  const [studioOpen, setStudioOpen] = useState<{
    open: boolean;
    label: string;
  }>({ open: true, label: "Mon–Sat · 09:00–19:00 IST" });

  useEffect(() => {
    setEntered(true);
    const updateClock = () => {
      try {
        setIstTime(
          new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          }).format(new Date())
        );
      } catch {
        setIstTime(new Date().toTimeString().slice(0, 8));
      }
      setStudioOpen(getStudioOpenState());
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Prefill from ?package=, ?service=, ?email=, ?budget=
  useEffect(() => {
    const pkg = searchParams?.get("package") || "";
    const srv = searchParams?.get("service") || "";
    const em = searchParams?.get("email") || "";
    const bd = searchParams?.get("budget") || "";
    const matchedBudget = bd
      ? BUDGET_RANGES.find((b) => norm(b) === norm(bd)) || ""
      : "";

    setFormData((prev) => ({
      ...prev,
      packageSelection: pkg || prev.packageSelection,
      serviceRequired: srv || prev.serviceRequired,
      email: em ? em.slice(0, 200) : prev.email,
      budget: matchedBudget || prev.budget,
    }));

    if (srv && SERVICES.includes(srv)) {
      setExtraServices((prev) => (prev.includes(srv) ? prev : [...prev, srv]));
    }
  }, [searchParams]);

  // Notification pile -> spread column animation driven by scroll progress
  useLayoutEffect(() => {
    const col = colRef.current;
    if (!col) return;

    const measureOffsets = () => {
      const cards = Array.from(
        col.querySelectorAll<HTMLElement>(".rwco-card")
      );
      if (!cards.length) return;
      const top0 = cards[0].offsetTop;
      cards.forEach((card, index) => {
        card.style.setProperty("--dy", `${card.offsetTop - top0 - index * 14}px`);
      });
    };

    measureOffsets();
    const ro = new ResizeObserver(measureOffsets);
    ro.observe(col);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const col = colRef.current;
    if (!col) return;
    const cards = Array.from(col.querySelectorAll<HTMLElement>(".rwco-card"));

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion || window.innerWidth < 1024) {
      cards.forEach((c) => c.style.setProperty("--f", "1"));
      return;
    }

    let cur = 0;
    let raf = 0;
    let visible = true;
    const last = cards.map(() => -1);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "30% 0px 30% 0px" }
    );
    io.observe(col);

    const easeIO = (t: number) => {
      const x = Math.min(1, Math.max(0, t));
      return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
    };

    const tick = () => {
      if (visible) {
        const rect = col.getBoundingClientRect();
        const vh = window.innerHeight || 1;
        const h = col.offsetHeight || 1;
        const target = Math.min(
          1,
          Math.max(
            0,
            (vh * 0.96 - rect.top) / Math.max(180, Math.min(h, vh) * 0.42)
          )
        );
        cur += (target - cur) * 0.12;
        if (Math.abs(target - cur) < 0.002) cur = target;
        cards.forEach((card, i) => {
          const f = easeIO(Math.min(1, Math.max(0, cur * 1.45 - i * 0.09)));
          if (Math.abs(f - last[i]) > 0.002) {
            last[i] = f;
            card.style.setProperty("--f", f.toFixed(4));
          }
        });
      }
      raf = window.requestAnimationFrame(tick);
    };

    raf = window.requestAnimationFrame(tick);
    return () => {
      window.cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  const validateFields = (data = formData): FieldErrors => {
    const errs: FieldErrors = {};
    if (data.fullName.trim().length < 2) {
      errs.fullName =
        "Please enter your full name or property contact name (minimum 2 characters).";
    }
    if (!isEmailValid(data.email)) {
      errs.email = "Please enter a valid email address (e.g. name@resort.com).";
    }
    const cleanPhone = data.phone.trim().replace(/[^\d+]/g, "");
    if (cleanPhone.length < 7) {
      errs.phone =
        "Please enter a valid phone or WhatsApp number (minimum 7 digits).";
    }
    return errs;
  };

  const handleFieldChange =
    (field: keyof typeof formData) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      const value = e.target.value;
      const next = { ...formData, [field]: value };
      setFormData(next);
      if (
        touched[field] &&
        (field === "fullName" || field === "email" || field === "phone")
      ) {
        const nextErrors = validateFields(next);
        setFieldErrors((prev) => ({
          ...prev,
          [field]: nextErrors[field as FieldErrorKey],
        }));
      }
    };

  const handleBlur = (field: FieldErrorKey) => () => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateFields(formData);
    setFieldErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const toggleServiceChip = (serviceName: string) => {
    setExtraServices((prev) => {
      const exists = prev.includes(serviceName);
      const updated = exists
        ? prev.filter((item) => item !== serviceName)
        : [...prev, serviceName];
      if (!exists && formData.serviceRequired === "Other") {
        setFormData((fd) => ({ ...fd, serviceRequired: serviceName }));
      } else if (updated.length > 0 && exists && formData.serviceRequired === serviceName) {
        setFormData((fd) => ({ ...fd, serviceRequired: updated[0] }));
      }
      return updated;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;

    const errs = validateFields(formData);
    setFieldErrors(errs);
    setTouched({ fullName: true, email: true, phone: true });

    const firstBad = (["fullName", "email", "phone"] as const).find(
      (k) => errs[k]
    );
    if (firstBad) {
      setStatus("error");
      setErrorMessage(errs[firstBad] || "Please check the required fields.");
      formElRef.current
        ?.querySelector<HTMLElement>(`[name="${firstBad}"]`)
        ?.focus();
      return;
    }

    if (formData.honeypot.trim()) {
      setStatus("success");
      setServerMsg(
        "Enquiry accepted successfully. Our team will contact you within 24 hours."
      );
      return;
    }

    setStatus("submitting");
    setErrorMessage("");

    const servicesSummary =
      extraServices.length > 0
        ? Array.from(new Set([formData.serviceRequired, ...extraServices])).join(
            ", "
          )
        : formData.serviceRequired;

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          source: "contact-form",
          fullName: formData.fullName.trim(),
          brandName: formData.brandName.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          industry: formData.industry,
          serviceRequired: servicesSummary,
          packageSelection: formData.packageSelection,
          budget: formData.budget,
          description: formData.description.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setEnquiryId(data.enquiryId || "");
        setServerMsg(
          data.message ||
            "Enquiry accepted successfully. Our team will contact you within 24 hours."
        );
        window.setTimeout(() => {
          okHeadingRef.current?.focus({ preventScroll: true });
        }, 60);
      } else {
        setStatus("error");
        setErrorMessage(
          data.error ||
            "The server could not process your enquiry. Please verify your details."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Network error connecting to the server. Please check your connection or reach us on WhatsApp."
      );
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: "",
      brandName: "",
      email: "",
      phone: "",
      industry: "Resorts & Hospitality",
      serviceRequired: initialService,
      packageSelection: "",
      budget: "₹25,000 – ₹50,000",
      description: "",
      honeypot: "",
    });
    setExtraServices(
      SERVICES.includes(initialService) ? [initialService] : []
    );
    setFieldErrors({});
    setTouched({});
    setErrorMessage("");
    setServerMsg("");
    setEnquiryId("");
    setStatus("idle");
    window.setTimeout(() => {
      formElRef.current?.querySelector<HTMLElement>('[name="fullName"]')?.focus();
    }, 60);
  };

  const generateWhatsAppUrl = () => {
    const servicesText =
      extraServices.length > 0
        ? Array.from(new Set([formData.serviceRequired, ...extraServices])).join(
            ", "
          )
        : formData.serviceRequired;
    const text = encodeURIComponent(
      `Hello KODE Productions! I would like to discuss a project.\n\n` +
        `*Name:* ${formData.fullName || "Not specified"}\n` +
        `*Brand:* ${formData.brandName || "Not specified"}\n` +
        `*Service:* ${servicesText}\n` +
        (formData.packageSelection
          ? `*Package:* ${formData.packageSelection}\n`
          : "") +
        `*Industry:* ${formData.industry}\n` +
        `*Budget:* ${formData.budget}\n` +
        `*Brief:* ${formData.description || "Looking for details on your services."}`
    );
    return `https://wa.me/919746304568?text=${text}`;
  };

  return (
    <section
      ref={rootRef}
      className={`rw rw-sec rwco relative bg-[#ECECEB] text-[#0D0E10] pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-x-clip ${
        entered ? "is-on" : ""
      }`}
    >
      {/* Subtle violet chalk ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[640px] h-[520px] rounded-full bg-[#703fed]/[0.07] blur-[150px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* LEFT COLUMN: Editorial Hero + Inbox Project Inquiry Card */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 min-w-0">
            {/* Eyebrow pill with ping dot */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/[0.05] border border-black/[0.1] text-[#0D0E10]">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#703fed] opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#703fed]" />
              </span>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em]">
                INITIATE PROJECT DIALOGUE
              </span>
            </div>

            {/* Editorial Headline keeping exact old title with KODE violet sweep */}
            <h1 className="text-4xl sm:text-6xl xl:text-[4.25rem] font-black font-heading tracking-[-0.045em] leading-[0.94] text-[#0D0E10]">
              Let&apos;s Create Something <br />
              That{" "}
              <span className="inline-block bg-[#703fed] text-white px-3 py-0.5 rounded-[0.18em] shadow-[0_10px_28px_-10px_rgba(112,63,237,0.65)]">
                Moves
              </span>{" "}
              Your Business.
            </h1>

            {/* Old Lead Copy preserved */}
            <p className="max-w-xl text-base sm:text-lg text-[#454652] leading-relaxed font-sans">
              Tell us about your brand, your goals and what you want to achieve.
              Let&apos;s build something meaningful together.
            </p>

            {/* White Notification-Surface Form Card (.rwco-box) */}
            <div className="w-full mt-2 rounded-[28px] sm:rounded-[32px] bg-white border border-black/[0.08] shadow-[0_32px_70px_-42px_rgba(13,14,16,0.35)] overflow-hidden">
              {status === "success" ? (
                <div
                  aria-live="polite"
                  className="relative flex flex-col items-start justify-center gap-5 min-h-[480px] p-7 sm:p-12 overflow-hidden bg-[radial-gradient(90%_80%_at_0%_0%,rgba(112,63,237,0.14),#ffffff_70%)]"
                >
                  {/* Concentric subtle violet rings */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute left-10 top-1/2 -translate-y-1/2"
                  >
                    <span className="block w-80 h-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#703fed]/25 animate-ping [animation-duration:3.5s]" />
                  </span>

                  {/* Notification Chip */}
                  <div className="relative inline-flex items-center gap-2.5 pl-2 pr-4 py-1.5 rounded-full bg-[#0D0E10] text-white text-xs font-mono shadow-lg">
                    <span className="w-6 h-6 rounded-full bg-[#703fed] text-white flex items-center justify-center">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    </span>
                    <span>
                      <strong className="text-[#bfaeff] font-medium">
                        KODE Productions
                      </strong>{" "}
                      · now
                    </span>
                    <span className="w-2 h-2 rounded-full bg-[#ff3e88]" />
                  </div>

                  <h2
                    ref={okHeadingRef}
                    tabIndex={-1}
                    className="text-3xl sm:text-5xl font-black font-heading tracking-[-0.04em] leading-[0.98] text-[#0D0E10] outline-none max-w-[16ch]"
                  >
                    Enquiry Accepted Successfully
                  </h2>

                  <p className="text-base text-[#454652] max-w-md leading-relaxed">
                    Thank you,{" "}
                    <span className="font-semibold text-[#703fed]">
                      {formData.fullName}
                    </span>
                    . {serverMsg}
                  </p>

                  <div className="flex flex-wrap items-center gap-2">
                    {formData.packageSelection && (
                      <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-[#703fed]/10 border border-[#703fed]/30 text-xs font-mono font-semibold text-[#5526d6]">
                        Reserved Tier: {formData.packageSelection}
                      </span>
                    )}
                    {enquiryId && (
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-black/[0.05] text-xs font-mono text-[#454652]">
                        Ref #{enquiryId.slice(-8)}
                      </span>
                    )}
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                    <a
                      href={generateWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-[#0D0E10] font-semibold text-sm transition-all shadow-[0_12px_28px_-12px_rgba(37,211,102,0.75)]"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Continue on WhatsApp Immediately</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex items-center justify-center px-5 py-3.5 rounded-full border border-black/20 hover:bg-[#0D0E10] hover:text-white text-xs font-mono uppercase tracking-[0.08em] text-[#0D0E10] transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  ref={formElRef}
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Start a project"
                  className="p-6 sm:p-9 flex flex-col gap-5"
                >
                  {/* Form Header */}
                  <div className="flex items-baseline justify-between gap-4 pb-1">
                    <h2 className="text-2xl sm:text-3xl font-black font-heading tracking-[-0.035em] text-[#0D0E10]">
                      Start a project
                    </h2>
                    <span className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#68687a]">
                      * required
                    </span>
                  </div>

                  {/* Selected Package Banner if navigated via ?package= */}
                  {formData.packageSelection && (
                    <div className="p-3.5 rounded-2xl bg-[#703fed]/10 border border-[#703fed]/30 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span className="w-2 h-2 rounded-full bg-[#703fed] animate-ping shrink-0" />
                        <span className="text-xs font-mono text-[#454652] shrink-0">
                          Selected Package:
                        </span>
                        <span className="text-xs font-bold text-[#0D0E10] uppercase tracking-wider truncate">
                          {formData.packageSelection}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            packageSelection: "",
                          }))
                        }
                        className="text-[11px] font-mono text-[#703fed] hover:text-[#0D0E10] underline shrink-0 cursor-pointer"
                      >
                        Change
                      </button>
                    </div>
                  )}

                  {/* Top Error Alert Banner */}
                  {status === "error" && errorMessage && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-2xl bg-[#ff3e88]/10 border border-[#ff3e88]/30 flex items-start gap-2.5 text-[#9d0e46] text-xs font-mono"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ff3e88]" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Row 1: Full Name + Brand Name */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-2 min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium">
                        Full Name <span className="text-[#703fed]">*</span>
                      </span>
                      <input
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        placeholder="e.g. Rahul Menon"
                        value={formData.fullName}
                        onChange={handleFieldChange("fullName")}
                        onBlur={handleBlur("fullName")}
                        aria-invalid={Boolean(fieldErrors.fullName)}
                        className={`w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#ECECEB] text-[#0D0E10] text-[15px] placeholder:text-[#68687a] border transition-all focus:outline-none focus:bg-white focus:border-[#0D0E10] focus:ring-4 focus:ring-[#703fed]/20 ${
                          fieldErrors.fullName
                            ? "border-[#e0306f] bg-[#ff3e88]/[0.05]"
                            : "border-black/10 hover:border-black/25"
                        }`}
                      />
                      {fieldErrors.fullName && (
                        <span className="flex items-center gap-1.5 text-xs font-mono text-[#b3124f]">
                          <span className="w-4 h-4 rounded-full bg-[#ff3e88] text-[#0D0E10] inline-flex items-center justify-center text-[10px] font-bold shrink-0">
                            !
                          </span>
                          {fieldErrors.fullName}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-2 min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium">
                        Company / Brand Name
                      </span>
                      <input
                        name="brandName"
                        type="text"
                        autoComplete="organization"
                        placeholder="e.g. Amber Woods Resort & Spa"
                        value={formData.brandName}
                        onChange={handleFieldChange("brandName")}
                        className="w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#ECECEB] text-[#0D0E10] text-[15px] placeholder:text-[#68687a] border border-black/10 hover:border-black/25 transition-all focus:outline-none focus:bg-white focus:border-[#0D0E10] focus:ring-4 focus:ring-[#703fed]/20"
                      />
                    </label>
                  </div>

                  {/* Row 2: Email + Phone / WhatsApp */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="flex flex-col gap-2 min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium">
                        Email Address <span className="text-[#703fed]">*</span>
                      </span>
                      <input
                        name="email"
                        type="email"
                        required
                        autoComplete="email"
                        inputMode="email"
                        placeholder="e.g. contact@amberresort.com"
                        value={formData.email}
                        onChange={handleFieldChange("email")}
                        onBlur={handleBlur("email")}
                        aria-invalid={Boolean(fieldErrors.email)}
                        className={`w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#ECECEB] text-[#0D0E10] text-[15px] placeholder:text-[#68687a] border transition-all focus:outline-none focus:bg-white focus:border-[#0D0E10] focus:ring-4 focus:ring-[#703fed]/20 ${
                          fieldErrors.email
                            ? "border-[#e0306f] bg-[#ff3e88]/[0.05]"
                            : "border-black/10 hover:border-black/25"
                        }`}
                      />
                      {fieldErrors.email && (
                        <span className="flex items-center gap-1.5 text-xs font-mono text-[#b3124f]">
                          <span className="w-4 h-4 rounded-full bg-[#ff3e88] text-[#0D0E10] inline-flex items-center justify-center text-[10px] font-bold shrink-0">
                            !
                          </span>
                          {fieldErrors.email}
                        </span>
                      )}
                    </label>

                    <label className="flex flex-col gap-2 min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium">
                        Phone / WhatsApp Number{" "}
                        <span className="text-[#703fed]">*</span>
                      </span>
                      <input
                        name="phone"
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="e.g. +91 98765 43210"
                        value={formData.phone}
                        onChange={handleFieldChange("phone")}
                        onBlur={handleBlur("phone")}
                        aria-invalid={Boolean(fieldErrors.phone)}
                        className={`w-full min-h-[52px] px-4 py-3 rounded-2xl bg-[#ECECEB] text-[#0D0E10] text-[15px] placeholder:text-[#68687a] border transition-all focus:outline-none focus:bg-white focus:border-[#0D0E10] focus:ring-4 focus:ring-[#703fed]/20 ${
                          fieldErrors.phone
                            ? "border-[#e0306f] bg-[#ff3e88]/[0.05]"
                            : "border-black/10 hover:border-black/25"
                        }`}
                      />
                      {fieldErrors.phone && (
                        <span className="flex items-center gap-1.5 text-xs font-mono text-[#b3124f]">
                          <span className="w-4 h-4 rounded-full bg-[#ff3e88] text-[#0D0E10] inline-flex items-center justify-center text-[10px] font-bold shrink-0">
                            !
                          </span>
                          {fieldErrors.phone}
                        </span>
                      )}
                    </label>
                  </div>

                  {/* Row 3: Industry + Primary Service Required */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="relative flex flex-col gap-2 min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium">
                        Industry
                      </span>
                      <div className="relative">
                        <select
                          name="industry"
                          value={formData.industry}
                          onChange={handleFieldChange("industry")}
                          className="w-full min-h-[52px] px-4 pr-10 py-3 rounded-2xl bg-[#ECECEB] text-[#0D0E10] text-[15px] border border-black/10 hover:border-black/25 appearance-none cursor-pointer transition-all focus:outline-none focus:bg-white focus:border-[#0D0E10] focus:ring-4 focus:ring-[#703fed]/20"
                        >
                          {INDUSTRIES.map((ind) => (
                            <option key={ind} value={ind}>
                              {ind}
                            </option>
                          ))}
                        </select>
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="w-4 h-4 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#0D0E10]"
                        >
                          <path
                            d="M6 9l6 6 6-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </label>

                    <label className="relative flex flex-col gap-2 min-w-0">
                      <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium">
                        Primary Service Required
                      </span>
                      <div className="relative">
                        <select
                          name="serviceRequired"
                          value={formData.serviceRequired}
                          onChange={handleFieldChange("serviceRequired")}
                          className="w-full min-h-[52px] px-4 pr-10 py-3 rounded-2xl bg-[#ECECEB] text-[#0D0E10] text-[15px] border border-black/10 hover:border-black/25 appearance-none cursor-pointer transition-all focus:outline-none focus:bg-white focus:border-[#0D0E10] focus:ring-4 focus:ring-[#703fed]/20"
                        >
                          {SERVICES.map((srv) => (
                            <option key={srv} value={srv}>
                              {srv}
                            </option>
                          ))}
                        </select>
                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          className="w-4 h-4 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#0D0E10]"
                        >
                          <path
                            d="M6 9l6 6 6-6"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>
                    </label>
                  </div>

                  {/* Framer-style Checkmark Pills: Services of Interest */}
                  <fieldset className="p-0 border-0 min-w-0">
                    <legend className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium mb-2.5">
                      What do you need?
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {SERVICES.filter((s) => s !== "Other").map((service) => {
                        const active = extraServices.includes(service);
                        return (
                          <label
                            key={service}
                            className={`relative inline-flex items-center gap-2 min-h-[40px] pl-2.5 pr-4 rounded-full text-xs sm:text-[13px] font-medium cursor-pointer select-none transition-all ${
                              active
                                ? "bg-[#703fed]/12 text-[#0D0E10] ring-1 ring-[#703fed]"
                                : "bg-[#ECECEB] text-[#3a3b45] ring-1 ring-black/10 hover:ring-black/30"
                            }`}
                          >
                            <input
                              type="checkbox"
                              name="services"
                              value={service}
                              checked={active}
                              onChange={() => toggleServiceChip(service)}
                              className="sr-only"
                            />
                            <span
                              aria-hidden="true"
                              className={`w-5 h-5 rounded-full flex items-center justify-center transition-colors ${
                                active
                                  ? "bg-[#703fed] text-white"
                                  : "bg-white ring-1 ring-black/20 text-transparent"
                              }`}
                            >
                              <svg
                                viewBox="0 0 24 24"
                                className="w-3 h-3"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              >
                                <path d="M6 12.5l4 4 8-9" />
                              </svg>
                            </span>
                            <span>{service}</span>
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>

                  {/* Estimated Project Budget (Preserved Old Ranges) */}
                  <div className="space-y-2.5">
                    <span className="block text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium">
                      Estimated Project Budget
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_RANGES.map((range) => {
                        const selected = formData.budget === range;
                        return (
                          <button
                            key={range}
                            type="button"
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                budget: range,
                              }))
                            }
                            className={`py-2.5 px-3.5 text-xs font-semibold rounded-xl border whitespace-nowrap transition-all cursor-pointer ${
                              selected
                                ? "bg-[#703fed] border-[#703fed] text-white shadow-[0_10px_24px_-8px_rgba(112,63,237,0.7)]"
                                : "bg-[#ECECEB] border-black/10 text-[#3a3b45] hover:border-black/30 hover:text-[#0D0E10]"
                            }`}
                          >
                            {range}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Overview & Objectives */}
                  <label className="flex flex-col gap-2 min-w-0">
                    <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0D0E10]/80 font-medium">
                      Project Overview &amp; Objectives
                    </span>
                    <textarea
                      name="description"
                      rows={4}
                      placeholder="Tell us about your property or business, upcoming launch dates, specific challenges, or goals..."
                      value={formData.description}
                      onChange={handleFieldChange("description")}
                      className="w-full min-h-[120px] px-4 py-3.5 rounded-2xl bg-[#ECECEB] text-[#0D0E10] text-[15px] placeholder:text-[#68687a] border border-black/10 hover:border-black/25 transition-all resize-y focus:outline-none focus:bg-white focus:border-[#0D0E10] focus:ring-4 focus:ring-[#703fed]/20"
                    />
                  </label>

                  {/* Honeypot field */}
                  <label className="sr-only" aria-hidden="true">
                    Leave empty
                    <input
                      name="company_url"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={formData.honeypot}
                      onChange={handleFieldChange("honeypot")}
                    />
                  </label>

                  {/* Form Footer: Submit PING + WhatsApp Direct + Privacy Line */}
                  <div className="pt-4 border-t border-black/[0.08] space-y-4">
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                      <button
                        type="submit"
                        disabled={status === "submitting"}
                        aria-busy={status === "submitting"}
                        className="group relative flex-1 min-h-[54px] inline-flex items-center justify-between gap-3 pl-6 pr-2.5 py-2 rounded-full bg-[#0D0E10] hover:bg-[#703fed] text-white font-semibold text-sm transition-all duration-300 shadow-[0_14px_30px_-14px_rgba(13,14,16,0.65)] hover:shadow-[0_18px_36px_-12px_rgba(112,63,237,0.65)] disabled:opacity-60 cursor-pointer"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {status === "submitting" ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <Send className="w-4 h-4" />
                          )}
                          <span>
                            {status === "submitting"
                              ? "Transmitting Brief..."
                              : "Submit Project Brief"}
                          </span>
                        </span>
                        <span className="w-9 h-9 rounded-full bg-[#703fed] group-hover:bg-white text-white group-hover:text-[#0D0E10] flex items-center justify-center transition-colors">
                          <ArrowUpRight className="w-4 h-4" />
                        </span>
                      </button>

                      <a
                        href={generateWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[54px] inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366]/15 hover:bg-[#25D366]/25 text-[#0f6832] border border-[#25D366]/45 font-semibold text-sm transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-[#16a34a]" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>

                    <p className="text-[11px] font-mono text-[#68687a]">
                      Strict privacy guaranteed. We never share your contact
                      information with third parties.
                    </p>
                  </div>
                </form>
              )}
            </div>

            {/* Numbered Next Steps Row (matching RwContact) */}
            <ol className="flex flex-wrap gap-x-6 gap-y-2.5 pt-1 text-[11px] font-mono uppercase tracking-[0.08em] text-[#454652]">
              {NEXT_STEPS.map((step, idx) => (
                <li key={step} className="inline-flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center min-w-[28px] h-[22px] px-1.5 rounded-full bg-[#0D0E10] text-[#bfaeff] font-normal">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* RIGHT COLUMN: Sticky Notification Cards (Direct Channels + Live Clock + Social Feeds) */}
          <div
            ref={colRef}
            className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col gap-3.5 lg:pt-8"
          >
            {/* Card 1: Dark Leadership & WhatsApp Direct Card */}
            <article
              style={{ ["--i" as string]: 0, zIndex: 4 }}
              className="rwco-card relative flex flex-col items-start gap-3 p-6 rounded-[26px] bg-[#0D0E10] text-white shadow-[0_30px_60px_-30px_rgba(13,14,16,0.72)]"
            >
              {/* Pink notification dot */}
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 w-2.5 h-2.5 rounded-full bg-[#ff3e88] ring-2 ring-[#0D0E10]"
              />

              {/* Notification App Header */}
              <div className="flex items-center gap-2.5 w-full pr-6 text-[11px] font-mono uppercase tracking-[0.12em] text-white/70">
                <span className="w-6 h-6 rounded-lg bg-[#703fed] text-white flex items-center justify-center shrink-0">
                  <Calendar className="w-3.5 h-3.5" />
                </span>
                <span>DIRECT CHANNELS</span>
                <span className="ml-auto lowercase tracking-normal text-white/60">
                  now
                </span>
              </div>

              <h2 className="text-2xl sm:text-[1.75rem] font-black font-heading tracking-[-0.035em] leading-[1.05] text-white">
                Connect Directly with Leadership
              </h2>

              <p className="text-sm text-zinc-300 leading-relaxed">
                Whether you have an immediate shoot deadline or are planning
                next season&apos;s marketing budget, we respond quickly to all
                serious inquiries.
              </p>

              <ul className="flex flex-wrap gap-1.5 text-[11px] font-mono">
                {["Resorts & Villas", "4K Cinema & Drone", "Ad Funnels"].map(
                  (tag) => (
                    <li
                      key={tag}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.09] border border-white/[0.14] text-zinc-200"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#8c5ff8]" />
                      <span>{tag}</span>
                    </li>
                  )
                )}
              </ul>

              <div className="flex flex-wrap items-center gap-2.5 pt-1 w-full">
                <a
                  href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 pl-4 pr-2 py-2 rounded-full bg-[#703fed] hover:bg-white text-white hover:text-[#0D0E10] text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>WhatsApp Direct Chat</span>
                  <span className="w-6 h-6 rounded-full bg-[#0D0E10]/25 flex items-center justify-center">
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </a>

                <a
                  href="tel:+919746304568"
                  className="inline-flex items-center gap-2 min-h-[40px] px-4 py-2.5 rounded-full bg-white/[0.08] hover:bg-white/[0.16] border border-white/[0.14] text-white text-xs font-mono transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#bfaeff]" />
                  <span>+91 9746 304 568</span>
                </a>
              </div>
            </article>

            {/* Card 2: Official Email + Response Window */}
            <article
              style={{ ["--i" as string]: 1, zIndex: 3 }}
              className="rwco-card relative flex flex-col items-start gap-2.5 p-6 rounded-[26px] bg-white border border-black/[0.08] shadow-[0_24px_50px_-34px_rgba(13,14,16,0.35)]"
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 w-2.5 h-2.5 rounded-full bg-[#ff3e88]"
              />
              <div className="flex items-center gap-2.5 w-full pr-6 text-[11px] font-mono uppercase tracking-[0.12em] text-[#454652]">
                <span className="w-6 h-6 rounded-lg bg-[#703fed] text-white flex items-center justify-center shrink-0">
                  <Mail className="w-3.5 h-3.5" />
                </span>
                <span>OFFICIAL EMAIL</span>
                <span className="ml-auto lowercase tracking-normal text-[#68687a]">
                  &lt; 3h
                </span>
              </div>

              <a
                href="mailto:hello@kodeproductions.in"
                className="text-xl sm:text-2xl font-bold font-heading tracking-[-0.03em] text-[#0D0E10] hover:text-[#703fed] transition-colors break-all"
              >
                hello@kodeproductions.in
              </a>

              <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.06em] text-[#454652]">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#703fed] opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#703fed]" />
                </span>
                <span>Typical response window: Under 3 hours on business days</span>
              </p>
            </article>

            {/* Card 3: Studio & Location + Live IST Clock */}
            <article
              style={{ ["--i" as string]: 2, zIndex: 2 }}
              className="rwco-card relative flex flex-col items-start gap-2.5 p-6 rounded-[26px] bg-white border border-black/[0.08] shadow-[0_24px_50px_-34px_rgba(13,14,16,0.35)]"
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 w-2.5 h-2.5 rounded-full bg-[#ff3e88]"
              />
              <div className="flex items-center gap-2.5 w-full pr-6 text-[11px] font-mono uppercase tracking-[0.12em] text-[#454652]">
                <span className="w-6 h-6 rounded-lg bg-[#703fed] text-white flex items-center justify-center shrink-0">
                  <MapPin className="w-3.5 h-3.5" />
                </span>
                <span>STUDIO &amp; LOCATION</span>
                <span className="ml-auto lowercase tracking-normal text-[#68687a]">
                  {studioOpen.open ? "open" : "closed"}
                </span>
              </div>

              <div className="flex items-baseline gap-3 flex-wrap">
                <b className="text-3xl sm:text-4xl font-black font-heading tracking-[-0.04em] text-[#0D0E10] tabular-nums">
                  {istTime}
                </b>
                <span className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#68687a]">
                  IST · Wayanad &amp; Calicut, Kerala
                </span>
              </div>

              <div className="flex items-center justify-between gap-3 w-full flex-wrap pt-0.5">
                <p className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.06em] text-[#454652]">
                  <Clock className="w-3.5 h-3.5 text-[#703fed]" />
                  <span>{studioOpen.label}</span>
                </p>

                <a
                  href="tel:+919746304568"
                  className="text-xs font-mono font-semibold text-[#0D0E10] hover:text-[#703fed] border-b border-black/25 hover:border-[#703fed] transition-colors"
                >
                  +91 9746 304 568
                </a>
              </div>
            </article>

            {/* Card 4: Follow Our Production Feeds */}
            <article
              style={{ ["--i" as string]: 3, zIndex: 1 }}
              className="rwco-card relative flex flex-col items-start gap-3 p-6 rounded-[26px] bg-white border border-black/[0.08] shadow-[0_24px_50px_-34px_rgba(13,14,16,0.35)]"
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-4 w-2.5 h-2.5 rounded-full bg-[#ff3e88]"
              />
              <div className="flex items-center gap-2.5 w-full pr-6 text-[11px] font-mono uppercase tracking-[0.12em] text-[#454652]">
                <span className="w-6 h-6 rounded-lg bg-[#703fed] text-white flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
                <span>FOLLOW OUR PRODUCTION FEEDS</span>
              </div>

              <ul className="flex flex-wrap gap-2">
                {SOCIAL_CHANNELS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={item.label}
                      className="inline-flex items-center gap-2 min-h-[38px] px-3.5 rounded-full text-xs font-mono text-[#0D0E10] border border-black/15 hover:bg-[#703fed] hover:border-[#703fed] hover:text-white transition-all"
                    >
                      <SocialGlyph kind={item.icon} />
                      <span>{item.label}</span>
                      <ArrowUpRight className="w-3 h-3 opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>

      {/* Inline transform rule for scroll pile-to-column animation */}
      <style jsx>{`
        @media (min-width: 1024px) {
          .rwco-card {
            --f: 1;
            transform-origin: 50% 0;
            transform: translateY(calc(var(--dy, 0px) * -1 * (1 - var(--f))))
              scale(calc(1 - var(--i, 0) * 0.045 * (1 - var(--f))));
            opacity: calc(1 - (1 - var(--f)) * min(1, var(--i, 0) * 0.22));
            will-change: transform;
          }
        }
      `}</style>
    </section>
  );
}
