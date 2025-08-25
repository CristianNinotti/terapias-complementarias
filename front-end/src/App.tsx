import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Sesiones from "./pages/Sesiones";
import Nosotros from "./pages/SobreMi";
import Contacto from "./pages/Contacto";
import Reflexiones from "./pages/Reflexiones";
import SobreMi from "./pages/SobreMi";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/sesiones" element={<Sesiones />} />
          <Route path="/sobremi" element={<SobreMi />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/reflexiones" element={<Reflexiones />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
