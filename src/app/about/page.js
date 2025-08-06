import AboutHeroScreen from "@/components/about-screens/about-hero-screen";
import TeamSection from "@/components/about-screens/team-section";
import CompanyTimelineSection from "@/components/about-screens/company-timeline-section";
import ValuesSection from "@/components/about-screens/values-section";

export default function About() {
  return (
    <main>
      <AboutHeroScreen />
      <TeamSection />
      <CompanyTimelineSection />
      <ValuesSection />
    </main>
  );
}
