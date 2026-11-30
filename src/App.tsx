import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { Showcase } from "./components/Showcase";
import { Privacy } from "./components/Privacy";
import { DownloadSection } from "./components/Download";
import { Faq } from "./components/Faq";
import { Releases } from "./components/Releases";
import { Footer } from "./components/Footer";
import { EditorLogos } from "./components/EditorLogos";

export default function App() {
  return (
    <div className="min-h-screen bg-canvas">
      <Nav />

      <main>
        <Hero />

        <Features />

        <Showcase
          id="space"
          eyebrow="spaceEyebrow"
          title={["spaceTitle1", "spaceTitle2"]}
          text="spaceText"
          points={[
            { title: "spacePoint1t", text: "spacePoint1d" },
            { title: "spacePoint3t", text: "spacePoint3d" },
          ]}
          image="/images/app-space-root-v4.webp"
          alt="spaceImgAlt"
          flip
        />

        <Showcase
          id="reclaim"
          eyebrow="reclaimEyebrow"
          title={["reclaimTitle1", "reclaimTitle2"]}
          text="reclaimText"
          points={[
            { title: "reclaimPoint1t", text: "reclaimPoint1d" },
            { title: "reclaimPoint2t", text: "reclaimPoint2d" },
          ]}
          image="/images/app-reclaim-v4.webp"
          alt="reclaimImgAlt"
        />

        <Showcase
          id="cleanup"
          eyebrow="cleanupEyebrow"
          title={["cleanupTitle1", "cleanupTitle2"]}
          text="cleanupText"
          points={[
            { title: "cleanupPoint3t", text: "cleanupPoint3d" },
          ]}
          image="/images/app-cleanup-v4.webp"
          alt="cleanupImgAlt"
          flip
        />

        <Showcase
          id="rules"
          eyebrow="rulesEyebrow"
          title={["rulesTitle1", "rulesTitle2"]}
          text="rulesText"
          points={[
            { title: "rulesPoint1t", text: "rulesPoint1d" },
            { title: "rulesPoint3t", text: "rulesPoint3d" },
          ]}
          image="/images/app-rules-v4.webp"
          alt="rulesImgAlt"
        />

        <Showcase
          id="editors"
          eyebrow="editorsEyebrow"
          title={["editorsTitle1", "editorsTitle2"]}
          text="editorsText"
          image="/images/app-openwith-v4.webp"
          alt="editorsImgAlt"
          extra={<EditorLogos />}
        />

        <Privacy />
        <DownloadSection />
        <Releases />

        <Faq />
      </main>

      <Footer />
    </div>
  );
}
