import React from "react";
import { motion } from "motion/react";
import EyebrowLabel from "./ui/eyebrow-label";
import Button from "./ui/button";
import PillTag from "./ui/pill-tag";
import { Check, ArrowRight } from "lucide-react";

export default function Solutions() {
  // TODO: client to confirm real WhatsApp number
  const whatsappNumber = "6588888888";
  
  const solutions = [
    {
      id: "office-setup-bundle",
      badge: "BUSINESS",
      badgeVariant: "neutral" as const,
      title: "New Office IT Setup",
      description: "Everything you need to launch a new workspace in Singapore. We manage the vendor relationships, cabling, mesh configuration, and domain setup so you can focus on day one.",
      features: [
        "On-site site survey & cabling layout design",
        "Network rack cabling, switch & firewall config",
        "Dual-WAN failover (keep internet online always)",
        "Google Workspace / Microsoft 365 migration",
        "Secure network access & VPN configuration",
        "Handover inspection & post-setup support",
      ],
      ctaText: "Get Office Setup",
      whatsappMsg: "Hi FAZL, I would like to get a quote/survey for a New Office IT Setup. Please let me know your availability!",
    },
    {
      id: "outsourced-it-retainer",
      badge: "BUSINESS",
      badgeVariant: "neutral" as const,
      title: "Outsourced IT Department",
      description: "Complete peace of mind for small & medium enterprises. We act as your internal IT team, monitoring devices, helping staff, and handling renewals without the overhead.",
      features: [
        "Unlimited remote helpdesk (Mon-Sat, 9am-6pm)",
        "On-site emergency dispatch with < 4hr SLA",
        "Proactive server, firewall, & backup monitoring",
        "Scam-proofing training & phishing simulations",
        "Hardware audit, inventory & license management",
        "Flexible monthly retainer (no long-term lock-in)",
      ],
      ctaText: "Get Retainer Quote",
      whatsappMsg: "Hi FAZL, I would like to enquire about your Outsourced IT Department retainer plans for my company.",
    },
    {
      id: "home-wifi-family",
      badge: "HOME",
      badgeVariant: "green-light" as const,
      title: "Home Wi-Fi & Family Tech",
      description: "Fast, reliable Wi-Fi that reaches every bedroom. Ideal for HDBs, condos, and landed properties. We are patient, clear, and take special care of family setups and senior-friendly tech.",
      features: [
        "Mesh Wi-Fi deployment (eliminate dead-zones)",
        "WFH desktop setup, docking, & monitor alignment",
        "Smart TV, TV box, Apple TV, & soundbar setup",
        "Secure cloud photo backup (Google/iCloud)",
        "Virus cleaning & slow PC optimization",
        "Patient, jargon-free walk-throughs for seniors",
      ],
      ctaText: "Get Home Wi-Fi Sorted",
      whatsappMsg: "Hi FAZL, I want to get my home Wi-Fi and family tech issues sorted. Can we discuss mesh setup/fixes?",
    },
  ];

  return (
    <section id="solutions" className="bg-white py-20 md:py-28 border-t border-mist-blue/30">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1200px] px-6 md:px-8"
      >
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <EyebrowLabel className="mb-3">Solutions</EyebrowLabel>
          <h2 className="font-sora font-bold text-heading-lg sm:text-display text-midnight-navy max-w-2xl leading-tight">
            Packaged for how you actually live and work.
          </h2>
        </div>

        {/* Solutions Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutions.map((sol) => (
            <div
              key={sol.id}
              className="flex flex-col justify-between bg-white border border-mist-blue/40 rounded-cards p-8 sm:p-10 shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div>
                <div className="flex justify-between items-center mb-4">
                  <PillTag variant={sol.badgeVariant}>{sol.badge}</PillTag>
                  <span className="font-ibm-plex-mono text-caption text-steel-blue-gray uppercase tracking-wider">
                    All-in-one
                  </span>
                </div>

                <h3 className="font-sora font-semibold text-heading text-midnight-navy mb-4">
                  {sol.title}
                </h3>

                <p className="font-dm-sans text-body-sm text-steel-blue-gray leading-relaxed mb-6">
                  {sol.description}
                </p>

                {/* Features List */}
                <ul className="flex flex-col gap-3.5 mb-8">
                  {sol.features.map((feat, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-body-sm text-slate-navy">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-secondary-green/10 text-secondary-green mt-0.5">
                        <Check className="h-3 w-3" strokeWidth={3} />
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Button */}
              <div className="mt-auto">
                <Button
                  variant="primary"
                  href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(sol.whatsappMsg)}`}
                  dataCta={`solution-wa-${sol.id}`}
                  className="w-full text-center py-4"
                  icon={<ArrowRight className="h-4 w-4" />}
                  iconPosition="right"
                >
                  {sol.ctaText}
                </Button>
              </div>
            </div>
          ))}
        </div>

      </motion.div>
    </section>
  );
}
