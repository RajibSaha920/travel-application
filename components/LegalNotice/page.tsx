"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaBalanceScale,
  FaBuilding,
  FaCopyright,
  FaShieldAlt,
  FaGlobeAsia,
  FaExclamationTriangle,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

export default function LegalNoticeComponent() {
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
            Compliance & Regulatory Disclosure
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mt-2 tracking-tight">
            Legal <span className="text-[#b31212]">Notice</span>
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
            Official corporate information, licensing credentials, intellectual property terms, and statutory disclaimers governing the use of the Bhutan Swallowtail website and services.
          </p>
        </div>
      </section>

      {/* 2. LEGAL CONTENT CARDS */}
      <section className="mx-auto w-[90%] max-w-5xl space-y-6">
        
        {/* Card 1: Company & Licensing Details */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaBuilding className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              1. Operator Identity & Official Licensing
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm text-gray-600 bg-slate-50 p-5 rounded-xl border border-slate-100">
            <div>
              <span className="text-gray-400 block text-xs">Registered Trade Name</span>
              <span className="font-bold text-gray-900">Bhutan Swallowtail Tours & Treks</span>
            </div>
            <div>
              <span className="text-gray-400 block text-xs">Official License Number</span>
              <span className="font-bold text-gray-900">License No. 1034049</span>
            </div>
            <div>
              <span className="text-gray-400 block text-xs">Regulatory Authority</span>
              <span className="font-semibold text-gray-800">
                Department of Tourism & Ministry of Economic Affairs, Royal Government of Bhutan
              </span>
            </div>
            <div>
              <span className="text-gray-400 block text-xs">Registered Office</span>
              <span className="font-semibold text-gray-800">
                Thimphu & Paro, Kingdom of Bhutan
              </span>
            </div>
            <div>
              <span className="text-gray-400 block text-xs">Official Contact Email</span>
              <span className="font-semibold text-[#b31212]">rajib.apd@gmail.com</span>
            </div>
            <div>
              <span className="text-gray-400 block text-xs">Telephone / Inquiries</span>
              <span className="font-semibold text-gray-800">+975 17 00 00 00</span>
            </div>
          </div>
        </div>

        {/* Card 2: Intellectual Property */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaCopyright className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              2. Intellectual Property Rights
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            All content published on this website—including text, custom tour and trekking itineraries, photographs, graphics, brand logos, artwork reflections, and layout designs—is the property of <strong>Bhutan Swallowtail</strong> or its respective contributing photographers and artisans, and is protected under applicable copyright and intellectual property laws.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Unauthorized reproduction, redistribution, commercial scraping, or modification of any material from this site without prior written permission from Bhutan Swallowtail is strictly prohibited.
          </p>
        </div>

        {/* Card 3: Accuracy of Information & Itineraries */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaExclamationTriangle className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              3. Accuracy of Information & Travel Disclaimers
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            While we strive to keep all itinerary schedules, Sustainable Development Fee (SDF) policies, visa guidelines, festival dates, and elevation details accurate and up to date, regulations set by the Royal Government of Bhutan and seasonal Himalayan weather conditions may change without prior notice.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Published itineraries serve as indicative frameworks. Final confirmed routes, accommodations, and pricing are governed by the written booking agreement issued at the time of reservation. Bhutan Swallowtail is not liable for delays, route adjustments, or force majeure events caused by weather, road conditions, or flight schedules into Paro International Airport.
          </p>
        </div>

        {/* Card 4: Data Protection & Privacy */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaShieldAlt className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              4. Personal Data & Inquiry Confidentiality
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Personal details submitted through our contact and booking inquiry forms (such as your name, email address, phone number, and travel preferences) are collected solely for preparing customized travel proposals, processing Bhutan visa permits, and coordinating ground logistics. We do not sell, rent, or disclose client information to unauthorized third parties.
          </p>
        </div>

        {/* Card 5: External Links & Governing Law */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          data-aos="fade-up"
        >
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
                <FaGlobeAsia className="text-sm" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                5. External Third-Party Links
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              This website may reference external airline carriers, government tourism portals, or partner resources. Bhutan Swallowtail holds no control over the content, availability, or privacy practices of external websites.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
                <FaBalanceScale className="text-sm" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                6. Governing Law & Jurisdiction
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              This Legal Notice and any disputes arising out of the use of this website or travel services provided by Bhutan Swallowtail shall be governed by and construed in accordance with the laws of the <strong>Kingdom of Bhutan</strong>, subject to the jurisdiction of the courts in Thimphu.
            </p>
          </div>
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
                Questions Regarding Legal or Booking Terms?
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Last Updated: November 2026 · Contact our administrative desk for formal documentation.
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