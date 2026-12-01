import React from "react";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowUpRight,
  Share2,
  CheckCircle2,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Breadcrumbs from "@/components/Breadcrumbs";
import { BlogPostSchema } from "@/components/JsonLd";
import { blogPosts, BlogPost } from "@/data/blogData";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };

  return {
    title: `${post.title} | KODE Productions Insights`,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: [{ url: post.coverImage, alt: post.title }],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post: BlogPost | undefined = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((p) => p.id !== post.id)
    .slice(0, 2);

  const articleUrl = `https://kodeproductions.in/blog/${post.slug}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${post.title} — Read more: ${articleUrl}`
  )}`;
  const linkedInShareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
    articleUrl
  )}`;

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      <BlogPostSchema
        title={post.title}
        headline={post.headline}
        description={post.excerpt}
        datePublished={post.publishedAt}
        image={post.coverImage}
        author={post.author.name}
        url={articleUrl}
      />

      {/* Header */}
      <article className="pt-36 pb-20 sm:pt-44 sm:pb-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <Breadcrumbs
            items={[
              { label: "Insights", href: "/blog" },
              { label: post.title },
            ]}
          />

          <div className="space-y-4 pt-2">
            <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-zinc-400">
              <span className="px-3 py-1 rounded-full bg-[#703fed]/20 text-[#bfaeff] border border-[#703fed]/40 font-bold uppercase">
                {post.category}
              </span>
              <span className="flex items-center">
                <Calendar className="w-3.5 h-3.5 mr-1 text-[#703fed]" />
                {post.publishedAt}
              </span>
              <span>&bull;</span>
              <span className="flex items-center">
                <Clock className="w-3.5 h-3.5 mr-1 text-[#703fed]" />
                {post.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black font-heading tracking-tight text-white leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed italic">
              {post.headline}
            </p>

            {/* Author Card */}
            <div className="pt-4 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center space-x-3">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#703fed] shrink-0">
                  <Image
                    src={post.author.image}
                    alt={post.author.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{post.author.name}</p>
                  <p className="text-xs text-zinc-400">{post.author.role}</p>
                </div>
              </div>

              {/* Social Share Buttons */}
              <div className="flex items-center space-x-2">
                <span className="text-xs font-mono text-zinc-500 hidden sm:inline mr-1">
                  Share:
                </span>
                <a
                  href={whatsappShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2.5 rounded-full bg-[#25D366]/20 text-[#25D366] hover:bg-[#25D366] hover:text-black transition-colors"
                  aria-label="Share on WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={linkedInShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center p-2.5 rounded-full bg-white/[0.05] text-zinc-300 hover:text-white hover:bg-[#703fed] transition-colors"
                  aria-label="Share on LinkedIn"
                >
                  <Share2 className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Main Cover Image */}
          <div className="relative aspect-[16/9] w-full rounded-3xl overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Article Body Content */}
          <div className="space-y-10 pt-6 text-zinc-300 leading-relaxed text-sm sm:text-base">
            {post.content.map((sec, idx) => (
              <section key={idx} className="space-y-4">
                {sec.sectionHeading && (
                  <h2 className="text-2xl sm:text-3xl font-bold font-heading text-white pt-4">
                    {sec.sectionHeading}
                  </h2>
                )}

                {sec.paragraphs.map((p, pIdx) => (
                  <p key={pIdx} className="leading-relaxed text-zinc-300">
                    {p}
                  </p>
                ))}

                {sec.quote && (
                  <blockquote className="my-6 p-6 rounded-2xl bg-white/[0.03] border-l-4 border-[#703fed] italic text-zinc-200 text-base sm:text-lg">
                    &ldquo;{sec.quote}&rdquo;
                  </blockquote>
                )}

                {sec.keyTakeaway && (
                  <div className="my-6 p-6 rounded-2xl bg-gradient-to-r from-[#171433] to-[#0f0f1e] border border-[#703fed]/40 space-y-2">
                    <div className="flex items-center space-x-2 text-[#bfaeff] text-xs font-mono font-bold uppercase tracking-wider">
                      <Sparkles className="w-4 h-4 text-[#703fed]" />
                      <span>Executive Key Takeaway</span>
                    </div>
                    <p className="text-sm font-semibold text-white leading-relaxed">
                      {sec.keyTakeaway}
                    </p>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-8 border-t border-white/[0.08] flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-zinc-500 mr-2">Keywords & Topics:</span>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-zinc-400 font-mono"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Conversion CTA Box inside Article */}
          <div className="p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#1b1738] to-[#0e0e1e] border border-[#703fed]/40 text-center space-y-4 shadow-[0_20px_50px_rgba(112,63,237,0.2)]">
            <span className="text-xs uppercase tracking-widest text-[#bfaeff] font-mono font-bold">
              Elevate Your Property
            </span>
            <h3 className="text-2xl sm:text-3xl font-black font-heading text-white">
              Ready to Upgrade Your Visuals & Marketing Funnel?
            </h3>
            <p className="text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto leading-relaxed">
              Book a creative discovery session with KODE Productions to discuss your resort, cafe, or property production requirements.
            </p>
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#703fed] hover:bg-[#8352ff] text-white font-bold text-xs sm:text-sm shadow-[0_0_20px_rgba(112,63,237,0.5)] transition-all"
              >
                Start a Project Discussion
                <ArrowUpRight className="w-4 h-4 ml-1.5 shrink-0" />
              </a>
              <a
                href="https://wa.me/919746304568?text=Hello%20KODE%20Productions!%20I%20read%20your%20article%20and%20would%20like%20to%20discuss%20a%20campaign."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-black font-bold text-xs sm:text-sm transition-all shadow-[0_4px_15px_rgba(37,211,102,0.3)] flex items-center justify-center"
              >
                <MessageCircle className="w-4 h-4 mr-1.5" />
                Chat on WhatsApp
              </a>
            </div>
          </div>

          {/* Related Articles */}
          {relatedPosts.length > 0 && (
            <div className="pt-12 border-t border-white/[0.08] space-y-6">
              <h3 className="text-xl font-bold font-heading text-white">
                Related Articles & Insights
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {relatedPosts.map((rel) => (
                  <a
                    key={rel.id}
                    href={`/blog/${rel.slug}`}
                    className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-[#703fed]/50 transition-all space-y-2 group"
                  >
                    <span className="text-[11px] font-mono text-[#bfaeff] uppercase">
                      {rel.category}
                    </span>
                    <h4 className="text-sm font-bold font-heading text-white group-hover:text-[#bfaeff] transition-colors leading-snug">
                      {rel.title}
                    </h4>
                    <p className="text-xs text-zinc-400 line-clamp-2">{rel.excerpt}</p>
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </article>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

