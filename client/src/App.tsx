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

/**
 * Chelmark Staffing Ltd - App Theme Configuration
 * Design: Corporate Minimalism with Strategic Boldness
 * Light theme with Navy (#0A1F44) primary, Crimson Red (#C1121F) accents
 * Typography: Montserrat Bold for headings, Inter for body text
 */

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/sectors"} component={Sectors} />
      <Route path={"/about"} component={About} />
      <Route path={"/jobs"} component={JobListings} />
      <Route path={"/job/:id"} component={JobDetail} />
      <Route path={"/contact"} component={Contact} />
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
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
