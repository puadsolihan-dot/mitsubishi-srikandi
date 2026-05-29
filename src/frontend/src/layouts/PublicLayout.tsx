import { BottomBar } from "@/components/BottomBar";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { useTrackPageView } from "@/hooks/useBackend";
import { Outlet, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";

export function PublicLayout() {
  const location = useLocation();
  const trackPageView = useTrackPageView();

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll triggered by pathname, location.pathname is the dep
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  // Track page view on route change
  // biome-ignore lint/correctness/useExhaustiveDependencies: trackPageView.mutate is stable
  useEffect(() => {
    trackPageView.mutate(location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1 pb-12">
        <Outlet />
      </main>
      <Footer />
      <BottomBar />
    </div>
  );
}
