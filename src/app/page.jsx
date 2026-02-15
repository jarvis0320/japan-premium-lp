"use client";

import { LanguageProvider } from "./lib/LanguageContext";
import Hero from "./components/sections/Hero";
import WhatWeSecure from "./components/sections/WhatWeSecure";
import WhyUs from "./components/sections/WhyUs";
import HowItWorks from "./components/sections/HowItWorks";
import Proof from "./components/sections/Proof";
import ConciergePromise from "./components/sections/ConciergePromise";
import FAQ from "./components/sections/FAQ";
import FinalCTA from "./components/sections/FinalCTA";
import Footer from "./components/sections/Footer";

export default function Page() {
  return (
    <LanguageProvider>
      <div className="min-h-screen bg-white">
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2: What We Secure */}
        <WhatWeSecure />

        {/* Section 3: Why Us */}
        <WhyUs />

        {/* Section 4: How It Works (with anchor) */}
        <HowItWorks />

        {/* Section 5: Proof & Credibility */}
        <Proof />

        {/* Section 6: Concierge Promise */}
        <ConciergePromise />

        {/* Section 7: FAQ */}
        <FAQ />

        {/* Section 8: Final CTA */}
        <FinalCTA />

        {/* Section 9: Footer */}
        <Footer />
      </div>
    </LanguageProvider>
  );
}
