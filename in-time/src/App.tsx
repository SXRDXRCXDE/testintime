import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import CasesPage from "./pages/CasesPage";
import CaseDetailsPage from "./pages/CaseDetailsPage";
import ContactPage from "./pages/ContactPage";
import WebDevelopmentPage from "./pages/WebDevelopmentPage";
import WebsiteCostPage from "./pages/WebsiteCostPage";
import CrmPage from "./pages/CrmPage";
import ChatbotsPage from "./pages/ChatbotsPage";
import WebAppDevelopmentPage from "./pages/WebAppDevelopmentPage";
import BlogPage from "./pages/BlogPage";
import BlogPostPage from "./pages/BlogPostPage";
import AboutPage from "./pages/AboutPage";
import NotFound from "./pages/NotFound";
import { ScrollToTop } from "./components/ScrollToTop";

import { ThemeProvider } from "@/components/theme-provider";
import { CalculatorProvider } from "@/contexts/CalculatorContext";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <CalculatorProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/cases" element={<CasesPage />} />
              <Route path="/cases/:id" element={<CaseDetailsPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/web-development" element={<WebDevelopmentPage />} />
              <Route path="/website-cost" element={<WebsiteCostPage />} />
              <Route path="/crm" element={<CrmPage />} />
              <Route path="/chatbots" element={<ChatbotsPage />} />
              <Route path="/web-app-development" element={<WebAppDevelopmentPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogPostPage />} />
              <Route path="/about" element={<AboutPage />} />
              {/* Redirects from old Czech URLs */}
              <Route path="/kontakt" element={<Navigate to="/contact" replace />} />
              <Route path="/tvorba-webovych-stranek" element={<Navigate to="/web-development" replace />} />
              <Route path="/cena-webu" element={<Navigate to="/website-cost" replace />} />
              <Route path="/vyvoj-webovych-aplikaci" element={<Navigate to="/web-app-development" replace />} />
              <Route path="/o-nas" element={<Navigate to="/about" replace />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </CalculatorProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
