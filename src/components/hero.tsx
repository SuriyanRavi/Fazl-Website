"use client";

import React from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Button from "./ui/button";
import EyebrowLabel from "./ui/eyebrow-label";
import { Phone, CheckCircle2 } from "lucide-react";

export default function Hero() {
  // TODO: client to confirm real contact numbers
  const whatsappNumber = "6588888888";
  const phoneNumber = "+65 8888 8888";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi FAZL support, my internet/device is having issues and I need fast help!"
  )}`;

  return (
    <section className="relative overflow-hidden py-16 md:py-24 bg-white">
      {/* Hero Background Image */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <Image
          src="/images/evolution-office/hero/hero.png"
          alt="Evolution Office Background"
          fill
          priority
          className="object-cover object-center"
        />
        {/* Soft overlay mask to ensure WCAG AA contrast for text */}
        <div className="absolute inset-0 bg-white/90" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          
          {/* Left Column: Heading and CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-start text-left lg:col-span-7"
          >
            <EyebrowLabel className="mb-4">
              IT Support for Businesses & Homes in Singapore
            </EyebrowLabel>

            <h1 className="font-sora font-bold text-display sm:text-hero text-midnight-navy leading-[1.1] tracking-tight mb-6">
              IT that just works — facilitated{" "}
              <span className="text-secondary-green underline decoration-secondary-green/30 decoration-wavy underline-offset-8">
                fast
              </span>
              , explained in plain English.
            </h1>

            <p className="font-dm-sans font-normal text-subheading text-steel-blue-gray leading-relaxed mb-8 max-w-xl">
              We provide <strong>F</strong>acilitated, <strong>A</strong>ffordable action in a <strong>Z</strong>ero jargon zone, run by a friendly <strong>L</strong>ocal Singapore team. No slow queues, no tech-speak—just solutions.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 w-full sm:w-auto mb-3">
              <Button
                variant="primary"
                href={whatsappUrl}
                dataCta="hero-whatsapp"
                className="w-full sm:w-auto shadow-md"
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
                Chat with us on WhatsApp
              </Button>
              
              <a
                href={`tel:${whatsappNumber}`}
                className="inline-flex items-center justify-center gap-2 py-3.5 px-4 font-dm-sans font-medium text-body text-primary-blue hover:text-primary-blue/80 transition-colors"
                data-cta="hero-call"
              >
                <Phone className="h-4 w-4" />
                <span>or call {phoneNumber}</span>
              </a>
            </div>

            {/* Trust microcopy */}
            <p className="font-dm-sans text-caption text-steel-blue-gray flex items-center gap-1 pl-1">
              <span>Usually replies within 15 minutes · Mon–Sat (9am–6pm)</span>
            </p>
          </motion.div>

          {/* Right Column: Floating Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.15 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5 relative w-full"
          >
            <div className="absolute -inset-4 bg-gradient-to-tr from-secondary-green/10 to-primary-blue/5 rounded-cards opacity-60 blur-2xl" />
            
            {/* Interactive Mockup */}
            <div className="relative w-full max-w-[380px] rounded-cards bg-white border border-mist-blue/30 shadow-xl rotate-1 hover:rotate-0 transition-transform duration-300 overflow-hidden">
              
              {/* Mockup Header */}
              <div className="bg-midnight-navy px-4 py-3.5 text-white flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* Status Indicator Avatar */}
                  <div className="relative h-9 w-9 rounded-full bg-primary-blue flex items-center justify-center font-sora font-semibold text-body-sm text-white">
                    F
                  </div>
                  <div>
                    <h4 className="font-sora font-semibold text-body-sm leading-none">FAZL Support</h4>
                    <p className="text-caption text-secondary-green font-medium mt-0.5">Technician online</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-white/40"></div>
                  <div className="h-1.5 w-1.5 rounded-full bg-white/40"></div>
                  <div className="h-1.5 w-1.5 rounded-full bg-white/40"></div>
                </div>
              </div>

              {/* Mockup Chat Body */}
              <div className="p-4 bg-frost-surface flex flex-col gap-4 min-h-[260px] justify-end">
                {/* Incoming message */}
                <div className="self-start max-w-[85%] rounded-[18px] rounded-tl-sm bg-white p-3 shadow-sm text-slate-navy text-body-sm leading-snug">
                  <p className="font-dm-sans">My office Wi-Fi keeps dropping in the meeting room. Help! 😭</p>
                  <span className="block text-right text-[10px] text-steel-blue-gray mt-1">11:02 AM</span>
                </div>

                {/* Status Indicator */}
                <div className="self-end max-w-[85%] rounded-[18px] rounded-tr-sm bg-primary-blue text-white p-3 shadow-sm text-body-sm leading-snug">
                  <div className="flex items-center gap-1.5 mb-1 text-white/90 font-medium text-[11px] uppercase tracking-wider">
                    <CheckCircle2 className="h-3 w-3 text-secondary-green" />
                    <span>FAZL Fast Fix</span>
                  </div>
                  <p className="font-dm-sans">We’re on it. Let's get this sorted today. Sending a tech down to audit. We'll be there by 11:30 AM!</p>
                  <span className="block text-right text-[10px] text-white/70 mt-1">11:04 AM</span>
                </div>

                {/* Active Typing Indicator */}
                <div className="self-start max-w-[85%] rounded-[18px] rounded-tl-sm bg-white px-4 py-2.5 shadow-sm text-steel-blue-gray text-caption flex items-center gap-1.5">
                  <span className="font-medium">FAZL support typing</span>
                  <span className="flex gap-0.5 items-center mt-1">
                    <span className="h-1 w-1 bg-steel-blue-gray rounded-full animate-bounce delay-100"></span>
                    <span className="h-1 w-1 bg-steel-blue-gray rounded-full animate-bounce delay-200"></span>
                    <span className="h-1 w-1 bg-steel-blue-gray rounded-full animate-bounce delay-300"></span>
                  </span>
                </div>
              </div>

              {/* Mockup Footer Input */}
              <div className="p-3 bg-white border-t border-mist-blue/20 flex items-center justify-between gap-2">
                <div className="flex-1 bg-frost-surface rounded-full px-4 py-2 text-caption text-steel-blue-gray font-dm-sans">
                  Type a reply...
                </div>
                <div className="h-8 w-8 rounded-full bg-primary-blue flex items-center justify-center text-white shrink-0">
                  <svg className="h-4.5 w-4.5 rotate-45" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path>
                  </svg>
                </div>
              </div>

            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}