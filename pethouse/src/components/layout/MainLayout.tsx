import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "./Footer";
import { Header } from "./Header";

function useScrollToTopOnNavigation() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [pathname]);
}

export function MainLayout() {
  useScrollToTopOnNavigation();

  return (
    <>
      <Header />
      <main className="w-full bg-background pt-20">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
