"use client";

import { useLanguage } from "../../lib/LanguageContext";

export function PrimaryButton({ href = "#consult", children, className = "" }) {
  const { lang } = useLanguage();
  
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center px-10 py-4 bg-black text-white font-sans font-medium text-base tracking-wide transition-all duration-300 hover:bg-gray-900 active:scale-95 ${className}`}
    >
      {lang === "ar" && <span aria-hidden className="mr-2">←</span>}
      {children}
      {lang !== "ar" && <span aria-hidden className="ml-2">→</span>}
    </a>
  );
}

export function SecondaryButton({ href = "#how-it-works", children, className = "" }) {
  return (
    <a
      href={href}
      className={`inline-block font-sans font-medium text-base text-gray-900 underline underline-offset-4 hover:text-gray-600 transition-colors duration-200 ${className}`}
    >
      {children}
    </a>
  );
}
