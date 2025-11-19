// pages/Home.tsx
import PageMeta from "../components/common/PageMeta";
import HeroSection from "../components/home/HeroSection";
import BenefitsSection  from "../components/home/BenefitsSection";
import HowItWorksSection from "../components/home/HowItWorksSection";
import CTASection from "../components/home/CTASection";
import StatsSection from "../components/home/StatsSection";
import FeaturesSection  from "../components/home/FeaturesSection";



export default function Home() {
  return (
    <>
      <PageMeta
        title="DocScan - Scanner et Classification Intelligente de Documents"
        description="Solution professionnelle de numérisation et classification automatique de documents avec IA"
      />
      
      <div className="min-h-screen bg-white dark:bg-gray-900">
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <HowItWorksSection />
        <BenefitsSection />
        <CTASection />
      </div>
    </>
  );
}