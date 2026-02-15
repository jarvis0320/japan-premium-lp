"use client";

import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";

const pillars = [
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: "Absolute Discretion",
    description: "Your privacy is paramount. All inquiries, transactions, and shipments are handled with complete confidentiality, using unmarked packaging and secure communication channels.",
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    ),
    title: "Uncompromising Authenticity",
    description: "We source exclusively from authorized retailers and verified channels. Every item's provenance is meticulously checked and guaranteed.",
  },
  {
    icon: (
      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: "White-Glove Execution",
    description: "From initial request to final delivery, experience a dedicated, high-touch service tailored to your precise requirements. We manage every detail, so you don't have to.",
  },
];

export default function WhyUs() {
  const { lang } = useLanguage();

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <Container>
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900">
            {lang === "ar" ? <span dir="ltr">The Pillars of Our Service.</span> : "The Pillars of Our Service."}
          </h2>
          <p className="font-sans text-lg text-gray-600 max-w-3xl mx-auto">
            {lang === "ar" ? (
              <span dir="ltr">Three principles guide every request to ensure a seamless and high-trust experience.</span>
            ) : (
              "Three principles guide every request to ensure a seamless and high-trust experience."
            )}
          </p>
        </div>

        {/* Three Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {pillars.map((pillar, index) => (
            <div key={index} className="text-center space-y-6">
              {/* Icon */}
              <div className="flex justify-center text-gray-900">
                {pillar.icon}
              </div>

              {/* Title */}
              <h3 className="font-serif text-2xl font-medium text-gray-900">
                {lang === "ar" ? <span dir="ltr">{pillar.title}</span> : pillar.title}
              </h3>

              {/* Description */}
              <p className="font-sans text-base text-gray-600 leading-relaxed">
                {lang === "ar" ? <span dir="ltr">{pillar.description}</span> : pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
