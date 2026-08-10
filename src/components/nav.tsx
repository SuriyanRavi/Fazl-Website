"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Button from "./ui/button";
import { Phone, Menu, X } from "lucide-react";

export default function Nav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on link click
  const handleLinkClick = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "Services", href: "#services" },
    { label: "Solutions", href: "#solutions" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Contact", href: "#contact" },
  ];

  // TODO: client to confirm real contact numbers
  const whatsappNumber = "6588888888";
  const phoneNumber = "+65 8888 8888";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi FAZL support, I'm visiting your website and have an IT enquiry!"
  )}`;

  return (
    <>
      <nav
        className={`sticky top-0 z-50 w-full bg-white transition-all duration-300 ${
          isScrolled ? "shadow-xl py-3" : "py-5"
        }`}
      >
        <div className="relative mx-auto max-w-[1200px] px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link
            href="#"
            className="flex items-center gap-2 group focus-visible:outline-2 focus-visible:outline-primary-blue rounded"
            aria-label="FAZL homepage"
          >
            <Image
              src="/images/logo/Fazl logo.png"
              alt="FAZL Logo"
              width={90}
              height={30}
              className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-103"
              priority
            />
          </Link>

          {/* Centered Company Name on Mobile */}
          <span className="md:hidden absolute left-1/2 -translate-x-1/2 font-sora font-extrabold text-lg text-midnight-navy tracking-wider select-none pointer-events-none">
            FAZL
          </span>
 
          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-dm-sans font-medium text-body text-slate-navy hover:text-primary-blue transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href={`tel:${whatsappNumber}`}
              className="flex items-center gap-2 font-dm-sans font-medium text-body text-midnight-navy hover:text-primary-blue transition-colors duration-200"
            >
              <Phone className="h-4 w-4" />
              <span>Call Us</span>
            </a>
            
            <Button
              variant="primary"
              href={whatsappUrl}
              dataCta="nav-whatsapp"
              icon={
                <Image
                  src="/icons/whatsapp.png"
                  alt="WhatsApp"
                  width={20}
                  height={20}
                  className="h-5 w-5 rounded-full object-cover shrink-0"
                />
              }
              iconPosition="left"
              size="sm"
            >
              WhatsApp Us
            </Button>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 text-midnight-navy hover:text-primary-blue transition-colors duration-200"
            aria-label="Toggle navigation menu"
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Overlay Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-midnight-navy p-6 text-white md:hidden">
          {/* Mobile Overlay Header */}
          <div className="relative flex items-center justify-between py-5 border-b border-white/10 mb-8">
            {/* Logo */}
            <Link
              href="#"
              onClick={handleLinkClick}
              className="flex items-center gap-2 group"
            >
              <Image
                src="/images/logo/Fazl logo.png"
                alt="FAZL Logo"
                width={90}
                height={30}
                className="h-8 w-auto object-contain transition-transform duration-200 group-hover:scale-103"
              />
            </Link>

            {/* Centered Company Name on Mobile Menu */}
            <span className="absolute left-1/2 -translate-x-1/2 font-sora font-extrabold text-lg text-white tracking-wider select-none pointer-events-none">
              FAZL
            </span>

            {/* Close Button */}
            <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-2 text-white hover:text-secondary-green transition-colors duration-200 cursor-pointer"
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Links List */}
          <div className="flex flex-col gap-4 text-left font-sora font-semibold text-subheading">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={handleLinkClick}
                className="py-3 border-b border-white/5 hover:text-secondary-green transition-colors duration-200 flex items-center justify-between"
              >
                <span>{link.label}</span>
                <span className="text-white/20 text-caption font-normal">→</span>
              </a>
            ))}
          </div>

          {/* Bottom Actions */}
          <div className="mt-auto flex flex-col gap-4 pb-4">
            <a
              href={`tel:${whatsappNumber}`}
              onClick={handleLinkClick}
              className="flex items-center justify-center gap-3 rounded-buttons border border-white/20 py-3.5 font-dm-sans font-medium text-body text-white hover:bg-white/10 transition-colors"
            >
              <Phone className="h-5 w-5 text-white/70" />
              <span>Call Support: {phoneNumber}</span>
            </a>
            
            <Button
              variant="primary"
              href={whatsappUrl}
              dataCta="mobile-nav-whatsapp"
              onClick={handleLinkClick}
              className="w-full py-4 text-center justify-center shadow-lg"
              icon={
                <Image
                  src="/icons/whatsapp.png"
                  alt="WhatsApp"
                  width={24}
                  height={24}
                  className="h-6 w-6 rounded-full object-cover shrink-0"
                />
              }
              iconPosition="left"
            >
              WhatsApp Us Now
            </Button>
            
            <p className="text-center text-caption text-white/50 mt-1">
              Usually replies within 15 minutes · Mon–Sat
            </p>
          </div>
        </div>
      )}
    </>
  );
}
