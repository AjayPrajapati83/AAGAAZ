"use client";

import { Mail, Globe, Phone, ExternalLink } from "lucide-react";
import { INSTAGRAM_URL, EMAIL, WEBSITE_URL, LINKEDIN_URL, CONTACTS, VENUES } from "@/data/links";
import Image from "next/image";

// Simple SVG icons for social media
const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Footer() {
  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="relative z-10 border-t border-white/10" style={{ background: 'linear-gradient(180deg, var(--color-purple) 0%, var(--color-indigo) 100%)' }}>
      {/* Main Footer Content */}
      <div className="container mx-auto pb-20" style={{ paddingTop: '50px', paddingLeft: '32px', paddingRight: '32px' }}>
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* About */}
          <div className="flex flex-col items-start md:items-start">
            <div className="text-left w-full">
              {/* Lords Universal College Logo */}
              <div className="flex items-center gap-2" style={{ marginBottom: '2rem' }}>
                <Image
                  src="/images/lords-universal-college.png"
                  alt="Lords Universal College"
                  width={180}
                  height={45}
                  className="h-8 w-auto opacity-80"
                />
              </div>
              
              {/* AAGAAZ and MAYANAGARI Logos */}
              <div className="flex items-center gap-3" style={{ marginBottom: '2rem' }}>
                <Image
                  src="/images/aagaaz-logo-white.png"
                  alt="AAGAAZ Logo"
                  width={64}
                  height={64}
                  className="w-16 h-16 object-contain"
                />
                
                {/* Divider */}
                <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-[#F2C66D] to-transparent"></div>
                
                {/* MAYANAGARI Logo */}
                <Image
                  src="/images/mayanagari-logo.png"
                  alt="MAYANAGARI Logo"
                  width={120}
                  height={48}
                  className="h-12 w-auto object-contain"
                />
              </div>
              <p className="text-white/60 text-sm" style={{ marginBottom: '2rem' }}>
                30<sup>th</sup> &amp; 31<sup>st</sup> January 2027 · Lords Universal College
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-10 h-10 rounded-full glass-effect flex items-center justify-center text-white/70 group-hover:text-pink-400 transition-colors group-hover:scale-110">
                    <InstagramIcon />
                  </div>
                  <span className="text-white/70 group-hover:text-pink-400 transition-colors text-sm">aagaaz_lucm</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-start md:items-center w-full">
            <h3 className="text-xl font-bold text-white mb-6">Quick Links</h3>
            <ul className="space-y-4 text-left">
              <li>
                <a
                  href="#about"
                  onClick={(e) => handleNavClick(e, "#about")}
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="text-[#F2C66D]">→</span>
                  About
                </a>
              </li>
              <li>
                <a
                  href="#events"
                  onClick={(e) => handleNavClick(e, "#events")}
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="text-[#F2C66D]">→</span>
                  Events
                </a>
              </li>
              <li>
                <a
                  href="#schedule"
                  onClick={(e) => handleNavClick(e, "#schedule")}
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="text-[#F2C66D]">→</span>
                  Schedule
                </a>
              </li>
              <li>
                <a
                  href="#team"
                  onClick={(e) => handleNavClick(e, "#team")}
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="text-[#F2C66D]">→</span>
                  Team
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => handleNavClick(e, "#contact")}
                  className="text-white/60 hover:text-white transition-colors flex items-center gap-2"
                >
                  <span className="text-[#F2C66D]">→</span>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Event Details & Contact Combined */}
          <div className="flex flex-col items-start md:items-center w-full">
            <h3 className="text-xl font-bold text-white mb-6">Event Details</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} className="text-left">
              <li className="flex items-start gap-3 text-white/60">
                <span className="text-[#7FE7F0] font-medium text-sm">Theme:</span>
                <span className="text-sm">MAYANAGARI</span>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <span className="text-[#7FE7F0] font-medium text-sm">Dates:</span>
                <span className="text-sm">30-31 January 2027</span>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <span className="text-[#7FE7F0] font-medium text-sm">Day 1:</span>
                <span className="text-sm">{VENUES.day1.name}</span>
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <span className="text-[#7FE7F0] font-medium text-sm">Day 2:</span>
                <span className="text-sm">{VENUES.day2.name}</span>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="flex flex-col items-start md:items-center w-full">
            <h3 style={{ marginBottom: '10px' }} className="text-xl font-bold text-white">Contact Us</h3>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }} className="text-left">
              {CONTACTS.map((contact) => (
                <li key={contact.phone} className="flex items-start gap-3 text-white/60">
                  <Phone className="w-5 h-5 text-[#F2C66D] mt-1 shrink-0" />
                  <div>
                    <a
                      href={`tel:${contact.phone}`}
                      className="text-sm hover:text-[#F2C66D] transition-colors"
                    >
                      {contact.phone}
                    </a>
                    <p className="text-xs text-white/50">({contact.name})</p>
                  </div>
                </li>
              ))}
              <li className="flex items-start gap-3 text-white/60">
                <Mail className="w-5 h-5 text-[#F2C66D] mt-1 shrink-0" />
                <a
                  href={`mailto:${EMAIL}`}
                  className="text-sm hover:text-[#F2C66D] transition-colors break-all"
                >
                  {EMAIL}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Sponsors Section */}
        <div className="border-t border-white/10" style={{ paddingTop: '48px', marginTop: '16px', marginBottom: '48px' }}>
          <h3 className="text-xl font-bold text-[#F2C66D] font-[family-name:var(--font-subheading)] text-center mb-6">
            Our Sponsors
          </h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            <div className="relative group">
              <div className="absolute inset-0 bg-[#F2C66D]/10 rounded-xl blur-lg group-hover:blur-xl transition-all duration-300" />
              <div className="relative bg-white/5 backdrop-blur-sm border border-[#F2C66D]/20 rounded-xl p-6 hover:border-[#F2C66D]/40 transition-all duration-300">
                <Image
                  src="/sponsor-bake-haven.png"
                  alt="Bake Haven"
                  width={180}
                  height={80}
                  className="w-auto h-16 md:h-20 object-contain"
                />
              </div>
            </div>
            <div className="relative group">
              <div className="absolute inset-0 bg-[#F2C66D]/10 rounded-xl blur-lg group-hover:blur-xl transition-all duration-300" />
              <div className="relative bg-white/5 backdrop-blur-sm border border-[#F2C66D]/20 rounded-xl p-6 hover:border-[#F2C66D]/40 transition-all duration-300">
                <Image
                  src="/sponsor-pride-computer-education.png"
                  alt="Pride Computer Education"
                  width={180}
                  height={80}
                  className="w-auto h-16 md:h-20 object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Developer Credit */}
        <div className="w-full flex flex-col items-center gap-5 px-6" style={{ marginBottom: '32px' }}>
          {/* Developer Credit */}
          <div className="glass-effect rounded-full border border-red-400/30 hover:border-red-400/60 transition-all hover:scale-105" style={{ width: '280px', padding: '14px 20px' }}>
            <a
              href="https://www.linkedin.com/in/ajayprajapatii/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-1.5 text-white/90 hover:text-red-400 transition-colors"
            >
              <span className="text-white/70 text-xs font-medium whitespace-nowrap">Developed with</span>
              <span className="text-red-500 text-sm">❤️</span>
              <span className="text-white/70 text-xs font-medium whitespace-nowrap">by</span>
              <span className="font-bold text-sm bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent whitespace-nowrap">Ajay Prajapati</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10" style={{ paddingTop: '32px', paddingBottom: '0px' }}>
          <div className="flex items-center justify-center text-white/50 text-sm">
            <p>© 2027 All rights reserved to Lords Universal College.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
