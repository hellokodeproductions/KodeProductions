"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Mail } from "lucide-react";

export type LegalKind = "privacy" | "terms" | "cookies";

interface LegalPageLink {
  label: string;
  href: string;
  kind: LegalKind;
}

const LEGAL_PAGES: LegalPageLink[] = [
  { label: "Privacy", href: "/privacy", kind: "privacy" },
  { label: "Terms", href: "/terms", kind: "terms" },
  { label: "Cookies", href: "/cookies", kind: "cookies" },
];

const LEGAL_TITLES: Record<LegalKind, { before: string; highlight: string }> = {
  privacy: { before: "Privacy", highlight: "policy" },
  terms: { before: "Terms of", highlight: "service" },
  cookies: { before: "Cookie", highlight: "policy" },
};

const LEGAL_EYEBROWS: Record<LegalKind, string> = {
  privacy: "LEGAL & COMPLIANCE",
  terms: "LEGAL & TERMS OF SERVICE",
  cookies: "LEGAL & COOKIE NOTICE",
};

const LEGAL_CONTENT: Record<LegalKind, string> = {
  privacy: `## Who we are
At KODE Productions ("we", "us", or "our") — The House of Creatives based in Wayanad & Calicut, Kerala, India — we respect your privacy and are committed to protecting the personal information you share with us through our website and client communications. This policy explains what personal data we collect, how we protect raw client production assets, and what rights you have.

## Information we collect
When you submit a project enquiry or contact us via WhatsApp, phone, or email, we collect only what is needed to evaluate project scope and prepare your proposal:
- Your full name or property contact name, business or resort name, work email address, and phone or WhatsApp number.
- Your selected industry, required production or marketing services, estimated budget range, and project brief.
- Call notes or scheduling details shared during discovery consultations.
- Aggregate website usage analytics (pages viewed, device type, and referring traffic) and essential security cookies.

We never ask for payment card details directly through website enquiry forms, and we never knowingly collect data from individuals under 16.

## Asset confidentiality & ownership
All raw cinema footage, architectural files, drone captures, brand guidelines, business statistics, and internal booking metrics provided to KODE Productions during a production shoot or performance marketing campaign are treated as strictly confidential.
- We do not sell, rent, lease, or distribute client footage, source files, or enquiry data to any third party.
- Portfolio publication rights are always subject to client approval and the specific production agreement executed for your property or brand.

## How we use your information
- To evaluate your project scope and respond directly to your enquiry (typically within 3 hours on business days).
- To prepare tailored visual audits, shoot schedules, and performance marketing roadmaps you requested.
- To measure and improve the reliability, speed, and security of our website forms and communication channels.
- To comply with applicable statutory, invoicing, and legal record-keeping obligations.

## Who we share it with
We never sell your personal information. Data is accessed only by senior creative leadership at KODE Productions and essential infrastructure providers strictly necessary to operate our email, form storage, scheduling, and analytics workflows under confidentiality obligations.

## How long we keep it
We retain project enquiries and consultation notes for up to 24 months following our last conversation so we can follow up accurately across seasonal hospitality calendars. For active clients, records and archived production deliverables are retained in accordance with your service agreement and statutory tax rules.

## Your rights
You may contact us at any time to request access to the personal information we hold about you, ask us to correct inaccurate contact details, or request permanent deletion of your inquiry record from our private ledger. Write to **hello@kodeproductions.in** and our team will respond promptly.

## Security & international standards
All website communication and project enquiry transmission runs over encrypted HTTPS. Access to stored project briefs is restricted and authenticated. Please do not include sensitive passwords or payment credentials inside general text briefs.

## Changes to this policy
We may update this privacy policy as our production workflows, tools, or legal obligations evolve. The updated date at the top of this page reflects the current revision.

## Contact
Questions regarding our privacy practices or data requests? Contact our privacy desk directly at [hello@kodeproductions.in](mailto:hello@kodeproductions.in) or call **+91 9746 304 568**.`,

  terms: `## Scope of engagement
KODE Productions provides creative filmmaking, resort photography, DGCA-licensed aerial cinematography, cafe & property production, performance advertising, and custom website design services in accordance with the specific package or written quotation accepted by the client.

## Production terms & room limits
For resort and hospitality shoots, package pricing covers the defined room and property limits agreed for each tier:
- Starter tier covers up to 2 rooms or suites; Growth tier covers up to 5 rooms; Performance tier covers up to 7 rooms.
- Properties requiring coverage of additional rooms or villas beyond contracted package limits are billed at **₹2,500 per additional room**.

## Travel & logistics policies
Travel, accommodation, and crew transport expenses are billed separately at actuals for Starter and Growth packages based on distance and crew size.
- The Performance package includes complimentary crew travel within a **100 km radius** from our base in Wayanad & Calicut, Kerala.
- On-location shoots beyond 100 km are billed at agreed standard transportation and logistics rates.

## Paid advertising spend
For Performance Marketing and direct booking funnel packages, media advertising budgets are paid directly by the client to platforms such as Meta (Instagram/Facebook) or Google Ads and remain strictly separate from KODE Productions management fees.

## Deliverable timelines & revisions
Initial curated photo galleries, architectural selects, and 4K cutdown previews are delivered within contracted timelines following completion of on-location filming. Included edit and color-grading revision rounds are honored strictly according to the selected tier and production brief.

## Results & projections
Case studies, view counts, and ROAS metrics shared across our portfolio reflect genuine outcomes achieved for past clients. Because market seasonality, property pricing, and ad budgets vary, past campaign metrics are illustrative benchmarks rather than guarantees of future bookings or revenue.

## Intellectual property
All pre-existing creative frameworks, website code, sound templates, and KODE Productions branding remain the intellectual property of KODE Productions. Upon full invoice settlement, commercial usage rights for final deliverables transfer to the client as specified in the project agreement.

## Privacy & confidentiality
How we collect enquiry details and protect raw client production files is governed by our [Privacy Policy](/privacy) and [Cookie Policy](/cookies).

## Governing law
These terms are governed by the laws of India, with jurisdiction in Kozhikode (Calicut) and Wayanad, Kerala.

## Contact
Questions regarding project terms, custom multi-property retainers, or shoot schedules? Email [hello@kodeproductions.in](mailto:hello@kodeproductions.in).`,

  cookies: `## What cookies are
Cookies are small text files stored in your browser when you visit a website. Along with standard browser storage, they help sites function reliably, remember interface preferences, and report aggregate performance without identifying you personally across unrelated websites.

## How we use cookies
KODE Productions groups site storage into three practical categories: essential functionality, privacy-conscious analytics, and campaign attribution when advertising is active.

## Essential storage
Essential cookies and technical headers keep navigation responsive, protect our contact and audit forms from automated abuse, and ensure reliable routing across pages. These cannot be disabled without affecting form delivery.

## Performance & analytics
Aggregate analytics help us understand which case studies, hospitality guides, and service pages visitors read most so we can refine loading speed and layout clarity.
- Typical retention: session-based up to 13 months in aggregated form.
- Stored context: anonymous viewport/session metrics and page navigation paths.

## Campaign measurement
When KODE Productions runs promotional campaigns on platforms such as Meta, Google, or LinkedIn, attribution tags help measure which creative reels or case studies lead to qualified project enquiries. We never sell cookie data or audience lists to third parties.

## Managing your preferences
You can clear or restrict cookies anytime through your browser settings:
- Clear site cookies in Chrome, Safari, or Firefox to reset any stored preference.
- Disable third-party cookies or enable strict tracking protection in browser privacy settings.
- Manage personalized ad settings directly in your Google or Meta account controls.

## Contact
Questions about site cookies or analytics? Write to our team at [hello@kodeproductions.in](mailto:hello@kodeproductions.in).`,
};

