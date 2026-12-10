import type { Metadata } from "next";
import { AboutHero } from "../../components/about/AboutHero";
import { StatsStrip } from "../../components/about/StatsStrip";
import { MissionVision } from "../../components/about/MissionVision";
import { CoreValues } from "../../components/about/CoreValues";
import { KeyMilestones } from "../../components/about/KeyMilestones";
import { OurCulture } from "../../components/about/OurCulture";
import { AboutCta } from "../../components/about/AboutCta";
import { Footer } from "../../home/Footer";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about our story, mission, vision, core values, milestones, and culture.",
};

export default function AboutPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050811] text-white">
      {/* Top Hero Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-[radial-gradient(ellipse_60%_50%_at_20%_25%,rgba(16,185,129,0.14),transparent),radial-gradient(ellipse_60%_50%_at_80%_20%,rgba(59,130,246,0.18),transparent)]"
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <AboutHero
          highlightedBrand="SYNTHBIT"
          subtitle="Synthbit builds modern digital products for growing teams."
        />
        <StatsStrip />
        <MissionVision
          missionText="To help businesses grow with reliable software solutions."
          visionText="To become a trusted technology partner for ambitious brands."
        />
      </div>

      <CoreValues />
      <KeyMilestones />
      <OurCulture />
      <AboutCta />
      <Footer />
    </main>
  );
}