"use client";

import React from "react";
import { TestimonialsColumn } from "@/components/ui/testimonials-columns-1";
import { motion } from "motion/react";
import EyebrowLabel from "./ui/eyebrow-label";

const testimonials = [
  {
    text: "FAZL's office IT setup revolutionized our operations, streamlining our networks and cloud security. The cloud-based email system keeps us productive anywhere.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    name: "Briana Patton",
    role: "Operations Manager",
  },
  {
    text: "The FAZL support team is exceptional, guiding us through security setups and providing ongoing helpdesk assistance. Always fast and helpful.",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150",
    name: "Saman Malik",
    role: "Customer Support Lead",
  },
  {
    text: "Their robust firewall configuration and rapid response times have transformed our remote workflow, keeping client data fully secure.",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150",
    name: "Zainab Hussain",
    role: "Project Manager",
  },
  {
    text: "Our business communication improved with FAZL's fast, stable cloud migrations. We got positive feedback from all our office staff.",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150",
    name: "Farhan Siddiqui",
    role: "Marketing Director",
  },
  {
    text: "Using their managed IT services retainer, our network uptime and overall office productivity significantly improved. Outstanding team.",
    image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150",
    name: "Hassan Ali",
    role: "E-commerce Manager",
  },
];

const firstColumn = testimonials.slice(0, 2);
const secondColumn = testimonials.slice(2, 4);
const thirdColumn = testimonials.slice(4, 6);

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 md:py-28 border-t border-mist-blue/30 relative overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1200px] px-6 md:px-8 z-10 relative"
      >
        
        {/* Header */}
        <div className="flex flex-col items-center justify-center max-w-[540px] mx-auto text-center mb-16">
          <div className="flex justify-center mb-3">
            <EyebrowLabel>Testimonials</EyebrowLabel>
          </div>

          <h2 className="font-sora font-bold text-heading-lg sm:text-display text-midnight-navy leading-tight">
            What our users say
          </h2>
          <p className="font-dm-sans text-body text-steel-blue-gray mt-4 leading-relaxed">
            See how FAZL supports Singaporean SMEs, office spaces, and families with fast, jargon-free IT action.
          </p>
        </div>

        {/* Animated Columns */}
        <div className="flex justify-center gap-6 mt-10 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)] max-h-[740px] overflow-hidden">
          <TestimonialsColumn testimonials={firstColumn} duration={15} />
          <TestimonialsColumn testimonials={secondColumn} className="hidden md:block" duration={19} />
          <TestimonialsColumn testimonials={thirdColumn} className="hidden lg:block" duration={17} />
        </div>
      </motion.div>
    </section>
  );
}
