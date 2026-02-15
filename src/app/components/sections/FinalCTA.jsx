"use client";

import { useState } from "react";
import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";

export default function FinalCTA() {
  const { lang } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    request: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Form submission logic here
    console.log("Form submitted:", formData);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section id="consult" className="py-24 md:py-32 bg-white scroll-mt-20">
      <Container className="max-w-4xl">
        {/* Section Header */}
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-serif text-4xl md:text-5xl font-light text-gray-900">
            {lang === "ar" ? <span dir="ltr">Let's Begin.</span> : "Let's Begin."}
          </h2>
          <p className="font-sans text-lg text-gray-600 max-w-2xl mx-auto">
            {lang === "ar" ? (
              <span dir="ltr">Submit your request below. We'll respond within the hour with a clear proposal and next steps.</span>
            ) : (
              "Submit your request below. We'll respond within the hour with a clear proposal and next steps."
            )}
          </p>
        </div>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Name Field */}
          <div>
            <label htmlFor="name" className="block font-sans text-sm font-medium text-gray-700 mb-2">
              {lang === "ar" ? <span dir="ltr">Full Name</span> : "Full Name"}
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none transition-colors"
              placeholder={lang === "ar" ? "Your full name" : "Your full name"}
              dir={lang === "ar" ? "ltr" : "ltr"}
            />
          </div>

          {/* Contact Field */}
          <div>
            <label htmlFor="contact" className="block font-sans text-sm font-medium text-gray-700 mb-2">
              {lang === "ar" ? <span dir="ltr">Email or WhatsApp</span> : "Email or WhatsApp"}
            </label>
            <input
              type="text"
              id="contact"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none transition-colors"
              placeholder={lang === "ar" ? "Preferred contact method" : "Preferred contact method"}
              dir={lang === "ar" ? "ltr" : "ltr"}
            />
          </div>

          {/* Request Field */}
          <div>
            <label htmlFor="request" className="block font-sans text-sm font-medium text-gray-700 mb-2">
              {lang === "ar" ? <span dir="ltr">Your Request</span> : "Your Request"}
            </label>
            <textarea
              id="request"
              name="request"
              value={formData.request}
              onChange={handleChange}
              required
              rows={6}
              className="w-full px-4 py-3 border border-gray-300 focus:border-gray-900 focus:outline-none transition-colors resize-none"
              placeholder={lang === "ar" ? "Describe the item, deadline, destination, and any special requirements" : "Describe the item, deadline, destination, and any special requirements"}
              dir={lang === "ar" ? "ltr" : "ltr"}
            />
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full px-10 py-4 bg-black text-white font-sans font-medium text-base tracking-wide transition-all duration-300 hover:bg-gray-900 active:scale-95"
            >
              {lang === "ar" ? (
                <>
                  <span className="mr-2">←</span>
                  <span dir="ltr">Send Inquiry</span>
                </>
              ) : (
                <>
                  Send Inquiry
                  <span className="ml-2">→</span>
                </>
              )}
            </button>
          </div>

          {/* Privacy Notice */}
          <p className="text-center font-sans text-xs text-gray-500 leading-relaxed">
            {lang === "ar" ? (
              <span dir="ltr">By submitting this form, you consent to be contacted regarding your request. We do not share client information with third parties.</span>
            ) : (
              "By submitting this form, you consent to be contacted regarding your request. We do not share client information with third parties."
            )}
          </p>
        </form>
      </Container>
    </section>
  );
}
