"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import EyebrowLabel from "./ui/eyebrow-label";
import FeatureCard from "./ui/feature-card";
import {
  LifeBuoy,
  Network,
  Cloud,
  ShieldCheck,
  Globe,
  Cpu,
  Wifi,
  Laptop,
  Smartphone,
} from "lucide-react";

type ServiceCategory = "all" | "business" | "home";

interface ServiceItem {
  id: string;
  category: "BUSINESS" | "HOME";
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState<ServiceCategory>("business");

  const services: ServiceItem[] = [
    // Business Services
    {
      id: "managed-support",
      category: "BUSINESS",
      title: "Managed IT Support",
      description: "Your outsourced IT department. Unlimited helpdesk support, proactive maintenance, and expert tech advice without the headcount costs.",
      icon: <LifeBuoy className="h-5 w-5" />,
    },
    {
      id: "office-setup",
      category: "BUSINESS",
      title: "Office IT Setup",
      description: "From site survey to cabling, high-speed mesh Wi-Fi, secure firewalls, switches, and server room setup. Ready for day one operations.",
      icon: <Network className="h-5 w-5" />,
    },
    {
      id: "cloud-workspace",
      category: "BUSINESS",
      title: "Cloud & Workspace",
      description: "Seamless migrations to Microsoft 365 or Google Workspace. Custom business emails, cloud storage, and shared calendars configured correctly.",
      icon: <Cloud className="h-5 w-5" />,
    },
    {
      id: "continuity-security",
      category: "BUSINESS",
      title: "Continuity & Security",
      description: "Automatic backup solutions, data recovery, secure endpoint protection, and scam-proofing to keep client and employee data secure.",
      icon: <ShieldCheck className="h-5 w-5" />,
    },
    {
      id: "domain-web",
      category: "BUSINESS",
      title: "Email, Domain & Web",
      description: "Setup of professional domains, DNS records, business email signatures, and website hosting solutions with zero hassle.",
      icon: <Globe className="h-5 w-5" />,
    },
    {
      id: "hardware-procurement",
      category: "BUSINESS",
      title: "Hardware & Software",
      description: "Hassle-free procurement and provisioning of commercial-grade laptops, switches, firewalls, and licensed software.",
      icon: <Cpu className="h-5 w-5" />,
    },
    // Home Services
    {
      id: "home-wifi",
      category: "HOME",
      title: "Home Network & Wi-Fi",
      description: "Mesh Wi-Fi deployment, router configuration, and dead-zone elimination for HDBs, condos, and landed properties. Seamless streaming in every room.",
      icon: <Wifi className="h-5 w-5" />,
    },
    {
      id: "home-it-wfh",
      category: "HOME",
      title: "Home IT & WFH Setup",
      description: "Slow PC optimization, virus/malware removal, printer setups, and ergonomic Work-From-Home monitor and docking configurations.",
      icon: <Laptop className="h-5 w-5" />,
    },
    {
      id: "device-training",
      category: "HOME",
      title: "Device Setup & Training",
      description: "Friendly tech support for phones, smart TVs, Apple TVs, and cloud photo backups. Patient, step-by-step guidance tailored for seniors and families.",
      icon: <Smartphone className="h-5 w-5" />,
    },
  ];

  const filteredServices =
    activeCategory === "all"
      ? services
      : services.filter((s) => s.category.toLowerCase() === activeCategory);

  const handleSelectService = (title: string, category: "BUSINESS" | "HOME") => {
    // Dispatch custom event to let the contact form component know which service was selected
    const event = new CustomEvent("select-service", {
      detail: { title, category: category === "BUSINESS" ? "business" : "home" },
    });
    window.dispatchEvent(event);
  };

  return (
    <section id="services" className="bg-frost-surface py-20 md:py-28">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1200px] px-6 md:px-8"
      >
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <EyebrowLabel className="mb-3">What We Do</EyebrowLabel>
          <h2 className="font-sora font-bold text-heading-lg sm:text-display text-midnight-navy max-w-2xl leading-tight">
            Everything IT, handled — for your office or your home.
          </h2>
          
          {/* Segmented Filter Control */}
          <div className="mt-8 inline-flex rounded-full border border-mist-blue bg-white p-1 shadow-sm">
            <button
              onClick={() => setActiveCategory("business")}
              className={`rounded-full px-6 py-2.5 font-dm-sans text-body-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === "business"
                  ? "bg-primary-blue text-white shadow-md"
                  : "text-slate-navy hover:text-primary-blue"
              }`}
            >
              For Business
            </button>
            <button
              onClick={() => setActiveCategory("home")}
              className={`rounded-full px-6 py-2.5 font-dm-sans text-body-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === "home"
                  ? "bg-primary-blue text-white shadow-md"
                  : "text-slate-navy hover:text-primary-blue"
              }`}
            >
              For Home
            </button>
            <button
              onClick={() => setActiveCategory("all")}
              className={`rounded-full px-6 py-2.5 font-dm-sans text-body-sm font-semibold transition-all duration-200 cursor-pointer ${
                activeCategory === "all"
                  ? "bg-primary-blue text-white shadow-md"
                  : "text-slate-navy hover:text-primary-blue"
              }`}
            >
              Show All
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {filteredServices.map((service) => (
            <FeatureCard
              key={service.id}
              category={service.category}
              categoryVariant={service.category === "BUSINESS" ? "neutral" : "green-light"}
              title={service.title}
              description={service.description}
              linkText="Get this sorted"
              linkHref="#contact"
              icon={service.icon}
              bgVariant="white"
              dataCta={`service-sort-${service.id}`}
              onClick={() => handleSelectService(service.title, service.category)}
            />
          ))}
        </div>

      </motion.div>
    </section>
  );
}
