"use client";

import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";

export default function ConciergePromise() {
  const { lang } = useLanguage();

  return (
    <section className="py-24 md:py-32 bg-white">
      <Container className="max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-12 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900">
            {lang === "ar" ? <span dir="ltr">Your Satisfaction, Guaranteed.</span> : "Your Satisfaction, Guaranteed."}
          </h2>
          <p className="font-sans text-lg text-gray-600">
            {lang === "ar" ? (
              <span dir="ltr">We stand behind our service with a clear and simple promise.</span>
            ) : (
              "We stand behind our service with a clear and simple promise."
            )}
          </p>
        </div>

        {/* Promise Box */}
        <div className="border-2 border-gray-900 p-10 md:p-12 text-center space-y-6">
          <div className="inline-block p-4 bg-gray-100">
            <svg className="w-12 h-12 text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
            </svg>
          </div>

          <p className="font-sans text-lg md:text-xl text-gray-800 leading-relaxed">
            {lang === "ar" ? (
              <span dir="ltr">
                We guarantee that every item is authentic and matches the specifications of your request. If we cannot secure your item as proposed, or if there are any discrepancies in the final product, we will provide a <strong className="font-semibold">full and immediate refund</strong> of our service fee. Your trust is our foundation.
              </span>
            ) : (
              <>
                We guarantee that every item is authentic and matches the specifications of your request. If we cannot secure your item as proposed, or if there are any discrepancies in the final product, we will provide a <strong className="font-semibold">full and immediate refund</strong> of our service fee. Your trust is our foundation.
              </>
            )}
          </p>
        </div>
      </Container>
    </section>
  );
}
