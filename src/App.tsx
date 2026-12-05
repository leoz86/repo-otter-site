import { Route, Routes } from "react-router-dom";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { SpotlightCards } from "./components/SpotlightCards";
import { Privacy } from "./components/Privacy";
import { DownloadSection } from "./components/Download";
import { ReleasesPage } from "./components/ReleasesPage";
import { PrivacyPage } from "./components/PrivacyPage";
import { CleanDevCachePage } from "./components/CleanDevCachePage";
import { DiskSpaceAnalyzerPage } from "./components/DiskSpaceAnalyzerPage";
import { ComparisonPage } from "./components/ComparisonPage";
import { Footer } from "./components/Footer";
import { ScrollToHash } from "./components/ScrollToHash";

function Home() {
  return (
    <main>
      <Hero />
      <SpotlightCards />
      <Privacy />
      <DownloadSection />
    </main>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 dark:bg-[#09090B] dark:text-zinc-100 transition-colors">
      <Nav />
      <ScrollToHash />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/clean-dev-cache" element={<CleanDevCachePage />} />
        <Route path="/disk-space-analyzer" element={<DiskSpaceAnalyzerPage />} />
        <Route path="/vs/npkill-wiztree" element={<ComparisonPage />} />
        <Route path="/releases" element={<ReleasesPage />} />
        <Route path="/privacy" element={<PrivacyPage />} />
        <Route path="/en" element={<Home />} />
        <Route path="/en/clean-dev-cache" element={<CleanDevCachePage />} />
        <Route path="/en/disk-space-analyzer" element={<DiskSpaceAnalyzerPage />} />
        <Route path="/en/vs/npkill-wiztree" element={<ComparisonPage />} />
        <Route path="/en/releases" element={<ReleasesPage />} />
        <Route path="/en/privacy" element={<PrivacyPage />} />
        <Route path="/en/*" element={<Home />} />
        <Route path="*" element={<Home />} />
      </Routes>

      <Footer />
    </div>
  );
}
