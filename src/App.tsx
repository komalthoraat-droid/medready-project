import { BrowserRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "./components/layout/AppLayout";
import Dashboard from "./pages/Dashboard";
import HospitalTracker from "./pages/HospitalTracker";
import BloodBank from "./pages/BloodBank";
import CostEstimator from "./pages/CostEstimator";
import HospitalResults from "./pages/HospitalResults";
import Auth from "./pages/Auth";
import { LanguageProvider } from "./context/LanguageContext";
import { Toaster } from "sonner";
import { useEffect } from "react";

const App = () => (
  <LanguageProvider>
    <BrowserRouter>
      <Toaster position="top-center" richColors />
      <Routes>
        <Route element={<AppLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/results" element={<HospitalResults />} />
          <Route path="/tracker" element={<HospitalTracker />} />
          <Route path="/bloodbank" element={<BloodBank />} />
          <Route path="/estimator" element={<CostEstimator />} />
          <Route path="*" element={<Dashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </LanguageProvider>
);

export default App;
