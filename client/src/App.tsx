import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import LiveChat from "./components/LiveChat";
import Contact from "./pages/Contact";
import Sectors from "./pages/Sectors";
import JobListings from "./pages/JobListings";
import JobDetail from "./pages/JobDetail";
import About from "./pages/About";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfBusiness from "./pages/TermsOfBusiness";
import ComplianceCare from "./pages/ComplianceCare";
import ComplianceEducation from "./pages/ComplianceEducation";
import ComplianceFM from "./pages/ComplianceFM";
import ComplianceSecurity from "./pages/ComplianceSecurity";
import ComplianceHospitality from "./pages/ComplianceHospitality";
import ComplianceTechnology from "./pages/ComplianceTechnology";
import CookiePolicy from "./pages/CookiePolicy";
import SectorDetail from "./pages/SectorDetail";
import CookieBanner from "./components/CookieBanner";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import SEOAudit from "./pages/SEOAudit";

/**
 * Chelmark Staffing - App Theme Configuration
 * Design: Corporate Minimalism with Strategic Boldness
 * Light theme with Navy (#0A1F44) primary, Crimson Red (#C1121F) accents
 * Typography: Montserrat Bold for headings, Inter for body text
 */
function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/sectors"} component={Sectors} />
      <Route path={"/sectors/:id"} component={SectorDetail} />
      <Route path={"/about"} component={About} />
      <Route path={"/jobs"} component={JobListings} />
      <Route path={"/job/:id"} component={JobDetail} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/privacy"} component={PrivacyPolicy} />
      <Route path={"/terms"} component={TermsOfBusiness} />
      <Route path={"/compliance/care"} component={ComplianceCare} />
      <Route path={"/compliance/education"} component={ComplianceEducation} />
      <Route path={"/compliance/fm"} component={ComplianceFM} />
      <Route path={"/compliance/security"} component={ComplianceSecurity} />
      <Route path={"/compliance/hospitality"} component={ComplianceHospitality} />
      <Route path={"/compliance/technology"} component={ComplianceTechnology} />
      <Route path={"/cookie-policy"} component={CookiePolicy} />
      <Route path={"/blog"} component={Blog} />
      <Route path={"/blog/:slug"} component={BlogPost} />
      <Route path={"/seo-audit"} component={SEOAudit} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

// NOTE: Live Chat Widget
// The LiveChat component is rendered globally and appears on all pages
// It provides real-time communication for candidates and employers

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider
        defaultTheme="light"
        // switchable
      >
        <TooltipProvider>
          <Toaster />
          <Router />
          <LiveChat />
          <CookieBanner />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
