import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { GoalsSection } from "@/components/GoalsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { ExampleSection } from "@/components/ExampleSection";
import { ProcessSection } from "@/components/ProcessSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <GoalsSection />
        <ServicesSection />
        <ExampleSection />
        <ProcessSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
