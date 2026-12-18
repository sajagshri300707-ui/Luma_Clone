import React, { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AppPage } from "./pages/AppPage";
import { CreatePage } from "./pages/CreatePage";
import { DiscoverPage } from "./pages/DiscoverPage";
import { DynamicSlugPage } from "./pages/DynamicSlugPage";
import { HomeDashboardPage } from "./pages/HomeDashboardPage";
import { LandingPage } from "./pages/LandingPage";
import { PricingPage } from "./pages/PricingPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SettingsPage } from "./pages/SettingsPage";
import { SignInPage } from "./pages/SignInPage";
import { TicketPage } from "./pages/TicketPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/create" element={<CreatePage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/app" element={<AppPage />} />
        <Route path="/signin" element={<SignInPage />} />
        <Route path="/home" element={<HomeDashboardPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/ticket/:slug" element={<TicketPage />} />
        <Route path="/user/:handle" element={<ProfilePage />} />
        <Route path="/:slug" element={<DynamicSlugPage />} />
      </Routes>
    </>
  );
}
