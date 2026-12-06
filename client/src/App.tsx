import { Suspense, lazy, useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";

const NotFound = lazy(() => import("@/pages/not-found"));
const BengalEpoxyLanding = lazy(() => import("@/pages/bengal-epoxy"));
const CatalogPage = lazy(() => import("./pages/catalog"));
const BengalEpoxyBlogHome = lazy(() => import("./pages/bengal-epoxy-blog"));
const BengalEpoxyBlogArticle = lazy(() => import("./pages/bengal-epoxy-blog-article"));

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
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