function slugifyHeading(s: string) {
  return (
    "rwlg-" +
    String(s)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 48)
  );
}

function renderInlineMarkdown(text: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = re.exec(text)) !== null) {
    if (match.index > last) {
      out.push(text.slice(last, match.index));
    }
    if (match[1]) {
      out.push(
        <strong key={key++} className="font-semibold text-[#0D0E10]">
          {match[1]}
        </strong>
      );
    } else {
      const href = match[3];
      const isInternal = href.startsWith("/");
      out.push(
        isInternal ? (
          <Link
            key={key++}
            href={href}
            className="text-[#5a2de0] font-medium underline underline-offset-4 hover:text-[#703fed]"
          >
            {match[2]}
          </Link>
        ) : (
          <a
            key={key++}
            href={href}
            className="text-[#5a2de0] font-medium underline underline-offset-4 hover:text-[#703fed]"
          >
            {match[2]}
          </a>
        )
      );
    }
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

function MarkdownSection({ markdown }: { markdown: string }) {
  const lines = markdown
    .split(/\n+/)
    .map((l) => l.trim())
    .filter(Boolean);

  const blocks: React.ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = () => {
    if (!listItems.length) return;
    blocks.push(
      <ul
        key={`ul-${blocks.length}`}
        className="space-y-2.5 my-4 text-[16px] sm:text-[17px] leading-[1.7] text-[#3a3b45]"
      >
        {listItems.map((item, idx) => (
          <li key={idx} className="relative pl-6">
            <span
              aria-hidden="true"
              className="absolute left-0 top-[0.6em] w-2 h-2 rounded-full bg-[#703fed] ring-2 ring-[#0D0E10]"
            />
            {renderInlineMarkdown(item)}
          </li>
        ))}
      </ul>
    );
    listItems = [];
  };

  lines.forEach((line) => {
    if (line.startsWith("- ")) {
      listItems.push(line.slice(2));
      return;
    }
    flushList();
    if (line.startsWith("## ")) {
      blocks.push(
        <h2
          key={`h2-${blocks.length}`}
          className="text-2xl sm:text-[1.85rem] font-black font-heading tracking-[-0.035em] leading-[1.15] text-[#0D0E10] mt-10 mb-3 first:mt-0"
        >
          {line.slice(3)}
        </h2>
      );
    } else if (line.startsWith("> ")) {
      blocks.push(
        <blockquote
          key={`bq-${blocks.length}`}
          className="my-6 p-6 rounded-2xl bg-[#0D0E10] text-white text-lg font-semibold leading-snug"
        >
          {renderInlineMarkdown(line.slice(2))}
        </blockquote>
      );
    } else {
      blocks.push(
        <p
          key={`p-${blocks.length}`}
          className="mb-4 text-[16px] sm:text-[17px] leading-[1.72] text-[#3a3b45]"
        >
          {renderInlineMarkdown(line)}
        </p>
      );
    }
  });
  flushList();

  return <>{blocks}</>;
}

export interface RwLegalProps {
  kind?: LegalKind;
  updated?: string;
}

export default function RwLegal({
  kind = "privacy",
  updated = "September 1, 2026",
}: RwLegalProps) {
  const rootRef = useRef<HTMLElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  const [entered, setEntered] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [foldOpen, setFoldOpen] = useState(false);

  const rawText = LEGAL_CONTENT[kind] || LEGAL_CONTENT.privacy;
  const sections: { heading: string; id: string; markdown: string }[] = [];

  rawText.split(/\n/).forEach((line) => {
    const trimmed = line.trim();
    if (trimmed.startsWith("## ")) {
      const heading = trimmed.slice(3).trim();
      sections.push({
        heading,
        id: slugifyHeading(heading),
        markdown: `${trimmed}\n`,
      });
    } else if (trimmed) {
      if (!sections.length) {
        sections.push({ heading: "", id: "rwlg-intro", markdown: "" });
      }
      sections[sections.length - 1].markdown += `${trimmed}\n`;
    }
  });

  const toc = sections.filter((s) => Boolean(s.heading));
  const wordCount = rawText.split(/\s+/).filter(Boolean).length;
  const minRead = Math.max(1, Math.round(wordCount / 220));
  const titleParts = LEGAL_TITLES[kind] || LEGAL_TITLES.privacy;
  const eyebrow = LEGAL_EYEBROWS[kind] || LEGAL_EYEBROWS.privacy;

  useEffect(() => {
    setEntered(true);
    let raf = 0;

    const updateScrollSpy = () => {
      const bodyEl = bodyRef.current;
      if (!bodyEl) return;

      const vh = window.innerHeight || 900;
      const bodyRect = bodyEl.getBoundingClientRect();
      const line = Math.min(180, vh * 0.3);

      const sectionEls = toc
        .map((item) => document.getElementById(item.id))
        .filter(Boolean) as HTMLElement[];

      let currentIdx = 0;
      sectionEls.forEach((el, idx) => {
        if (el.getBoundingClientRect().top < line) {
          currentIdx = idx;
        }
      });
      if (sectionEls.length && bodyRect.bottom < vh * 0.9) {
        currentIdx = sectionEls.length - 1;
      }
      setActiveIndex(currentIdx);

      const pct = Math.min(
        1,
        Math.max(
          0,
          (line - bodyRect.top) / Math.max(1, bodyRect.height - vh * 0.5)
        )
      );
      setProgress(pct);
    };

    const onScroll = () => {
      window.cancelAnimationFrame(raf);
      raf = window.requestAnimationFrame(updateScrollSpy);
    };

    updateScrollSpy();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [kind, toc.length]);

  const scrollToHeading = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    const top = el.getBoundingClientRect().top + window.scrollY - 115;
    window.scrollTo({ top, behavior: "smooth" });
    try {
      history.replaceState(null, "", `#${id}`);
    } catch {}
    setFoldOpen(false);
  };

  return (
    <section
      ref={rootRef}
      className={`rw rw-sec rwlg bg-[#ECECEB] text-[#0D0E10] pt-36 pb-24 sm:pt-44 sm:pb-32 ${
        entered ? "is-on" : ""
      }`}
    >
      {/* Top Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10 sm:pb-14">
        <div className="flex flex-col items-start gap-6">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-black/[0.05] border border-black/[0.1] text-[#0D0E10]">
            <span className="w-2 h-2 rounded-full bg-[#703fed]" />
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.14em]">
              {eyebrow}
            </span>
          </div>

          {/* H1 Title with KODE Violet Block */}
          <h1 className="text-5xl sm:text-7xl xl:text-[5.5rem] font-black font-heading tracking-[-0.05em] leading-[1.02] text-[#0D0E10]">
            {titleParts.before}{" "}
            <span className="inline-block bg-[#703fed] text-white px-4 pt-1 pb-2.5 leading-[0.96] rounded-[0.16em] shadow-[0_12px_28px_-10px_rgba(112,63,237,0.65)]">
              {titleParts.highlight}
            </span>
          </h1>

          {/* Meta Row + Legal Switcher Pill */}
          <div className="w-full pt-5 border-t border-black/[0.1] flex flex-wrap items-center gap-x-6 gap-y-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.08em]">
            <p className="inline-flex items-center gap-2.5 text-[#0D0E10]">
              <span className="w-2 h-2 rounded-full bg-[#703fed] ring-2 ring-[#0D0E10]/20" />
              <span>Last updated · {updated}</span>
            </p>
            <p className="text-[#68687a]">{minRead} min read</p>

            {/* Legal Page Switcher */}
            <nav
              aria-label="Legal pages"
              className="w-full sm:w-auto sm:ml-auto"
            >
              <ul className="inline-flex items-center gap-1 p-1 rounded-full bg-black/[0.05] border border-black/[0.1]">
                {LEGAL_PAGES.map((page) => {
                  const isCurrent = page.kind === kind;
                  return (
                    <li key={page.kind}>
                      <Link
                        href={page.href}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`inline-flex items-center min-h-[38px] px-4 py-2 rounded-full transition-all ${
                          isCurrent
                            ? "bg-[#0D0E10] text-white shadow-sm"
                            : "text-[#68687a] hover:text-[#0D0E10] hover:bg-black/[0.05]"
                        }`}
                      >
                        {page.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </div>
      </div>

      {/* Main Content Two-Column Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Desktop Sticky Table of Contents with Violet Signal Line */}
          {toc.length > 0 && (
            <aside
              aria-label="On this page"
              className="hidden lg:block lg:col-span-4 lg:sticky lg:top-28 self-start"
            >
              <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#68687a] mb-4">
                On this page
              </p>
              <div className="relative pl-6">
                {/* Base Rail */}
                <div
                  aria-hidden="true"
                  className="absolute left-1 top-1.5 bottom-1.5 w-[2px] rounded-full bg-black/10"
                />
                {/* Signal Progress Line */}
                <div
                  aria-hidden="true"
                  className="absolute left-1 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[#0D0E10] origin-top transition-transform duration-150"
                  style={{ transform: `scaleY(${progress})` }}
                />
                {/* Moving Tracker Dot */}
                <div
                  aria-hidden="true"
                  className="absolute left-[5px] w-2 h-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0D0E10]"
                  style={{ top: `calc(6px + ${progress} * (100% - 12px))` }}
                />

                <ol className="space-y-0.5">
                  {toc.map((item, idx) => {
                    const isCur = idx === activeIndex;
                    const isPast = idx < activeIndex;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => scrollToHeading(e, item.id)}
                          aria-current={isCur ? "location" : undefined}
                          className={`group relative flex items-baseline gap-3 px-2.5 py-2 -ml-2.5 rounded-xl text-sm transition-all ${
                            isCur
                              ? "text-[#0D0E10] font-semibold"
                              : isPast
                              ? "text-[#0D0E10]/75 hover:bg-black/[0.04]"
                              : "text-[#68687a] hover:text-[#0D0E10] hover:bg-black/[0.04] hover:translate-x-1"
                          }`}
                        >
                          {isCur && (
                            <span
                              aria-hidden="true"
                              className="absolute -left-[19px] top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#703fed] ring-2 ring-[#0D0E10]"
                            />
                          )}
                          <span className="font-mono text-[11px] text-[#68687a]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span className="leading-snug">{item.heading}</span>
                        </a>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </aside>
          )}

          {/* Body Column */}
          <div ref={bodyRef} className="lg:col-span-8 max-w-[760px] min-w-0">
            {/* Mobile / Tablet Sticky Collapsible TOC */}
            {toc.length > 0 && (
              <details
                open={foldOpen}
                onToggle={(e) => setFoldOpen(e.currentTarget.open)}
                className="lg:hidden sticky top-20 z-20 mb-8 rounded-2xl bg-[#ECECEB]/90 backdrop-blur-md border border-black/10 shadow-[0_16px_30px_-24px_rgba(0,0,0,0.4)] overflow-hidden"
              >
                <summary className="flex items-center gap-2.5 px-4 py-3.5 cursor-pointer list-none font-mono text-[11px] uppercase tracking-[0.1em]">
                  <span className="font-semibold text-[#0D0E10]">
                    On this page
                  </span>
                  <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#703fed] text-white text-[11px]">
                    {toc.length}
                  </span>
                  <span className="flex-1 min-w-0 truncate normal-case tracking-normal text-[#68687a] font-sans text-xs">
                    {toc[activeIndex]?.heading || ""}
                  </span>
                  <span className="font-mono text-sm text-[#0D0E10]">
                    {foldOpen ? "−" : "+"}
                  </span>
                </summary>
                <div className="px-4 pb-4 border-t border-black/[0.08] max-h-[55vh] overflow-y-auto">
                  <ol className="pt-2 space-y-1">
                    {toc.map((item, idx) => {
                      const isCur = idx === activeIndex;
                      return (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => scrollToHeading(e, item.id)}
                            className={`flex items-baseline gap-2.5 min-h-[40px] py-2.5 px-2.5 rounded-lg text-sm ${
                              isCur
                                ? "bg-[#703fed]/12 text-[#0D0E10] font-semibold"
                                : "text-[#454652]"
                            }`}
                          >
                            <span className="font-mono text-[11px] text-[#703fed]">
                              {String(idx + 1).padStart(2, "0")}
                            </span>
                            <span>{item.heading}</span>
                          </a>
                        </li>
                      );
                    })}
                  </ol>
                </div>
                {/* Progress Strip along bottom of fold */}
                <div
                  aria-hidden="true"
                  className="h-[3px] w-full bg-[#703fed] origin-left transition-transform duration-150"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </details>
            )}

            {/* Legal Document Sections */}
            <div className="space-y-2">
              {sections.map((section) => (
                <article
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-28"
                >
                  <MarkdownSection markdown={section.markdown} />
                </article>
              ))}
            </div>

            {/* Bottom Dark Questions Card */}
            <aside
              aria-label="Questions"
              className="relative mt-14 p-7 sm:p-8 rounded-3xl bg-[#0D0E10] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-6 overflow-hidden"
            >
              {/* Concentric ambient KODE violet rings */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 top-1/2 -translate-y-1/2 w-56 h-56 rounded-full border border-[#703fed]/30"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 top-1/2 -translate-y-1/2 w-80 h-80 rounded-full border border-[#703fed]/15"
              />

              <div className="relative z-10 space-y-2 max-w-md">
                <p className="text-2xl sm:text-3xl font-black font-heading tracking-[-0.03em] text-white">
                  Questions?
                </p>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  Write to us and a real person at KODE Productions will answer,
                  usually within one working day.
                </p>
                <a
                  href="mailto:hello@kodeproductions.in"
                  className="inline-block text-xs font-mono text-[#bfaeff] hover:underline underline-offset-4 break-all"
                >
                  hello@kodeproductions.in
                </a>
              </div>

              <a
                href="mailto:hello@kodeproductions.in"
                className="relative z-10 inline-flex items-center justify-center gap-3 pl-5 pr-2.5 py-2.5 min-h-[48px] rounded-full bg-[#703fed] hover:bg-white text-white hover:text-[#0D0E10] font-semibold text-sm transition-colors shrink-0 shadow-[0_12px_28px_-10px_rgba(112,63,237,0.75)]"
              >
                <span>Email us</span>
                <span className="w-8 h-8 rounded-full bg-[#0D0E10] text-[#bfaeff] flex items-center justify-center">
                  <Mail className="w-4 h-4" />
                </span>
              </a>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
