"use client";

import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";
import { PrimaryButton, SecondaryButton } from "../ui/Button";

export default function Hero() {
  const { lang, setLang } = useLanguage();

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-white">
      <Container className="py-20 md:py-32">
        {/* Language Toggle */}
        <div className="absolute top-8 right-8 flex items-center gap-3">
          {lang === "ar" && (
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/70 px-3 py-1 text-xs font-medium text-amber-800 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
              <span dir="ltr">Arabic copy coming soon</span>
            </div>
          )}
          <div className="inline-flex gap-2 rounded-full border border-gray-200 bg-white/70 px-3 py-1.5 text-xs font-medium backdrop-blur">
            <button
              onClick={() => setLang("en")}
              className={`px-2 py-0.5 rounded-full transition ${
                lang === "en" ? "bg-gray-900 text-white" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              EN
            </button>
            <button
              onClick={() => setLang("ar")}
              className={`px-2 py-0.5 rounded-full transition ${
                lang === "ar" ? "bg-gray-900 text-white" : "text-gray-600 hover:text-gray-900"
              }`}
            >
              AR
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl font-light leading-tight text-gray-900">
                {lang === "ar" ? (
                  <span dir="ltr">Discreet Access to Japan's Most Coveted Items.</span>
                ) : (
                  "Discreet Access to Japan's Most Coveted Items."
                )}
              </h1>
              <p className="font-sans text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl">
                {lang === "ar" ? (
                  <span dir="ltr">We provide a confidential channel to source, secure, and deliver Japan's exclusive and limited-edition luxury goods.</span>
                ) : (
                  "We provide a confidential channel to source, secure, and deliver Japan's exclusive and limited-edition luxury goods."
                )}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 items-start">
              <PrimaryButton href="#consult">
                {lang === "ar" ? <span dir="ltr">Request Access</span> : "Request Access"}
              </PrimaryButton>
              <SecondaryButton href="#how-it-works">
                {lang === "ar" ? <span dir="ltr">How It Works</span> : "How It Works"}
              </SecondaryButton>
            </div>

            {/* Support Bar */}
            <div className="pt-6 border-t border-gray-200">
              <p className="font-sans text-sm text-gray-500 tracking-wide">
                {lang === "ar" ? (
                  <span dir="ltr">Authenticity Guaranteed • Global Discreet Shipping • White-Glove Service</span>
                ) : (
                  <>Authenticity Guaranteed <span className="mx-3">•</span> Global Discreet Shipping <span className="mx-3">•</span> White-Glove Service</>
                )}
              </p>
            </div>
          </div>

          {/* Right Column: Visual Element */}
          <div className="hidden lg:block">
            <div className="aspect-[4/5] bg-gray-100 relative overflow-hidden">
              <div className="absolute inset-0 flex items-center justify-center text-gray-400 text-sm">
                [Hero Visual]
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
