import { Suspense, lazy, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import { isCitySlug } from "@/data/locations";

const NotFound = lazy(() => import("@/pages/not-found"));
const BengalEpoxyLanding = lazy(() => import("@/pages/bengal-epoxy"));
const CatalogPage = lazy(() => import("./pages/catalog"));
const BengalEpoxyBlogHome = lazy(() => import("./pages/bengal-epoxy-blog"));
const BengalEpoxyBlogArticle = lazy(() => import("./pages/bengal-epoxy-blog-article"));
const LocationsHubPage = lazy(() => import("./pages/locations-hub"));
const LocationPage = lazy(() => import("./pages/location-page"));

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    const hash = typeof window !== "undefined" ? window.location.hash.replace(/^#/, "") : "";
    if (hash) {
      const attemptScroll = (tries = 0) => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (tries < 10) {
          setTimeout(() => attemptScroll(tries + 1), 80);
        }
      };
      attemptScroll();
      return;
    }
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

function LegacyHyphenRedirect({ city }: { city: string }) {
  const [, setLocation] = useLocation();
  const normalized = city.toLowerCase();
  useEffect(() => {
    if (isCitySlug(normalized)) {
      setLocation(`/epoxy-flooring/${normalized}/`, { replace: true });
    }
  }, [normalized, setLocation]);

  if (!isCitySlug(normalized)) {
    return <NotFound />;
  }
  return <LocationPage citySlug={normalized} lang="en" />;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={BengalEpoxyLanding} />
        <Route path="/catalogue" component={CatalogPage} />
        <Route path="/catalog" component={CatalogPage} />
        <Route path="/blog" component={BengalEpoxyBlogHome} />
        <Route path="/blog/:slug" component={BengalEpoxyBlogArticle} />

        {/* Wave 1 Location Hub & City Pages (English & Bengali twins) */}
        <Route path="/epoxy-flooring">{() => <LocationsHubPage lang="en" />}</Route>
        <Route path="/epoxy-flooring/">{() => <LocationsHubPage lang="en" />}</Route>
        <Route path="/epoxy-flooring/:city">
          {(params) => <LocationPage citySlug={params.city} lang="en" />}
        </Route>
        <Route path="/epoxy-flooring/:city/">
          {(params) => <LocationPage citySlug={params.city} lang="en" />}
        </Route>

        <Route path="/bn/epoxy-flooring">{() => <LocationsHubPage lang="bn" />}</Route>
        <Route path="/bn/epoxy-flooring/">{() => <LocationsHubPage lang="bn" />}</Route>
        <Route path="/bn/epoxy-flooring/:city">
          {(params) => <LocationPage citySlug={params.city} lang="bn" />}
        </Route>
        <Route path="/bn/epoxy-flooring/:city/">
          {(params) => <LocationPage citySlug={params.city} lang="bn" />}
        </Route>

        {/* Legacy hyphenated location links */}
        <Route path="/epoxy-flooring-kolkata">{() => <LegacyHyphenRedirect city="kolkata" />}</Route>
        <Route path="/epoxy-flooring-jhargram">{() => <LegacyHyphenRedirect city="jhargram" />}</Route>
        <Route path="/epoxy-flooring-kharagpur">{() => <LegacyHyphenRedirect city="kharagpur" />}</Route>
        <Route path="/epoxy-flooring-medinipur">{() => <LegacyHyphenRedirect city="medinipur" />}</Route>
        <Route path="/epoxy-flooring-bankura">{() => <LegacyHyphenRedirect city="bankura" />}</Route>

        <Route component={NotFound} />
      </Switch>
      <FloatingWhatsApp />
    </>
  );
}

function AppShellFallback() {
  return <div className="min-h-screen bg-[#110d0a]" data-testid="status-app-loading" />;
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={<AppShellFallback />}>
        <Router />
      </Suspense>
    </QueryClientProvider>
  );
}

export default App;
