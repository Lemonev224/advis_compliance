import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { GoalsSection } from "@/components/GoalsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ExampleSection } from "@/components/ExampleSection";
import { WhoSection } from "@/components/WhoSection";
import { ProcessSection } from "@/components/ProcessSection";
import { AboutSection } from "@/components/AboutSection";
import { FaqSection } from "@/components/FaqSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { ScrollMotion } from "@/components/ScrollMotion";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <GoalsSection />
        <ServicesSection />
        <ExampleSection />
        <WhoSection />
        <ProcessSection />
        <AboutSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
      <ScrollMotion />
    </>
  );
}
