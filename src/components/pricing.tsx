import React from "react";
import { motion } from "motion/react";
import EyebrowLabel from "./ui/eyebrow-label";
import Button from "./ui/button";
import PillTag from "./ui/pill-tag";
import { Check } from "lucide-react";

export default function Pricing() {
  // TODO: client to confirm real WhatsApp number
  const whatsappNumber = "6588888888";

  const plans = [
    {
      id: "ad-hoc",
      name: "Home & Ad-hoc",
      price: "$120",
      period: "per visit",
      desc: "Perfect for one-off fixes, device setups, and resolving immediate network or PC issues.",
      popular: false,
      features: [
        "On-site troubleshoot & diagnostic",
        "Wi-Fi signal & mesh configuration",
        "Slow PC clean up & optimization",
        "Home printer & smart TV setup",
        "30-day post-visit support warranty",
        "Zero hidden transport charges",
      ],
      ctaText: "Book a Technician",
      whatsappMsg: "Hi FAZL, I would like to book a Home/Ad-hoc support visit.",
    },
    {
      id: "retainer",
      name: "Business IT Retainer",
      price: "$350",
      period: "per month",
      desc: "Ongoing support for growing SMEs. Unlimited remote assistance and rapid on-site dispatch.",
      popular: true,
      features: [
        "Unlimited remote & phone support",
        "On-site dispatch with < 4hr SLA response",
        "Continuous backup & security monitoring",
        "Antivirus & endpoint license management",
        "Monthly security & system health report",
        "Flexible, zero long-term lock-in contract",
      ],
      ctaText: "Get Retainer Support",
      whatsappMsg: "Hi FAZL, I'm interested in signing up/getting a quote for the Business IT Retainer plan.",
    },
    {
      id: "project",
      name: "Custom IT Project",
      price: "Custom",
      period: "quote",
      desc: "Structured, milestone-based IT projects. From office cabling to complete server migrations.",
      popular: false,
      features: [
        "Office cabling & patch panel setup",
        "Network rack, switch & firewall config",
        "Server room builds & secure migrations",
        "Multi-site VPN network architectures",
        "Complete vendor & ISP coordination",
        "Full documentation handed over to client",
      ],
      ctaText: "Get a Custom Quote",
      whatsappMsg: "Hi FAZL, I'd like to get a custom quote/site survey for an upcoming IT project or office setup.",
    },
  ];

  return (
    <section id="pricing" className="bg-frost-surface py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1200px] px-6 md:px-8"
      >
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <EyebrowLabel className="mb-3">Pricing</EyebrowLabel>
          <h2 className="font-sora font-bold text-heading-lg sm:text-display text-midnight-navy max-w-2xl leading-tight mb-4">
            Fair, upfront, no surprise invoices.
          </h2>
          <p className="font-dm-sans text-body text-steel-blue-gray max-w-lg leading-relaxed">
            Straightforward pricing aligned with our Zero Jargon promise. You'll always know what you're paying for.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-10">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between bg-white rounded-cards p-8 sm:p-10 transition-all duration-300 hover:shadow-xl ${
                plan.popular
                  ? "border-2 border-primary-blue shadow-lg -translate-y-2 lg:-translate-y-4"
                  : "border border-mist-blue/30"
              }`}
            >
              {/* Most Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <PillTag variant="emphasis">Most Popular</PillTag>
                </div>
              )}

              <div>
                <h3 className="font-sora font-semibold text-heading-sm text-slate-navy mb-2">
                  {plan.name}
                </h3>
                
                {/* Price Display */}
                <div className="flex items-baseline gap-1.5 my-6">
                  {plan.price !== "Custom" && (
                    <span className="font-ibm-plex-mono text-hero font-bold text-midnight-navy tracking-tight">
                      {plan.price}
                    </span>
                  )}
                  {plan.price === "Custom" && (
                    <span className="font-sora text-display font-bold text-midnight-navy tracking-tight">
                      {plan.price}
                    </span>
                  )}
                  <span className="font-dm-sans text-body-sm text-steel-blue-gray font-normal">
                    / {plan.period}
                  </span>
                </div>

                <p className="font-dm-sans text-body-sm text-steel-blue-gray leading-relaxed mb-6">
                  {plan.desc}
                </p>

                {/* Divider */}
                <div className="h-px bg-mist-blue/20 w-full mb-6" />

                {/* Features list */}
                <ul className="flex flex-col gap-3.5 mb-8">
                  {plan.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-body-sm text-slate-navy">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary-green/10 text-secondary-green mt-0.5">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA button */}
              <div className="mt-auto">
                <Button
                  variant={plan.popular ? "primary" : "ghost"}
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(plan.whatsappMsg)}`}
                  dataCta={`pricing-wa-${plan.id}`}
                  className={`w-full py-4 text-center ${
                    !plan.popular ? "border border-mist-blue/30 hover:border-primary-blue rounded-buttons text-primary-blue hover:bg-frost-surface font-semibold" : ""
                  }`}
                >
                  {plan.ctaText}
                </Button>
              </div>

            </div>
          ))}
        </div>

        {/* Client footnote */}
        <p className="font-dm-sans text-caption text-steel-blue-gray text-center max-w-2xl mx-auto">
          {/* TODO: client to confirm pricing details */}
          * Please note: Pricing shown above is illustrative and serves as a guideline. Final pricing is subject to confirmation based on site surveys, network complexity, and the number of active users/devices.
        </p>

      </motion.div>
    </section>
  );
}
