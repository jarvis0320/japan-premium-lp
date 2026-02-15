"use client";

import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";

const categories = [
  {
    title: "Haute Couture & Ready-to-Wear",
    description: "Exclusive runway pieces and Japan-only collections from premier fashion houses.",
    icon: "👔",
  },
  {
    title: "Rare Timepieces & Jewelry",
    description: "Sourcing high-demand watches and bespoke jewelry from authorized dealers and private collections.",
    icon: "⌚",
  },
  {
    title: "Collectible Art & Design",
    description: "Acquiring limited-edition prints, sculptures, and design objects from renowned artists and galleries.",
    icon: "🎨",
  },
  {
    title: "Bespoke Gifting & Amenities",
    description: "Curating personalized gift sets and corporate amenities with Japan's finest artisanal products.",
    icon: "🎁",
  },
];

export default function WhatWeSecure() {
  const { lang } = useLanguage();

  return (
    <section className="py-24 md:py-32 bg-white">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900">
            {lang === "ar" ? <span dir="ltr">The Unobtainable, Secured.</span> : "The Unobtainable, Secured."}
          </h2>
          <p className="font-sans text-lg text-gray-600 max-w-3xl mx-auto">
            {lang === "ar" ? (
              <span dir="ltr">From limited-edition collectibles to Japan-exclusive releases, our network is your advantage.</span>
            ) : (
              "From limited-edition collectibles to Japan-exclusive releases, our network is your advantage."
            )}
          </p>
        </div>

        {/* Horizontal Scroll Gallery */}
        <div className="relative">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex gap-6 pb-4">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="flex-none w-80 bg-gray-50 p-8 transition-all duration-300 hover:bg-gray-100 hover:shadow-lg"
                >
                  <div className="space-y-4">
                    <div className="text-5xl">{category.icon}</div>
                    <h3 className="font-serif text-2xl font-medium text-gray-900">
                      {lang === "ar" ? <span dir="ltr">{category.title}</span> : category.title}
                    </h3>
                    <p className="font-sans text-base text-gray-600 leading-relaxed">
                      {lang === "ar" ? <span dir="ltr">{category.description}</span> : category.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Hint */}
        <div className="text-center mt-8">
          <p className="font-sans text-sm text-gray-400">
            {lang === "ar" ? <span dir="ltr">← Scroll to explore →</span> : "← Scroll to explore →"}
          </p>
        </div>
      </Container>
    </section>
  );
}
