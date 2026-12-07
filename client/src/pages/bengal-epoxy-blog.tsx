import { ArrowLeft, ArrowRight, BookOpen, MessageCircle } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { buildBreadcrumbSchema, useRouteSeo } from "@/lib/seo";
import { blogPosts, featuredBlogPost } from "./bengal-epoxy-blog-data";

export default function BengalEpoxyBlogHome() {
  const [, setLocation] = useLocation();

  useRouteSeo({
    title: "Bengal Epoxy Blog | Epoxy Flooring Guides & Cost Insights",
    description:
      "Practical guides on metallic vs solid epoxy, Kolkata home floor upgrades, Haldia industrial epoxy coatings, and real before-and-after epoxy floor transformations.",
    canonicalPath: "/blog",
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@graph": [
        buildBreadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
        ]),
        {
          "@type": "Blog",
          name: "Bengal Epoxy Blog",
          url: "https://bengalepoxy.com/blog",
          isPartOf: { "@id": "https://bengalepoxy.com/#website" },
          about: { "@id": "https://bengalepoxy.com/#brand" },
          publisher: { "@id": "https://bengalepoxy.com/#organization" },
        },
      ],
    },
  });

  return (
    <div className="min-h-screen bg-[#110d0a] text-[#f7efe7]">
      <div className="border-b border-white/10 bg-[#120d09]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              setLocation("/");
            }}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition hover:border-orange-400/40 hover:bg-white/10"
            data-testid="button-blog-home-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </a>
          <div
            className="rounded-full border border-orange-400/25 bg-orange-500/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.24em] text-orange-200"
            data-testid="text-blog-home-nav-label"
          >
            Blog & Articles
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_30%,rgba(249,115,22,0.12),transparent_28%),radial-gradient(circle_at_20%_80%,rgba(20,184,166,0.08),transparent_24%)]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:60px_60px]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_.95fr] lg:items-center lg:py-20">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-orange-300" data-testid="text-blog-home-eyebrow">
              <span className="h-px w-10 bg-orange-400" />
              Latest from Bengal Epoxy
            </div>
            <h1 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[0.95] text-white sm:text-6xl" data-testid="text-blog-home-title">
              Stories, guides, and flooring ideas built around Bengal homes.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-white/70 sm:text-base" data-testid="text-blog-home-subtitle">
              Read practical articles on epoxy finishes, home upgrades, industrial flooring, and design choices — all styled to match the same premium, grounded Bengal Epoxy voice.
            </p>
            <div className="mt-2 text-sm italic text-teal-300/85" data-testid="text-blog-home-bengali-line">
              বাংলার ঘরে ঘরে এখন আরও স্মার্ট, ঝকঝকে, টেকসই মেঝের গল্প।
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                asChild
                className="be-shimmer h-11 rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] px-6 text-white shadow-[0_14px_36px_rgba(249,115,22,0.28)] transition hover:border-orange-600 hover:brightness-105"
                data-testid="button-blog-home-read-featured"
              >
                <a
                  href={`/blog/${featuredBlogPost.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation(`/blog/${featuredBlogPost.slug}`);
                  }}
                >
                  Read featured blog
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
              <a
                href="#blog-home-posts"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("blog-home-posts")?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                }}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/6 px-6 text-sm font-semibold text-white transition hover:border-teal-300/50 hover:bg-white/10"
                data-testid="button-blog-home-view-posts"
              >
                View all blogs
                <BookOpen className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="relative h-[430px] sm:h-[520px]" data-testid="card-blog-home-hero-visual">
            <div className="absolute right-0 top-0 h-[340px] w-[88%] overflow-hidden rounded-[2rem] border border-white/10 bg-[#1b1410] shadow-[0_28px_80px_rgba(0,0,0,0.28)] sm:h-[420px]">
              <img
                src={featuredBlogPost.image}
                alt={featuredBlogPost.imageAlt ?? featuredBlogPost.title}
                className="h-full w-full object-cover"
                data-testid="img-blog-home-featured"
                decoding="async"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(12,10,9,0.48)_0%,transparent_60%,rgba(249,115,22,0.24)_100%)]" />
            </div>

            <Card className="absolute bottom-8 left-0 w-[220px] rounded-3xl border-white/15 bg-[#241912]/80 p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl" data-testid="card-blog-home-stat">
              <div className="font-display text-4xl font-semibold text-orange-300" data-testid="text-blog-home-stat-value">
                {featuredBlogPost.statValue}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-white/55" data-testid="text-blog-home-stat-label">
                {featuredBlogPost.statLabel}
              </div>
            </Card>

          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20">
        <Card className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#1b1410]/70 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-sm" data-testid="card-blog-home-featured-post">
          <div className="border-b border-white/8 bg-[linear-gradient(135deg,rgba(249,115,22,0.12),rgba(20,184,166,0.06))] px-6 py-7 sm:px-8" data-testid="section-blog-home-featured-header">
            <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]" data-testid="list-blog-home-featured-meta">
              <span className="rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 text-orange-200" data-testid="text-blog-home-featured-category">
                {featuredBlogPost.category}
              </span>
              <span className="rounded-full border border-teal-400/25 bg-teal-500/10 px-3 py-1 text-teal-200" data-testid="text-blog-home-featured-tag">
                {featuredBlogPost.tag}
              </span>
              <span className="text-white/45" data-testid="text-blog-home-featured-date">
                {featuredBlogPost.date}
              </span>
            </div>
            <h2 className="mt-4 max-w-4xl font-display text-3xl font-semibold leading-tight text-white sm:text-4xl" data-testid="text-blog-home-featured-title">
              {featuredBlogPost.title}
            </h2>
          </div>
          <div className="grid gap-8 px-6 py-7 sm:px-8 lg:grid-cols-[1.1fr_.9fr] lg:items-start">
            <div>
              <p className="text-base leading-8 text-white/75" data-testid="text-blog-home-featured-excerpt">
                {featuredBlogPost.excerpt}
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button
                  asChild
                  className="be-shimmer h-11 rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] px-6 text-white shadow-[0_14px_36px_rgba(249,115,22,0.24)] transition hover:border-orange-600 hover:brightness-105"
                  data-testid="button-blog-home-open-featured"
                >
                  <a
                    href={`/blog/${featuredBlogPost.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setLocation(`/blog/${featuredBlogPost.slug}`);
                    }}
                  >
                    Read blog
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </Button>
                <a
                  href="https://wa.me/919732990333?text=Hi%20Bengal%20Epoxy,%20I%20read%20your%20blog%20and%20want%20to%20know%20more."
                  target="_blank"
                  rel="noreferrer"
                  data-testid="link-blog-home-featured-whatsapp"
                >
                  <Button variant="secondary" className="h-11 rounded-full bg-white/8 px-6 text-white hover:bg-white/12" data-testid="button-blog-home-featured-whatsapp">
                    <MessageCircle className="h-4 w-4" />
                    Ask about this topic
                  </Button>
                </a>
              </div>
            </div>
            <div className="grid gap-3 text-sm text-white/65" data-testid="list-blog-home-featured-highlights">
              {[
                "Story-led article with Kolkata homeowner context",
                "Practical value points on durability, maintenance, and finish impact",
                "Bengal-first tone with premium editorial styling",
              ].map((item, index) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-4" data-testid={`card-blog-home-featured-highlight-${index}`}>
                  {item}
                </div>
              ))}
            </div>
          </div>
        </Card>

        <div className="mt-12" id="blog-home-posts">
          <div className="flex items-center gap-4" data-testid="section-blog-home-posts-label">
            <div className="h-px flex-1 bg-white/10" />
            <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-white/40" data-testid="text-blog-home-posts-label">
              More insights
            </div>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            {blogPosts
              .filter((post) => post.slug !== featuredBlogPost.slug)
              .map((post, index) => (
                <Card
                key={post.slug}
                className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#1b1410]/72 p-0 text-white shadow-[0_20px_60px_rgba(0,0,0,0.16)] transition hover:-translate-y-1 hover:border-orange-400/30"
                data-testid={`card-blog-home-post-${index}`}
              >
                <img
                  src={post.image}
                  alt={post.imageAlt ?? post.title}
                  className="h-52 w-full object-cover"
                  data-testid={`img-blog-home-post-${index}`}
                  loading="lazy"
                  decoding="async"
                />
                <div className="p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-300" data-testid={`text-blog-home-post-${index}-category`}>
                    {post.category}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-semibold leading-tight text-white" data-testid={`text-blog-home-post-${index}-title`}>
                    {post.shortTitle}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/65" data-testid={`text-blog-home-post-${index}-excerpt`}>
                    {post.excerpt}
                  </p>
                  <a
                    href={`/blog/${post.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      setLocation(`/blog/${post.slug}`);
                    }}
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-orange-300 transition hover:text-orange-200"
                    data-testid={`button-blog-home-post-${index}`}
                  >
                    Read article
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
