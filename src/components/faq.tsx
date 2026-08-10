"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import EyebrowLabel from "./ui/eyebrow-label";
import { Plus, Minus } from "lucide-react";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Do you support both commercial offices and residential homes?",
      answer: "Yes, absolutely! We support both office set-ups (structural network cabling, business-grade firewalls, server racks, Microsoft 365 migrations) and residential environments (mesh Wi-Fi configuration for HDB flats, condos, or landed houses, PC clean-ups, printer connections, and smart TV tuning).",
    },
    {
      question: "What are your response times for emergency IT support?",
      answer: "Our remote response time via WhatsApp or email is usually under 15 minutes. For on-site emergencies (e.g. your company server goes down or office internet drops), businesses on our Managed IT Retainer have a guaranteed under-4-hour dispatch Service Level Agreement (SLA).",
    },
    {
      question: "What does your 'Zero Jargon Zone' promise mean?",
      answer: "It means we explain IT issues using simple everyday terms. Instead of throwing concepts like 'DHCP lease timeouts' or 'signal-to-noise ratios' at you, we say 'your mesh router is positioned too far from the bedroom wall, causing weak signals. Moving it 2 meters closer resolves the issue.' We want you to feel comfortable and informed.",
    },
    {
      question: "How do you charge? Are there hidden transport surcharges?",
      answer: "No hidden charges. For home support and ad-hoc troubleshooting, we charge a transparent flat rate starting from $120 per visit. There are zero additional travel or transport fees. For larger office installations or monthly retainers, we provide detailed, itemized quotes before any work begins.",
    },
    {
      question: "Can you help Migrate our company emails to Microsoft 365 or Google Workspace?",
      answer: "Yes. We manage the entire transition. We handle domain purchases, secure business DNS configurations, user migrations, and software licensing. We migrate your old inbox history safely so there is zero downtime or lost emails.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="bg-white py-20 md:py-28 border-t border-mist-blue/30">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[800px] px-6 md:px-8"
      >
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <EyebrowLabel className="mb-3">Questions? Zero Jargon, Promise.</EyebrowLabel>
          <h2 className="font-sora font-bold text-heading-lg sm:text-display text-midnight-navy max-w-2xl leading-tight">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordions */}
        <div className="flex flex-col border-t border-mist-blue/35">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={idx} className="border-b border-mist-blue/35">
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full flex items-center justify-between py-6 text-left group focus-visible:outline-2 focus-visible:outline-primary-blue cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="font-sora font-semibold text-body sm:text-subheading text-midnight-navy group-hover:text-primary-blue transition-colors duration-200">
                    {faq.question}
                  </span>
                  <span className="ml-4 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-frost-surface text-slate-navy group-hover:bg-primary-blue group-hover:text-white transition-all duration-200">
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                {/* Answer section */}
                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-56 pb-6 opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="font-dm-sans font-normal text-body text-steel-blue-gray leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </motion.div>
    </section>
  );
}
