"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaFileContract,
  FaCalendarCheck,
  FaPassport,
  FaBan,
  FaHeartbeat,
  FaCloudSunRain,
  FaBalanceScale,
  FaEnvelope,
  FaArrowRight,
} from "react-icons/fa";

export default function TermsAndConditionsComponent() {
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
            Booking Agreement & Travel Policies
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mt-2 tracking-tight">
            Terms & <span className="text-[#b31212]">Conditions</span>
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
            Please read these terms carefully before confirming a tour, trek, or custom travel arrangement with Bhutan Swallowtail Tours & Treks.
          </p>
        </div>
      </section>

      {/* 2. TERMS & CONDITIONS CARDS */}
      <section className="mx-auto w-[90%] max-w-5xl space-y-6">
        
        {/* Section 1: Scope & Agreement */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaFileContract className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              1. Scope of Agreement
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            By submitting a booking request, paying a trip deposit, or utilizing travel services arranged by <strong>Bhutan Swallowtail Tours & Treks</strong> (“the Company”), you agree to be bound by these Terms & Conditions alongside your written itinerary confirmation. If you book on behalf of a group or family, you confirm that you have the authority to accept these terms for all travelers listed on the reservation.
          </p>
        </div>

        {/* Section 2: Booking, Deposits & Payments */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaCalendarCheck className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              2. Reservations, Deposits & Final Payment
            </h2>
          </div>
          <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm text-gray-600 leading-relaxed">
            <li>
              <strong>Booking Confirmation:</strong> A reservation is confirmed upon receipt of your completed traveler details, passport copy, and the agreed initial deposit (alongside applicable Sustainable Development Fee and flight fare deposits).
            </li>
            <li>
              <strong>Balance Payment:</strong> Full balance payment is generally due at least <strong>30 to 45 days prior to arrival</strong> in Bhutan (or earlier during peak festival seasons such as Paro and Thimphu Tsechus) so that official visa clearance and hotel allocations can be finalized.
            </li>
            <li>
              <strong>Currency & Bank Fees:</strong> Quoted package rates are typically stated in USD unless otherwise specified in your invoice. Any international wire transfer or card processing fees are borne by the remitting traveler.
            </li>
          </ul>
        </div>

        {/* Section 3: Visas, SDF & Permits */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaPassport className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              3. Passports, Bhutan Visa & Sustainable Development Fee (SDF)
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            All international visitors (excluding eligible regional nationals governed by separate bilateral entry rules) require a valid Bhutanese tourist visa arranged prior to travel and a passport valid for at least <strong>6 months</strong> beyond the date of departure from Bhutan.
          </p>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Bhutan Swallowtail processes your visa and restricted-area trekking permits with the Department of Tourism once cleared funds are received. Government visa fees, Sustainable Development Fee (SDF) rates, and monument entry tariffs are subject to Royal Government of Bhutan regulations in force at the time of issuance.
          </p>
        </div>

        {/* Section 4: Cancellations & Amendments */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-4"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaBan className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              4. Cancellations, Date Changes & Refunds
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            All cancellation or date-amendment requests must be submitted in writing via email. Unless otherwise stipulated in your custom booking contract, standard cancellation terms apply to ground package costs as follows:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="font-bold text-gray-900 block">More than 45 Days Prior</span>
              <span className="text-gray-600 mt-1 block">
                Administrative fee plus any non-refundable airline or third-party vendor charges.
              </span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="font-bold text-gray-900 block">30 to 45 Days Prior</span>
              <span className="text-gray-600 mt-1 block">
                Typically 25%–50% of the ground package cost, plus non-refundable flight penalties.
              </span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="font-bold text-gray-900 block">Less than 30 Days / No-Show</span>
              <span className="text-gray-600 mt-1 block">
                Up to 100% of ground arrangement fees; unused services after arrival are non-refundable.
              </span>
            </div>
          </div>
          <p className="text-xs text-gray-500 leading-relaxed">
            *Note: Drukair and Bhutan Airlines tickets, luxury hotel bookings, and government SDF refunds follow the respective carrier, property, and Department of Tourism refund schedules.
          </p>
        </div>

        {/* Section 5: Travel Insurance, Health & Trekking */}
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          data-aos="fade-up"
        >
          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
                <FaHeartbeat className="text-sm" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                5. Travel Insurance & Fitness
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Comprehensive travel and medical insurance covering trip cancellation, baggage loss, medical treatment, and emergency helicopter evacuation (specifically covering high-altitude trekking elevations where applicable) is strongly recommended for all guests and mandatory for high-altitude treks. Travelers must disclose pre-existing medical conditions prior to departure.
            </p>
          </div>

          <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
                <FaCloudSunRain className="text-sm" />
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-gray-900">
                6. Weather, Flights & Force Majeure
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              Mountain weather in the Eastern Himalayas can occasionally affect flights into Paro International Airport, mountain passes, or trekking trails. Bhutan Swallowtail reserves the right to adjust routes, camps, or accommodations in the interest of guest safety. Additional hotel or transport expenses resulting from flight delays or force majeure events are borne by the traveler or claimed through travel insurance.
            </p>
          </div>
        </div>

        {/* Section 7: Responsible Tourism & Governing Law */}
        <div
          className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 space-y-3"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
              <FaBalanceScale className="text-base" />
            </div>
            <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
              7. Cultural Respect & Governing Law
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
            Guests agree to respect local customs, monastic dress codes, photography restrictions inside temples and dzongs, and environmental conservation guidelines throughout Bhutan. These Terms & Conditions are governed by the laws of the <strong>Kingdom of Bhutan</strong>, and any disputes shall fall under the jurisdiction of the courts in Thimphu.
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
                Need Clarification on Booking or Cancellation Terms?
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Last Updated: November 2026 · Contact our travel specialists before confirming your itinerary.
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