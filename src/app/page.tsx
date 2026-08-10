"use client";

import React, { useState } from "react";
import Nav from "@/components/nav";
import Hero from "@/components/hero";
import TrustStrip from "@/components/trust-strip";
import ServicesGrid from "@/components/services-grid";
import HowItWorks from "@/components/how-it-works";
import Solutions from "@/components/solutions";
import Pricing from "@/components/pricing";
import Testimonials from "@/components/testimonials";
import FAQ from "@/components/faq";
import ContactCta from "@/components/contact-cta";
import Footer from "@/components/footer";
import WhatsAppFloat from "@/components/whatsapp-float";
import { X, Zap } from "lucide-react";
import StatsCounter from "@/components/section/StatsCounter";

export default function Home() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* 1. Announcement Bar */}
      {showAnnouncement && (
        <div className="w-full bg-secondary-green text-midnight-navy py-2 px-6 flex items-center justify-between text-center relative z-50">
          <div className="flex-1 flex items-center justify-center gap-2 font-dm-sans text-caption sm:text-body-sm font-semibold">
            <Zap className="h-4 w-4 fill-midnight-navy animate-bounce shrink-0" />
            <span>⚡ Free same-week site survey for new business enquiries this month.</span>
          </div>
          <button
            onClick={() => setShowAnnouncement(false)}
            className="p-1 text-midnight-navy hover:bg-black/5 rounded-full transition-colors cursor-pointer"
            aria-label="Dismiss announcement"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

      )}

      {/* 2. Navigation */}
      <Nav />

      {/* Main Sections */}
      <main className="flex-1">
        {/* 3. Hero */}
        <Hero />

        {/* 4. Trust Strip */}
        <TrustStrip />

        {/* 5. Services Section */}
        <ServicesGrid />

        {/* 6. Solutions Section */}
        <Solutions />

        {/* 7. How It Works Section */}
        <HowItWorks />

        {/* 8. Pricing Section */}
        <Pricing />

        {/* 9. Testimonials Section */}
        <Testimonials />

        {/* 10. FAQ Section */}
        <FAQ />

        {/* 11. Contact & Form Section */}
        <ContactCta />
        
      </main>

      {/* 12. Footer */}
      <Footer />

      {/* 13. Persistent Floating WhatsApp Button */}
      <WhatsAppFloat />
    </div>
  );
}
