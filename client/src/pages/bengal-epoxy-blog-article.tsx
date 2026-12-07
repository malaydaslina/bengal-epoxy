import { ArrowLeft, ArrowRight, MessageCircle } from "lucide-react";
import { useLocation, useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { buildBreadcrumbSchema, useRouteSeo } from "@/lib/seo";
import NotFound from "@/pages/not-found";
import { blogPosts } from "./bengal-epoxy-blog-data";

export default function BengalEpoxyBlogArticle() {
  const [, params] = useRoute("/blog/:slug");
  const [, setLocation] = useLocation();
  const post = blogPosts.find((item) => item.slug === params?.slug);

  useRouteSeo({
    title: post ? `${post.shortTitle} | Bengal Epoxy` : "Bengal Epoxy Blog",
    description:
      post?.excerpt ??
      "Practical epoxy flooring guides, residential vs industrial comparisons, and real transformations in Kolkata & West Bengal.",
    canonicalPath: post ? `/blog/${post.slug}` : "/blog",
    ogType: post ? "article" : "website",
    jsonLd: post
      ? {
          "@context": "https://schema.org",
          "@graph": [
            buildBreadcrumbSchema([
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.shortTitle, path: `/blog/${post.slug}` },
            ]),
            {
              "@type": "BlogPosting",
              headline: post.title,
              description: post.excerpt,
              mainEntityOfPage: `https://bengalepoxy.com/blog/${post.slug}`,
              isPartOf: { "@id": "https://bengalepoxy.com/#website" },
              about: { "@id": "https://bengalepoxy.com/#brand" },
              author: { "@id": "https://bengalepoxy.com/#organization" },
              publisher: { "@id": "https://bengalepoxy.com/#organization" },
            },
          ],
        }
      : undefined,
  });

  if (!post) {
    return <NotFound />;
  }

  return (
    <div className="min-h-screen bg-[#110d0a] text-[#f7efe7]">
      <div className="border-b border-white/10 bg-[#120d09]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              setLocation("/blog");
            }}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 text-sm font-semibold text-white transition hover:border-orange-400/40 hover:bg-white/10"
            data-testid="button-blog-article-back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to blog home
          </a>
          <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-orange-200/80" data-testid="text-blog-article-label">
            {post.readingTime}
          </div>
        </div>
      </div>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(249,115,22,0.14),transparent_26%),radial-gradient(circle_at_18%_80%,rgba(20,184,166,0.08),transparent_20%)]" />
        <div className="absolute inset-0 opacity-[0.05] [background-image:linear-gradient(rgba(255,255,255,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.18)_1px,transparent_1px)] [background-size:60px_60px]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1fr_.95fr] lg:items-center lg:py-20">
          <div>
            <div className="inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-orange-300" data-testid="text-blog-article-eyebrow">
              <span className="h-px w-10 bg-orange-400" />
              {post.heroLabel}
            </div>
            <div className="mt-5 flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.18em]" data-testid="list-blog-article-meta">
              <span className="rounded-full border border-orange-400/30 bg-orange-500/15 px-3 py-1 text-orange-200" data-testid="text-blog-article-category">
                {post.category}
              </span>
              <span className="rounded-full border border-teal-400/25 bg-teal-500/10 px-3 py-1 text-teal-200" data-testid="text-blog-article-tag">
                {post.tag}
              </span>
              <span className="text-white/45" data-testid="text-blog-article-date">
                {post.date}
              </span>
            </div>
            <h1 className="mt-5 max-w-4xl font-display text-5xl font-semibold leading-[0.95] text-white sm:text-6xl" data-testid="text-blog-article-title">
              {post.title}
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-8 text-white/70 sm:text-base" data-testid="text-blog-article-subtitle">
              {post.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919732990333?text=Hi%20Bengal%20Epoxy,%20I%20read%20your%20article%20and%20want%20help%20with%20my%20floor."
                target="_blank"
                rel="noreferrer"
                data-testid="link-blog-article-whatsapp"
              >
                <Button className="be-shimmer h-11 rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] px-6 text-white shadow-[0_14px_36px_rgba(249,115,22,0.28)] transition hover:border-orange-600 hover:brightness-105" data-testid="button-blog-article-whatsapp">
                  <MessageCircle className="h-4 w-4" />
                  Discuss this with us
                </Button>
              </a>
              <Button
                asChild
                variant="secondary"
                className="h-11 rounded-full bg-white/8 px-6 text-white hover:bg-white/12"
                data-testid="button-blog-article-catalogue"
              >
                <a
                  href="/catalogue"
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation("/catalogue");
                  }}
                >
                  View catalogue
                  <ArrowRight className="h-4 w-4" />
                </a>
              </Button>
            </div>
          </div>

          <div className="relative h-[430px] sm:h-[520px]" data-testid="card-blog-article-hero-visual">
            <div className="absolute right-0 top-0 h-[340px] w-[88%] overflow-hidden rounded-[2rem] border border-white/10 bg-[#1b1410] shadow-[0_28px_80px_rgba(0,0,0,0.28)] sm:h-[420px]">
              <img
                src={post.image}
                alt={post.imageAlt ?? post.title}
                className="h-full w-full object-cover"
                data-testid="img-blog-article-hero"
                decoding="async"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(12,10,9,0.48)_0%,transparent_60%,rgba(249,115,22,0.24)_100%)]" />
            </div>

            <Card className="absolute bottom-8 left-0 w-[220px] rounded-3xl border-white/15 bg-[#241912]/80 p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl" data-testid="card-blog-article-stat">
              <div className="font-display text-4xl font-semibold text-orange-300" data-testid="text-blog-article-stat-value">
                {post.statValue}
              </div>
              <div className="mt-2 text-xs uppercase tracking-[0.18em] text-white/55" data-testid="text-blog-article-stat-label">
                {post.statLabel}
              </div>
            </Card>

            <Card className="absolute right-0 top-8 w-[240px] rounded-3xl border-white/15 bg-[#241912]/82 p-5 text-white shadow-[0_20px_60px_rgba(0,0,0,0.22)] backdrop-blur-xl" data-testid="card-blog-article-trend">
              <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-300" data-testid="text-blog-article-trend-title">
                {post.trendLabel}
              </div>
              <div className="mt-2 text-sm leading-7 text-white/75" data-testid="text-blog-article-trend-body">
                {post.trendText}
              </div>
            </Card>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-5xl px-4 pb-16 sm:px-6 sm:pb-20">
        <Card className="overflow-hidden rounded-[2rem] border border-white/10 bg-[#1b1410]/74 shadow-[0_24px_80px_rgba(0,0,0,0.18)] backdrop-blur-sm" data-testid="card-blog-article-body">
          <div className="border-b border-white/8 bg-[linear-gradient(135deg,rgba(249,115,22,0.12),rgba(20,184,166,0.06))] px-6 py-7 sm:px-8" data-testid="section-blog-article-header">
            <div className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl" data-testid="text-blog-article-header-title">
              {post.shortTitle}
            </div>
          </div>

          <div className="px-6 py-8 sm:px-8 sm:py-10">
            <div className="space-y-6">
              {post.intro.map((paragraph, index) => (
                <p className="text-base leading-8 text-white/80" key={index} data-testid={`text-blog-article-intro-${index}`}>
                  {paragraph}
                </p>
              ))}
            </div>

            {post.introDialogue ? (
              <div className="mt-6 rounded-r-2xl border-l-4 border-teal-400 bg-teal-500/8 px-5 py-4 text-sm italic leading-7 text-white/72" data-testid="text-blog-article-dialogue">
                {post.introDialogue}
              </div>
            ) : null}

            {post.sections.map((section, index) => (
              <section className="mt-10" key={section.heading} data-testid={`section-blog-article-${index}`}>
                <h2 className="flex items-center gap-3 font-display text-2xl font-semibold text-white sm:text-[2rem]" data-testid={`text-blog-article-section-${index}-heading`}>
                  <span className="h-8 w-1 rounded-full bg-orange-400" />
                  {section.heading}
                </h2>

                {section.paragraphs?.map((paragraph, paragraphIndex) => (
                  <p className="mt-5 text-[15px] leading-8 text-white/72" key={paragraphIndex} data-testid={`text-blog-article-section-${index}-paragraph-${paragraphIndex}`}>
                    {paragraph}
                  </p>
                ))}

                {section.quotes?.length ? (
                  <div className="mt-5 rounded-[1.5rem] border border-[#c9a84c]/25 bg-[#c9a84c]/8 p-5" data-testid={`card-blog-article-section-${index}-quotes`}>
                    <div className="grid gap-3">
                      {section.quotes.map((quote, quoteIndex) => (
                        <div className="text-sm leading-7 text-white/75" key={quoteIndex} data-testid={`text-blog-article-section-${index}-quote-${quoteIndex}`}>
                          “{quote}”
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}

                {section.stats?.length ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2" data-testid={`grid-blog-article-section-${index}-stats`}>
                    {section.stats.map((stat, statIndex) => (
                      <div className="rounded-[1.5rem] border border-white/10 bg-black/20 p-5" key={statIndex} data-testid={`card-blog-article-section-${index}-stat-${statIndex}`}>
                        <div className="font-display text-3xl font-semibold text-orange-300" data-testid={`text-blog-article-section-${index}-stat-${statIndex}-value`}>
                          {stat.value}
                        </div>
                        <div className="mt-2 text-xs uppercase tracking-[0.16em] text-white/45" data-testid={`text-blog-article-section-${index}-stat-${statIndex}-label`}>
                          {stat.label}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                {section.cards?.length ? (
                  <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-testid={`grid-blog-article-section-${index}-cards`}>
                    {section.cards.map((card, cardIndex) => (
                      <div className="rounded-[1.5rem] border border-orange-400/18 bg-orange-500/8 p-5 text-center" key={cardIndex} data-testid={`card-blog-article-section-${index}-card-${cardIndex}`}>
                        <div className="text-2xl" data-testid={`text-blog-article-section-${index}-card-${cardIndex}-icon`}>
                          {card.icon}
                        </div>
                        <div className="mt-3 text-sm leading-7 text-white/75" data-testid={`text-blog-article-section-${index}-card-${cardIndex}-text`}>
                          {card.text}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}

                {section.pills?.length ? (
                  <div className="mt-5 flex flex-wrap gap-3" data-testid={`list-blog-article-section-${index}-pills`}>
                    {section.pills.map((pill, pillIndex) => (
                      <span className="rounded-full border border-teal-400/25 bg-teal-500/10 px-4 py-2 text-sm text-teal-200" key={pillIndex} data-testid={`text-blog-article-section-${index}-pill-${pillIndex}`}>
                        {pill}
                      </span>
                    ))}
                  </div>
                ) : null}

                {section.mission ? (
                  <div className="mt-5 rounded-[1.75rem] border border-orange-400/25 bg-[linear-gradient(135deg,rgba(249,115,22,0.12),rgba(20,184,166,0.08))] px-6 py-6" data-testid={`card-blog-article-section-${index}-mission`}>
                    <div className="font-display text-2xl font-medium italic leading-9 text-white" data-testid={`text-blog-article-section-${index}-mission-text`}>
                      {section.mission}
                    </div>
                    <div className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-orange-300" data-testid={`text-blog-article-section-${index}-mission-label`}>
                      Bengal Epoxy Mission Statement
                    </div>
                  </div>
                ) : null}

                {section.tags?.length ? (
                  <div className="mt-5 flex flex-wrap gap-3" data-testid={`list-blog-article-section-${index}-tags`}>
                    {section.tags.map((tag, tagIndex) => (
                      <span className="rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/60" key={tagIndex} data-testid={`text-blog-article-section-${index}-tag-${tagIndex}`}>
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}

            <div className="mt-10 rounded-[1.75rem] border-t-4 border-orange-400 bg-white/[0.03] px-6 py-8 text-center" data-testid="card-blog-article-final-thought">
              <p className="font-display text-3xl font-medium italic leading-10 text-white" data-testid="text-blog-article-final-thought">
                {post.finalThought}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-5 border-t border-orange-400/18 bg-[linear-gradient(135deg,rgba(249,115,22,0.12),rgba(20,184,166,0.08))] px-6 py-7 sm:px-8 lg:flex-row lg:items-center lg:justify-between" data-testid="section-blog-article-footer">
            <div>
              <div className="font-display text-3xl font-semibold text-white" data-testid="text-blog-article-footer-title">
                Ready to upgrade your floor?
              </div>
              <div className="mt-2 text-sm text-white/65" data-testid="text-blog-article-footer-body">
                Get a free consultation and we will help you choose the right finish, budget range, and surface system.
              </div>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="https://wa.me/919732990333?text=Hi%20Bengal%20Epoxy,%20I%20want%20a%20free%20consultation%20after%20reading%20your%20blog."
                target="_blank"
                rel="noreferrer"
                data-testid="link-blog-article-footer-whatsapp"
              >
                <Button className="be-shimmer h-11 rounded-full border border-orange-500/70 bg-linear-to-r from-[#ff7a1a] via-[#ff6b1a] to-[#ff8c2f] px-6 text-white shadow-[0_14px_36px_rgba(249,115,22,0.22)] transition hover:border-orange-600 hover:brightness-105" data-testid="button-blog-article-footer-whatsapp">
                  WhatsApp us
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </a>
              <Button
                asChild
                variant="secondary"
                className="h-11 rounded-full bg-white/8 px-6 text-white hover:bg-white/12"
                data-testid="button-blog-article-footer-more"
              >
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    setLocation("/blog");
                  }}
                >
                  More articles
                </a>
              </Button>
            </div>
          </div>
        </Card>
      </main>
    </div>
  );
}
