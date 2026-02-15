"use client";

import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";

const steps = [
  {
    number: "01",
    title: "Submit Your Request",
    description: "Provide the details of your desired item. Our team will acknowledge receipt and confirm the scope within the hour.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Receive Proposal",
    description: "Within 24 hours, we deliver a clear proposal outlining the sourcing strategy, timeline, and a transparent, all-inclusive cost structure.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Secure & Verify",
    description: "Upon your approval, we acquire the item. It undergoes a rigorous verification process, and we provide photographic confirmation for your review.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
  },
  {
    number: "04",
    title: "Discreet Dispatch",
    description: "Your item is professionally packaged and shipped via a trusted global courier, with milestone updates provided until secure delivery is confirmed.",
    icon: (
      <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  const { lang } = useLanguage();

  return (
    <section id="how-it-works" className="py-24 md:py-32 bg-white scroll-mt-20">
      <Container className="max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-20 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900">
            {lang === "ar" ? <span dir="ltr">A Predictable, Confidential Process.</span> : "A Predictable, Confidential Process."}
          </h2>
          <p className="font-sans text-lg text-gray-600 max-w-3xl mx-auto">
            {lang === "ar" ? (
              <span dir="ltr">Our four-step methodology is designed for clarity, efficiency, and peace of mind.</span>
            ) : (
              "Our four-step methodology is designed for clarity, efficiency, and peace of mind."
            )}
          </p>
        </div>

        {/* Vertical Step Flow */}
        <div className="space-y-16">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-8 items-start">
              {/* Left: Icon & Number */}
              <div className="flex-none space-y-4">
                <div className="w-20 h-20 bg-gray-100 flex items-center justify-center text-gray-900">
                  {step.icon}
                </div>
                <div className="text-center">
                  <span className="font-serif text-3xl font-light text-gray-400">{step.number}</span>
                </div>
              </div>

              {/* Right: Content */}
              <div className="flex-1 pt-4 space-y-3">
                <h3 className="font-serif text-2xl font-medium text-gray-900">
                  {lang === "ar" ? <span dir="ltr">{step.title}</span> : step.title}
                </h3>
                <p className="font-sans text-base text-gray-600 leading-relaxed">
                  {lang === "ar" ? <span dir="ltr">{step.description}</span> : step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
