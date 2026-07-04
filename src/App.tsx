import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import PropertyShowcase from "./components/PropertyShowcase";
import PremiumFeatures from "./components/PremiumFeatures";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const [selectedInquiryProperty, setSelectedInquiryProperty] = useState<string>("cliffside-sanctuary");

  // Smooth scroll handler to target section
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  // When a user inquires about a specific property
  const handlePropertyInquiry = (propertyName: string) => {
    if (propertyName.toLowerCase().includes("cliffside")) {
      setSelectedInquiryProperty("cliffside-sanctuary");
    } else if (propertyName.toLowerCase().includes("glass pool")) {
      setSelectedInquiryProperty("glass-pool-haven");
    } else {
      setSelectedInquiryProperty("unlisted");
    }
    
    // Scroll directly to contact section
    handleScrollToSection("contact");
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#0B0B0C] text-[#E5E5E5] selection:bg-[#D4A373] selection:text-[#0B0B0C] flex flex-col justify-between">
      {/* Header & Navigation */}
      <Header
        onContactClick={() => handleScrollToSection("contact")}
        onNavigate={handleScrollToSection}
      />

      {/* Main Sections */}
      <main id="main-content" className="flex-grow">
        {/* Hero Section */}
        <Hero onExploreClick={() => handleScrollToSection("properties")} />

        {/* Property Showcase Section ("View Bestatendes" & Spec Matrix) */}
        <PropertyShowcase onInquireClick={handlePropertyInquiry} />

        {/* Premium Features Section ("Exclusive homes for premium buyers") */}
        <PremiumFeatures onInquireClick={() => handlePropertyInquiry("unlisted")} />

        {/* Contact Inquiry & Digital Concierge Desk Section */}
        <ContactSection prefilledProperty={selectedInquiryProperty} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
