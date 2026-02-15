"use client";

import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";

export default function Proof() {
  const { lang } = useLanguage();

  return (
    <section className="py-24 md:py-32 bg-gray-50">
      <Container className="max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900">
            {lang === "ar" ? <span dir="ltr">Our Process in Action.</span> : "Our Process in Action."}
          </h2>
          <p className="font-sans text-lg text-gray-600 max-w-3xl mx-auto">
            {lang === "ar" ? (
              <span dir="ltr">While client confidentiality prevents us from sharing specifics, our process is the proof. Here is a recent, anonymized example of our execution.</span>
            ) : (
              "While client confidentiality prevents us from sharing specifics, our process is the proof. Here is a recent, anonymized example of our execution."
            )}
          </p>
        </div>

        {/* Case Study */}
        <div className="bg-white p-10 md:p-12 space-y-8">
          {/* The Request */}
          <div className="space-y-3">
            <h3 className="font-serif text-xl font-semibold text-gray-900">
              {lang === "ar" ? <span dir="ltr">The Request</span> : "The Request"}
            </h3>
            <p className="font-sans text-base text-gray-700 leading-relaxed">
              {lang === "ar" ? (
                <span dir="ltr">Secure a limited-release artist collaboration piece from a Tokyo boutique, with a deadline of 72 hours for an international gift.</span>
              ) : (
                "Secure a limited-release artist collaboration piece from a Tokyo boutique, with a deadline of 72 hours for an international gift."
              )}
            </p>
          </div>

          {/* Our Execution */}
          <div className="space-y-4">
            <h3 className="font-serif text-xl font-semibold text-gray-900">
              {lang === "ar" ? <span dir="ltr">Our Execution</span> : "Our Execution"}
            </h3>
            <ul className="space-y-3 font-sans text-base text-gray-700">
              <li className="flex gap-3">
                <span className="flex-none text-gray-400">•</span>
                <span>
                  <strong className="text-gray-900">
                    {lang === "ar" ? <span dir="ltr">Immediate Action:</span> : "Immediate Action:"}
                  </strong>{" "}
                  {lang === "ar" ? (
                    <span dir="ltr">Confirmed inventory with the boutique and two trusted backup sources within 2 hours of the request.</span>
                  ) : (
                    "Confirmed inventory with the boutique and two trusted backup sources within 2 hours of the request."
                  )}
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-none text-gray-400">•</span>
                <span>
                  <strong className="text-gray-900">
                    {lang === "ar" ? <span dir="ltr">Acquisition & Verification:</span> : "Acquisition & Verification:"}
                  </strong>{" "}
                  {lang === "ar" ? (
                    <span dir="ltr">Secured the item in-store, performed a multi-point authenticity check, and sent confirmation visuals to the client.</span>
                  ) : (
                    "Secured the item in-store, performed a multi-point authenticity check, and sent confirmation visuals to the client."
                  )}
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-none text-gray-400">•</span>
                <span>
                  <strong className="text-gray-900">
                    {lang === "ar" ? <span dir="ltr">White-Glove Handling:</span> : "White-Glove Handling:"}
                  </strong>{" "}
                  {lang === "ar" ? (
                    <span dir="ltr">Packaged the item in a custom, unmarked gift box with a hand-written note as requested.</span>
                  ) : (
                    "Packaged the item in a custom, unmarked gift box with a hand-written note as requested."
                  )}
                </span>
              </li>
              <li className="flex gap-3">
                <span className="flex-none text-gray-400">•</span>
                <span>
                  <strong className="text-gray-900">
                    {lang === "ar" ? <span dir="ltr">Secure Delivery:</span> : "Secure Delivery:"}
                  </strong>{" "}
                  {lang === "ar" ? (
                    <span dir="ltr">Dispatched via a priority international courier with end-to-end tracking, arriving one day ahead of schedule.</span>
                  ) : (
                    "Dispatched via a priority international courier with end-to-end tracking, arriving one day ahead of schedule."
                  )}
                </span>
              </li>
            </ul>
          </div>

          {/* The Result */}
          <div className="space-y-3 pt-4 border-t border-gray-200">
            <h3 className="font-serif text-xl font-semibold text-gray-900">
              {lang === "ar" ? <span dir="ltr">The Result</span> : "The Result"}
            </h3>
            <p className="font-sans text-base text-gray-700 leading-relaxed">
              {lang === "ar" ? (
                <span dir="ltr">A seamless, confidential acquisition and delivery, reinforcing trust and exceeding client expectations.</span>
              ) : (
                "A seamless, confidential acquisition and delivery, reinforcing trust and exceeding client expectations."
              )}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
