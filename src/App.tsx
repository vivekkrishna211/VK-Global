import { MotionConfig } from "framer-motion";
import { Layout } from "./components/layout/Layout";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { ServicesSection } from "./components/sections/ServicesSection";
import { ExpertiseSection } from "./components/sections/ExpertiseSection";
import { PortfolioSection } from "./components/sections/PortfolioSection";
import { ExperienceSection } from "./components/sections/ExperienceSection";
import { ContactSection } from "./components/sections/ContactSection";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Layout>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ExpertiseSection />
        <PortfolioSection />
        <ExperienceSection />
        <ContactSection />
      </Layout>
    </MotionConfig>
  );
}
