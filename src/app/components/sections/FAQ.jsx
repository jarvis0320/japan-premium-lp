"use client";

import { useState } from "react";
import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";

const faqs = [
  {
    question: "What types of items can you source?",
    answer: "We specialize in luxury goods, limited editions, and Japan-exclusive items across fashion, art, collectibles, and bespoke gifts. If it's available in Japan, we can likely secure it.",
  },
  {
    question: "How is pricing structured?",
    answer: "Our proposals include the retail cost of the item, a transparent service fee based on complexity, and insured shipping costs. There are no hidden charges.",
  },
  {
    question: "How long does the process typically take?",
    answer: "For in-stock items, we can often complete sourcing and dispatch within 48-72 hours. Pre-order or custom items may require additional time, which we communicate upfront.",
  },
  {
    question: "Do you guarantee authenticity?",
    answer: "Absolutely. We source only from authorized retailers and verified channels. Every item undergoes a multi-point authentication process before dispatch.",
  },
  {
    question: "Can you handle bulk or corporate orders?",
    answer: "Yes. We regularly curate bespoke gift sets and corporate amenities. Contact us to discuss your requirements.",
  },
  {
    question: "What regions do you ship to?",
    answer: "We ship globally via trusted international couriers. All shipments are fully insured and tracked end-to-end.",
  },
  {
    question: "How do I get started?",
    answer: "Simply submit a request via the form below. We'll respond within the hour to confirm feasibility, timeline, and next steps.",
  },
];

export default function FAQ() {
  const { lang } = useLanguage();
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <Container className="max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900">
            {lang === "ar" ? <span dir="ltr">Frequently Asked Questions.</span> : "Frequently Asked Questions."}
          </h2>
          <p className="font-sans text-lg text-gray-600">
            {lang === "ar" ? (
              <span dir="ltr">Clarity before commitment. Here are answers to the most common inquiries.</span>
            ) : (
              "Clarity before commitment. Here are answers to the most common inquiries."
            )}
          </p>
        </div>

        {/* Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-200">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full text-left px-6 py-5 flex justify-between items-center hover:bg-gray-50 transition-colors"
              >
                <span className="font-sans font-medium text-lg text-gray-900">
                  {lang === "ar" ? <span dir="ltr">{faq.question}</span> : faq.question}
                </span>
                <span className="text-2xl text-gray-400 flex-none ml-4">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 pt-2">
                  <p className="font-sans text-base text-gray-600 leading-relaxed">
                    {lang === "ar" ? <span dir="ltr">{faq.answer}</span> : faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
