import React from "react";
import { motion } from "motion/react";
import EyebrowLabel from "./ui/eyebrow-label";

export default function HowItWorks() {
  const steps = [
    {
      num: "01",
      title: "Message us",
      desc: "Send a quick WhatsApp or submit our 30-second form describing your issue. No IT terminology required.",
    },
    {
      num: "02",
      title: "Free assessment",
      desc: "We review your problem (or do a free on-site survey for offices) and give you a clear, upfront quote.",
    },
    {
      num: "03",
      title: "We fix / set up",
      desc: "Our local tech arrives and handles it. We walk you through what we did in plain, everyday English.",
    },
    {
      num: "04",
      title: "Ongoing support",
      desc: "We verify everything works flawlessly. For businesses, we monitor networks to prevent issues before they occur.",
    },
  ];

  return (
    <section className="bg-white py-20 md:py-28 overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1280px] px-6 md:px-8"
      >
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <EyebrowLabel className="mb-3">Our Process</EyebrowLabel>
          <h2 className="font-sora font-bold text-heading-lg sm:text-display text-midnight-navy max-w-2xl leading-tight">
            Four simple steps to absolute tech peace of mind.
          </h2>
        </div>

        {/* Steps Strip */}
        <div className="relative">
          <div className="flex flex-col lg:flex-row items-stretch justify-between gap-6 lg:gap-0 relative z-10">
            {steps.map((step, idx) => (
              <React.Fragment key={idx}>
                {/* Step Card */}
                <div className="flex-1 flex flex-col items-center lg:items-start text-center lg:text-left group w-full bg-frost-surface rounded-cards p-8 sm:p-10 border border-mist-blue/20 hover:border-primary-blue/30 hover:shadow-xl transition-all duration-300">
                  
                  {/* Step Title */}
                  <h3 className="font-sora font-semibold text-heading text-midnight-navy mb-3 group-hover:text-primary-blue transition-colors duration-200">
                    {step.title}
                  </h3>

                  {/* Step Desc */}
                  <p className="font-dm-sans text-body-sm text-steel-blue-gray leading-relaxed max-w-xs">
                    {step.desc}
                  </p>
                </div>

                {/* Centered Right Arrow (only between steps) */}
                {idx < steps.length - 1 && (
                  <div className="hidden lg:flex items-center justify-center px-2 self-center">
                    <svg
                      className="h-6 w-12 text-black shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 48 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M4 12h40M36 6l8 6-8 6"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

      </motion.div>
    </section>
  );
}
