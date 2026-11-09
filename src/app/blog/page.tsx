"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Calendar, Clock, BookOpen, Tag } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Breadcrumbs from "@/components/Breadcrumbs";
import { blogPosts, BlogPost } from "@/data/blogData";

export default function BlogListingPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = [
    "All",
    "Resort Marketing",
    "Hospitality Production",
    "Performance Marketing",
    "Culinary & Cafe",
    "Creative Strategy",
  ];

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((p) => p.category === selectedCategory);

  const featuredPost = blogPosts[0];

  return (
    <div className="min-h-screen bg-[#07070d] text-white selection:bg-[#703fed] selection:text-white">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-36 pb-16 sm:pt-44 sm:pb-20 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-3/4 h-80 bg-[#703fed]/15 blur-[140px] pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <Breadcrumbs items={[{ label: "Insights & Journal", href: "/blog" }]} />

          <div className="text-center max-w-3xl mx-auto space-y-4 pt-4">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#703fed] animate-pulse" />
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#bfaeff]">
                HOSPITALITY MARKETING & PRODUCTION JOURNAL
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-black font-heading tracking-tight text-white leading-tight">
              Insights. Strategy. <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-[#d3c2ff] to-[#703fed]">
                Creative Authority.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              Actionable guides, production case notes, and growth marketing breakdowns for resorts, luxury properties, and hospitality innovators.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Article Hero Card */}
      {featuredPost && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="relative rounded-3xl overflow-hidden bg-[#0c0c17] border border-white/[0.08] grid grid-cols-1 lg:grid-cols-12 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
            <div className="relative lg:col-span-7 min-h-[320px] lg:min-h-[440px] overflow-hidden">
              <Image
                src={featuredPost.coverImage}
                alt={featuredPost.title}
                fill
                sizes="(max-width: 1024px) 100vw, 60vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c17] via-transparent to-transparent lg:hidden" />
              <div className="absolute top-4 left-4 z-10">
                <span className="text-xs font-mono uppercase tracking-wider font-semibold px-3 py-1 rounded-full bg-[#703fed] text-white shadow-[0_0_15px_rgba(112,63,237,0.5)]">
                  Featured Insight
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div className="flex items-center space-x-3 text-xs text-zinc-400 font-mono">
                  <span className="text-[#bfaeff]">{featuredPost.category}</span>
                  <span>&bull;</span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    {featuredPost.readTime}
                  </span>
                </div>

                <a href={`/blog/${featuredPost.slug}`} className="block group-hover:text-[#bfaeff] transition-colors">
                  <h2 className="text-2xl sm:text-3xl font-black font-heading text-white leading-tight">
                    {featuredPost.title}
                  </h2>
                </a>

                <p className="text-xs sm:text-sm text-zinc-300 line-clamp-3 leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="relative w-8 h-8 rounded-full overflow-hidden border border-white/20">
                    <Image
                      src={featuredPost.author.image}
                      alt={featuredPost.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{featuredPost.author.name}</p>
                    <p className="text-[10px] text-zinc-400">{featuredPost.publishedAt}</p>
                  </div>
                </div>

                <a
                  href={`/blog/${featuredPost.slug}`}
                  className="inline-flex items-center text-xs font-semibold text-[#703fed] group-hover:text-white transition-colors"
                >
                  Read Article
                  <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Category Filter Pills */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
        <div className="flex items-center justify-start sm:justify-center overflow-x-auto pb-4 no-scrollbar">
          <div className="flex items-center space-x-2 p-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] backdrop-blur-md">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-[#703fed] text-white shadow-[0_0_15px_rgba(112,63,237,0.5)]"
                    : "text-zinc-400 hover:text-white hover:bg-white/[0.05]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <article
              key={post.id}
              className="group rounded-3xl overflow-hidden bg-[#0c0c18] border border-white/[0.08] hover:border-[#703fed]/50 transition-all duration-300 flex flex-col justify-between hover:shadow-[0_15px_40px_rgba(112,63,237,0.15)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#07070d]">
                <Image
                  src={post.coverImage}
                  alt={post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0c18] via-transparent to-transparent" />
                <div className="absolute top-4 left-4 z-10">
                  <span className="text-[11px] font-mono uppercase px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[#bfaeff] border border-white/10">
                    {post.category}
                  </span>
                </div>
              </div>

              <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs text-zinc-500 font-mono">
                    <span className="flex items-center">
                      <Clock className="w-3 h-3 mr-1" />
                      {post.readTime}
                    </span>
                    <span>{post.publishedAt}</span>
                  </div>

                  <a href={`/blog/${post.slug}`}>
                    <h3 className="text-lg font-bold font-heading text-white group-hover:text-[#bfaeff] transition-colors leading-snug">
                      {post.title}
                    </h3>
                  </a>

                  <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between">
                  <span className="text-xs text-zinc-500 font-mono">{post.author.name}</span>
                  <a
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center text-xs font-semibold text-[#703fed] group-hover:text-white transition-colors"
                  >
                    Read
                    <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <FloatingWhatsApp />
      <Footer />
    </div>
  );
}

