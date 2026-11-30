"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import AOS from "aos";
import "aos/dist/aos.css";
import {
  FaCompass,
  FaRoute,
  FaHiking,
  FaImages,
  FaBalanceScale,
  FaChevronRight,
  FaArrowRight,
} from "react-icons/fa";

const siteSections = [
  {
    title: "Main Navigation",
    subtitle: "Core pages and company overview",
    icon: FaCompass,
    links: [
      {
        label: "Home",
        href: "/",
        description: "Welcome to Bhutan Swallowtail, seasonal highlights, and featured journeys.",
      },
      {
        label: "About Us",
        href: "/about",
        description: "Our story, local Himalayan expertise, and licensed Bhutanese team.",
      },
      {
        label: "About Bhutan",
        href: "/aboutbhutan",
        description: "Culture, Gross National Happiness, geography, and travel essentials.",
      },
      {
        label: "Contact & Trip Inquiry",
        href: "/contact",
        description: "Request a custom itinerary, group quote, or travel consultation.",
      },
    ],
  },
  {
    title: "Tours & Trekking",
    subtitle: "Curated cultural journeys and Himalayan trails",
    icon: FaRoute,
    links: [
      {
        label: "Tour Packages",
        href: "/tour",
        description: "Cultural valley tours, festival departures, and spiritual pilgrimages.",
      },
      {
        label: "Trekking Expeditions",
        href: "/trek",
        description: "High-altitude Himalayan treks, alpine lakes, and mountain passes.",
      },
    ],
  },
  {
    title: "Visual Arts & Gallery",
    subtitle: "Photography and sacred Bhutanese artwork",
    icon: FaImages,
    links: [
      {
        label: "Photo Gallery & Artist Thoughts",
        href: "/gallery",
        description:
          "Browse Monasteries, Landscapes, Festivals, People & Culture, Trekking, and Zorig Chusum Hand Art paintings.",
      },
    ],
  },
  {
    title: "Legal & Compliance",
    subtitle: "Policies, disclosures, and booking terms",
    icon: FaBalanceScale,
    links: [
      {
        label: "Legal Notice",
        href: "/legal-notice",
        description: "Official licensing credentials, copyright terms, and regulatory disclosures.",
      },
      {
        label: "Privacy Policy",
        href: "/privacy-policy",
        description: "How we collect, protect, and handle guest inquiry and visa data.",
      },
      {
        label: "Terms & Conditions",
        href: "/terms-and-conditions",
        description: "Booking deposits, visa & SDF rules, cancellation tiers, and travel policies.",
      },
      {
        label: "Site Map",
        href: "/sitemap",
        description: "Complete directory of pages available on Bhutan Swallowtail.",
      },
    ],
  },
];

export default function SiteMapComponent() {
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
      <section className="mx-auto w-[90%] max-w-6xl text-center mb-12">
        <div data-aos="fade-up">
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#b31212]">
            Website Directory
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-gray-900 mt-2 tracking-tight">
            Site <span className="text-[#b31212]">Map</span>
          </h1>
          <p className="text-gray-600 text-sm sm:text-base max-w-2xl mx-auto mt-3 leading-relaxed">
            Explore every section of Bhutan Swallowtail Tours & Treks—from cultural tour packages and Himalayan treks to our gallery and legal disclosures.
          </p>
        </div>
      </section>

      {/* 2. DIRECTORY GRID */}
      <section className="mx-auto w-[90%] max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {siteSections.map((section, idx) => {
            const IconComponent = section.icon;
            return (
              <div
                key={section.title}
                className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col justify-between"
                data-aos="fade-up"
                data-aos-delay={(idx % 2) * 100}
              >
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-[#b31212] flex items-center justify-center shrink-0">
                      <IconComponent className="text-base" />
                    </div>
                    <div>
                      <h2 className="text-lg sm:text-xl font-extrabold text-gray-900">
                        {section.title}
                      </h2>
                      <p className="text-xs text-gray-500">{section.subtitle}</p>
                    </div>
                  </div>

                  <ul className="mt-5 divide-y divide-gray-100">
                    {section.links.map((item) => (
                      <li key={item.href} className="py-3.5 first:pt-2 last:pb-1">
                        <Link
                          href={item.href}
                          className="group flex items-start justify-between gap-3"
                        >
                          <div>
                            <span className="text-sm font-bold text-gray-900 group-hover:text-[#b31212] transition flex items-center gap-1.5">
                              <span>{item.label}</span>
                            </span>
                            <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                          <span className="w-7 h-7 rounded-full bg-slate-50 group-hover:bg-[#b31212] text-gray-400 group-hover:text-white flex items-center justify-center shrink-0 mt-0.5 transition">
                            <FaChevronRight className="text-[10px]" />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* 3. BOTTOM CTA STRIP */}
        <div
          className="mt-8 bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4"
          data-aos="fade-up"
        >
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="hidden sm:flex w-10 h-10 rounded-full bg-slate-100 text-[#b31212] items-center justify-center shrink-0">
              <FaHiking />
            </div>
            <div>
              <h3 className="text-sm sm:text-base font-bold text-gray-900">
                Looking for a Custom Bhutan Itinerary?
              </h3>
              <p className="text-xs text-gray-500 mt-0.5">
                Tell us your preferred travel dates and interests, and our team will design a personalized journey.
              </p>
            </div>
          </div>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#b31212] hover:bg-black text-white font-bold text-xs shadow transition shrink-0"
          >
            <span>Plan Your Trip</span>
            <FaArrowRight className="text-[10px]" />
          </Link>
        </div>
      </section>
    </main>
  );
}