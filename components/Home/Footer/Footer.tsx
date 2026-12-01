import React from "react";
import Image from "next/image";
import Link from "next/link";
const Footer = () => {
  return (
    <div
      className="relative bg-cover bg-center bg-fixed bg-no-repeat text-white"
      style={{
        backgroundImage: "url('/images/footer-pattern.jpg')",
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Footer Content */}
      <div className="relative z-10 py-12 sm:py-16">
        {/* Main Footer Grid */}
        <div
          className="
        mx-auto grid w-[90%] max-w-7xl
        grid-cols-1
        gap-10
        sm:grid-cols-2
        md:grid-cols-2
        lg:grid-cols-4
        lg:gap-12
      "
        >
          {/* About */}
          <div className="space-y-5 text-center sm:text-left">
            <div className="flex h-16 items-center justify-center sm:justify-start">
              <Image
                src="/images/logo.png"
                alt="Photography Tours and Travel"
                width={180}
                height={65}
                priority
                className="sm:w-55 sm:h-auto"
              />
            </div>

            <p className="text-sm font-medium leading-6 text-white/80">
              Capture stunning Himalayan landscapes and vibrant culture.
            </p>
          </div>

          {/* Support */}
          <div className="space-y-4 text-center sm:text-left">
            <h2 className="text-lg font-bold text-white">Support</h2>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              Contact
            </p>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              <Link
                href="/legal-notice"
                className="text-gray-400 hover:text-white text-xs sm:text-sm transition"
              >
                Legal Notice
              </Link>
            </p>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              <Link
                href="/privacy-policy"
                className="text-gray-400 hover:text-white text-xs sm:text-sm transition"
              >
                Privacy Policy
              </Link>
            </p>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              <Link
                  href="/terms-and-conditions"
                  className="text-gray-400 hover:text-white text-xs sm:text-sm transition"
                >
                  Terms & Conditions
                </Link>
            </p>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
             <Link
              href="/sitemap"
              className="text-gray-400 hover:text-white text-xs sm:text-sm transition"
            >
              Site Map
            </Link>
            </p>
          </div>

          {/* Services */}
          <div className="space-y-4 text-center sm:text-left">
            <h2 className="text-lg font-bold text-white">Our Services</h2>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              <Link
  href="/about"
  className="block cursor-pointer text-sm text-white/80 hover:text-white transition"
>
  About Us
</Link>
            </p>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              <Link
                href="/about-bhutan"
                className="block cursor-pointer text-sm text-white/80 hover:text-white transition"
              >
                About Bhutan
              </Link>
            </p>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              <Link
                href="/travel-trip"
                className="block cursor-pointer text-sm text-white/80 hover:text-white transition"
              >
                Travel Trip
              </Link>
            </p>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              <Link
                href="/tour-packages"
                className="block cursor-pointer text-sm text-white/80 hover:text-white transition"
              >
                Tour Packages
              </Link>
            </p>

            <p className="cursor-pointer text-sm text-white/80 hover:text-white">
              <Link
                href="/contact"
                className="block cursor-pointer text-sm text-white/80 hover:text-white transition"
              >
                Contact
              </Link>
            </p>
          </div>

          {/* Connect */}
          <div className="space-y-4 text-center sm:text-left">
           



            <div className="mt-6 space-y-3">
              <p className="text-sm text-white/80">+97 5773280041</p>

               <p className="cursor-pointer text-sm text-white/80 hover:text-white">
                <Link href="http://facebook.com/share/1CdY1hn9wy/" target="_blank" className="text-gray-400 hover:text-white text-xs sm:text-sm transition">
                  Facebook
                </Link>
              </p>

              <p className="cursor-pointer text-sm text-white/80 hover:text-white">
                <Link href="https://www.instagram.com/photographytoursandtravels?utm_source=qr&jplx=MWVrN3NxbzVlYWtrMg%3D%3D" target="_blank" className="text-gray-400 hover:text-white text-xs sm:text-sm transition">
                  instagram
                </Link>
              </p>

              <p className="cursor-pointer text-sm text-white/80 hover:text-white">
                <Link href="https://www.linkedin.com/in/photography-tours-and-travels-b3434612b?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-xs sm:text-sm transition">
                  LinkedIn
                </Link>
              </p>

              <p className="cursor-pointer text-sm text-white/80 hover:text-white">
                <Link href="https://wa.me/975773280041" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-xs sm:text-sm transition">
                  WhatsApp: +975 77 32 80 41
                </Link>


              </p>

              <p className="cursor-pointer text-sm text-white/80 hover:text-white">
                <Link href="/wechat" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-xs sm:text-sm transition">
                  WeChat
                </Link>
              </p>

              <p className="cursor-pointer text-sm text-white/80 hover:text-white">
                <Link href=" https://www.tiktok.com/@purnalatestversion?_r=1&_t=ZS-9BqJr1B5o0a" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white text-xs sm:text-sm transition">
                  Tiktok
                </Link>
              </p>

             

            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mx-auto mt-10 w-[90%] max-w-7xl border-t border-white/30 pt-6">
          <p className="text-center text-sm text-white/70">
            © 2026 Photography Tours and Travel. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
