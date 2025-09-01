import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import { Element } from "@/pages/Element";
import { AppointmentsList } from "@/pages/AppointmentsList";
import { AppointmentDetail } from "@/pages/AppointmentDetail";
import CreateAppointment from "@/pages/CreateAppointment";
import { PatientsList } from "@/pages/PatientsList";
import PatientProfile from "@/pages/PatientProfile";
import { InvoicesList } from "@/pages/InvoicesList";
import CreateInvoice from "@/pages/CreateInvoice";
import Settings from "@/pages/Settings";

function Router() {
  return (
    <Switch>
      {/* Add pages below */}
      <Route path="/" component={Element} />
      <Route path="/appointments" component={AppointmentsList} />
      <Route path="/appointments/new" component={CreateAppointment} />
      <Route path="/appointments/:id" component={AppointmentDetail} />
      <Route path="/patients" component={PatientsList} />
      <Route path="/patients/:id" component={PatientProfile} />
      <Route path="/invoices" component={InvoicesList} />
      <Route path="/invoices/new" component={CreateInvoice} />
      <Route path="/settings" component={Settings} />
      {/* Fallback to 404 */}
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
