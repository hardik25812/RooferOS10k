import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Dashboard from "@/pages/Dashboard";
import Receptionist from "@/pages/Receptionist";
import Leads from "@/pages/Leads";
import Login from "@/pages/Login";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Login} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/receptionist" component={Receptionist} />
      <Route path="/leads" component={Leads} />
      {/* For prototype, route other links to Dashboard or placeholder */}
      <Route path="/schedule" component={Dashboard} />
      <Route path="/quotes" component={Dashboard} />
      <Route path="/storm" component={Dashboard} />
      <Route path="/reviews" component={Dashboard} />
      <Route path="/settings" component={Dashboard} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
