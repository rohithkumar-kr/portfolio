import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import ComponentsShelf from "@/components/ComponentsShelf";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <main className="relative bg-[#050505] text-[#ededed] min-h-screen selection:bg-[var(--accent)] selection:text-[#050505]">
      {/* Fixed Sticky Glassmorphic Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About & Continuous Stack Marquee */}
      <AboutSection />

      {/* Services Section with Interactive Inverted Accordion */}
      <ServicesSection />

      {/* Selected Projects Showcase */}
      <ProjectsSection />

      {/* Draggable/Scrollable Components Shelf with Architecture Modules */}
      <ComponentsShelf />

      {/* Contact Section with Video Backdrop & Glassmorphic Information Panel */}
      <ContactSection />
    </main>
  );
}
