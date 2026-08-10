"use client";

import React from "react";
import Image from "next/image";

export default function WhatsAppFloat() {
  // TODO: client to confirm real WhatsApp number
  const whatsappNumber = "6588888888";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi FAZL, I need some quick IT support for my office/home!"
  )}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-secondary-green text-white shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group"
      aria-label="Chat with FAZL on WhatsApp"
      data-cta="float-whatsapp"
    >
      {/* Pulsing Outer Rings */}
      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary-green/50 opacity-75"></span>
      <span className="absolute inline-flex h-full w-full animate-pulse rounded-full bg-secondary-green/30 opacity-40"></span>

      {/* WhatsApp Icon */}
      <Image
        src="/icons/whatsapp.png"
        alt="WhatsApp"
        width={40}
        height={40}
        className="relative z-10 h-10 w-10 rounded-full object-cover transition-transform duration-200 group-hover:rotate-6 shadow-md"
      />
    </a>
  );
}
