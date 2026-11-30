"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaUserShield,
  FaDatabase,
  FaPassport,
  FaLock,
  FaShareAlt,
  FaCookieBite,
  FaUserCheck,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

export default function PrivacyPolicyComponent() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: true,
      easing: "ease-in-out",
    });
  }, []);

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800 antialiased pt-28 pb-24 overflow-x-hidden">
      {/* 1. HEADER SECTION */}
      <section className="mx-auto w-[90%] max-w-5xl text-center mb-12">
        <div data-aos="fade-up">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#b31212]">
            Data Protection & Guest Confidentiality
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mt-2 tracking-tight">
            Privacy <span className="text-[#b31212]">Policy</span>
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
            How Bhutan Swallowtail Tours & Treks collects, uses, safeguards, and respects your personal information when you browse our website or plan a journey to Bhutan.
          </p>
        </div>
      </section>

      {/* 2. PRIVACY POLICY SECTIONS */}
      <section className="mx-auto w-[90%] max-w-5xl space-y-6">
        
        {/* Section 1: Overview */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaUserShield className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              1. Our Commitment to Your Privacy
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            <strong>Bhutan Swallowtail Tours & Treks</strong> (“we,” “our,” or “us”) values the trust you place in us when sharing your personal and travel details. This Privacy Policy explains what information we collect through our website and booking inquiries, how that information is used to arrange your travel within the Kingdom of Bhutan, and the rights you hold over your personal data.
          </p>
        </div>

        {/* Section 2: Information We Collect */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaDatabase className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              2. Information We Collect
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            We collect only the information reasonably necessary to respond to your inquiries and operate licensed tours and treks in Bhutan:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
              <h3 className="font-bold text-gray-900">Inquiry & Contact Details</h3>
              <p className="text-gray-600 text-xs leading-relaxed">
                Full name, email address, phone or WhatsApp number, preferred travel dates, group size, and trip preferences submitted via our contact form or email.
              </p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
              <h3 className="font-bold text-gray-900">Booking & Visa Documentation</h3>
              <p className="text-gray-600 text-xs leading-relaxed">
                Once you confirm a trip, we may request passport copies, nationality details, flight arrival/departure schedules, dietary notes, and emergency contact details required for Bhutan visa clearance and trekking permits.
              </p>
            </div>
          </div>
        </div>

        {/* Section 3: How We Use Your Information */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaPassport className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              3. How We Use Your Personal Data
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
            <li>
              <strong>Custom Itinerary & Quote Preparation:</strong> Responding to your messages and designing tailored cultural tour or trekking proposals.
            </li>
            <li>
              <strong>Bhutan Visa & SDF Processing:</strong> Submitting mandatory tourist visa applications, Sustainable Development Fee (SDF) remittances, and restricted-area trekking permits to the Department of Tourism, Royal Government of Bhutan.
            </li>
            <li>
              <strong>Travel Logistics & Reservations:</strong> Confirming hotels, heritage farmstays, domestic Drukair/Bhutan Airlines flights, licensed guides, and trekking support crews.
            </li>
            <li>
              <strong>Safety & Duty of Care:</strong> Coordinating high-altitude trekking support and emergency assistance if needed during your journey.
            </li>
          </ul>
        </div>

        {/* Section 4: Sharing & Third Parties */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaShareAlt className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              4. Information Sharing & Confidentiality
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            We do not sell, rent, or trade your personal information to marketers or unrelated third parties. Your details are shared strictly on a need-to-know basis with:
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-gray-600 leading-relaxed">
            <li>The Department of Tourism and Immigration authorities of the Royal Government of Bhutan for official visa and permit issuance.</li>
            <li>Partner hotels, lodges, airlines, and licensed transport providers directly involved in fulfilling your confirmed itinerary.</li>
          </ul>
        </div>

        {/* Section 5: Data Security & Cookies */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          data-aos="fade-up"
        >
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
                <FaLock className="text-sm" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                5. Data Security & Retention
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              We use encrypted email transmission (TLS/SSL) and restricted administrative access to protect inquiry submissions and passport records. Travel documents are retained only for the duration required to complete your trip and meet statutory accounting or tourism compliance rules in Bhutan.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
                <FaCookieBite className="text-sm" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                6. Cookies & Technical Logs
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Our website relies primarily on essential session functionality to ensure fast page loading and smooth navigation across galleries and trip pages. Standard server logs (such as browser type or anonymized visit metrics) may be used solely to maintain site stability and security.
            </p>
          </div>
        </div>

        {/* Section 6: Your Rights */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaUserCheck className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              7. Your Privacy Rights
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            You may request access to, correction of, or deletion of the personal information you have submitted to us at any time (subject to mandatory record-keeping rules for issued visas or financial invoices). To make a privacy request, contact us directly at{" "}
            <a
              href="mailto:rajib.apd@gmail.com"
              className="text-[#b31212] font-semibold hover:underline"
            >
              rajib.apd@gmail.com
            </a>
            .
          </p>
        </div>

        {/* Bottom Contact Strip */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="hidden sm:flex w-10 h-10 rounded-full bg-slate-100 text-[#b31212] items-center justify-center shrink-0">
              <FaEnvelope />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-gray-900">
                Have Questions About How We Handle Your Data?
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Last Updated: November 2026 · Reach out to our team for any privacy or booking inquiries.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#b31212] hover:bg-black text-white font-bold text-xs shadow transition shrink-0"
          >
            <span>Contact Us</span>
            <FaArrowRight className="text-[10px]" />
          </Link>
        </div>

      </section>
    </main>
  );
}