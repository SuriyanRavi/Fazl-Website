"use client";

import { motion } from "motion/react";
import EyebrowLabel from "./ui/eyebrow-label";
import StatsCounter from "./section/StatsCounter";

export default function TrustStrip() {
  const stats = [
    {
      value: 4,
      prefix: "< ",
      suffix: " HRS",
      label: "Average Response Time",
      desc: "Fast dispatch across Singapore",
    },
    {
      value: 100,
      prefix: "",
      suffix: "+",
      label: "Sites Set Up & Configured",
      desc: "Offices & homes managed",
    },
    {
      value: 24,
      prefix: "",
      suffix: "/7",
      label: "Monitored IT Support",
      desc: "Always on, always proactive",
    },
    {
      value: 100,
      prefix: "",
      suffix: "%",
      label: "Local SG Technicians",
      desc: "Zero outsourcing, local expertise",
    },
  ];

  return (
    <section className="w-full bg-white border-y border-mist-blue/35">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto w-full max-w-[1000px] px-6 py-12 md:px-8 md:py-14"
      >
        {/* Eyebrow */}
        <div className="mb-10 flex justify-center md:mb-11">
          <EyebrowLabel>
            Trusted by Businesses and Families Across Singapore
          </EyebrowLabel>
        </div>

        {/* Stats */}
        <div className="grid w-full grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4 md:gap-x-8 md:gap-y-0">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center gap-1 text-center"
            >
              {/* Animated number */}
              <div className="font-sora font-bold text-heading-lg leading-none tracking-tight text-primary-blue sm:text-display tabular-nums">
                <StatsCounter
                  value={stat.value}
                  prefix={stat.prefix}
                  suffix={stat.suffix}
                />
              </div>

              {/* Label */}
              <div className="mt-1 font-dm-sans text-body-sm font-medium text-midnight-navy">
                {stat.label}
              </div>

              {/* Description */}
              <div className="font-dm-sans text-caption text-steel-blue-gray">
                {stat.desc}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}