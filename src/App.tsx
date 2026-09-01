import { useEffect } from "react";
import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Products from "@/pages/Products";
import ProductDetail from "@/pages/ProductDetail";
import Projects from "@/pages/Projects";
import Certificates from "@/pages/Certificates";
import Contact from "@/pages/Contact";

import Downloads from "@/pages/Downloads";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function RtlManager() {
  const { i18n } = useTranslation();
  useEffect(() => {
    const isAr = i18n.language === "ar";
    document.documentElement.dir = isAr ? "rtl" : "ltr";
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  return null;
}

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.requestAnimationFrame(() => {
      const hashTarget = window.location.hash.slice(1);
      const targetElement = hashTarget
        ? document.getElementById(hashTarget)
        : null;

      if (targetElement) {
        targetElement.scrollIntoView({ block: "start", behavior: "auto" });
        return;
      }

      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    });
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/products" component={Products} />
        <Route path="/products/:id" component={ProductDetail} />
        <Route path="/projects" component={Projects} />
        <Route path="/certificates" component={Certificates} />
        <Route path="/contact" component={Contact} />
        <Route path="/downloads" component={Downloads} />
        <Route component={NotFound} />
      </Switch>
      <Footer />
    </>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <RtlManager />
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
