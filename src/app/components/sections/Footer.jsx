"use client";

import { useLanguage } from "../../lib/LanguageContext";
import Container from "../ui/Container";

export default function Footer() {
  const { lang } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 bg-gray-50 border-t border-gray-200">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Brand */}
          <div className="font-serif text-xl font-medium text-gray-900">
            {lang === "ar" ? <span dir="ltr">Japan Premium</span> : "Japan Premium"}
          </div>

          {/* Links */}
          <div className="flex gap-8 font-sans text-sm text-gray-600">
            <a href="#" className="hover:text-gray-900 transition-colors">
              {lang === "ar" ? <span dir="ltr">Terms of Service</span> : "Terms of Service"}
            </a>
            <a href="#" className="hover:text-gray-900 transition-colors">
              {lang === "ar" ? <span dir="ltr">Privacy Policy</span> : "Privacy Policy"}
            </a>
          </div>

          {/* Copyright */}
          <div className="font-sans text-sm text-gray-500">
            {lang === "ar" ? (
              <span dir="ltr">© {currentYear} Japan Premium. All rights reserved.</span>
            ) : (
              `© ${currentYear} Japan Premium. All rights reserved.`
            )}
          </div>
        </div>
      </Container>
    </footer>
  );
}
