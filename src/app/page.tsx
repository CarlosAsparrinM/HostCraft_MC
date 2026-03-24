import HeroSection from "../components/HeroSection";
import PlansSection from "../components/PlansSection";
import BenefitsSection from "../components/BenefitsSection";
import HowItWorksSection from "../components/HowItWorksSection";
import FinalCTASection from "../components/FinalCTASection";

export default function Home() {
  return (
    <main className="min-h-screen bg-black font-sans">
      <HeroSection />
      <PlansSection />
      <BenefitsSection />
      <HowItWorksSection />
      <FinalCTASection />
    </main>
  );
}
