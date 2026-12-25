import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { ProblemSection } from "@/components/ProblemSection";
import { ServicesSection } from "@/components/ServicesSection";
import { SectorsSection } from "@/components/SectorsSection";
import { WorkSection } from "@/components/WorkSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { StatsSection } from "@/components/StatsSection";
import { WhySection } from "@/components/WhySection";
import { AboutSection } from "@/components/AboutSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

/* Consultancy flow: what we believe is wrong, what we do, examples of what
   we build, who for, how we work, how to engage, our principles, who we are,
   questions, then contact. */
export default function Home() {
  return (
    <main className="min-h-screen bg-white font-display">
      <Navigation />
      <Hero />
      <ProblemSection />
      <ServicesSection />
      <SectorsSection />
      <WorkSection />
      <HowItWorksSection />
      <StatsSection />
      <WhySection />
      <AboutSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
