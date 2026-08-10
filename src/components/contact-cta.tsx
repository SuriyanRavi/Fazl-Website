"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import Button from "./ui/button";
import EyebrowLabel from "./ui/eyebrow-label";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactCta() {
  const formRef = useRef<HTMLDivElement>(null);
  
  // Form fields
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");
  
  // State management
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMsg, setSuccessMsg] = useState("");

  // TODO: client to confirm contact credentials
  const whatsappNumber = "6588888888";
  const phoneNumber = "+65 8888 8888";
  const emailAddress = "hello@fazl.sg";
  const generalWhatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    "Hi FAZL, I would like to make an enquiry regarding your IT support services."
  )}`;

  // Event listener for auto-filling service selection
  useEffect(() => {
    const handleSelectService = (e: Event) => {
      const customEvent = e as CustomEvent<{ title: string; category: string }>;
      const { title, category } = customEvent.detail;
      
      // Auto-set the dropdown based on service category
      if (category === "business") {
        setService("business");
      } else if (category === "home") {
        setService("home");
      } else {
        setService("notsure");
      }
      
      // Auto-fill a helpful starter message
      setMessage(`Hi FAZL, I would like to get more information about: ${title}. Let me know how we can get started!`);
      
      // Scroll to the contact section smoothly
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    };

    window.addEventListener("select-service", handleSelectService);
    return () => window.removeEventListener("select-service", handleSelectService);
  }, []);

  const validateForm = () => {
    const tempErrors: Record<string, string> = {};
    if (!name.trim()) tempErrors.name = "Please enter your name";
    if (!phone.trim()) {
      tempErrors.phone = "Please enter your contact number";
    } else if (!/^[0-9+\s-]{8,15}$/.test(phone.trim())) {
      tempErrors.phone = "Please enter a valid phone number (e.g. 8123 4567)";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      tempErrors.email = "Please enter a valid email address";
    }
    if (!service) tempErrors.service = "Please select a service option";
    
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, email, service, message }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setSuccessMsg(data.message || "Thank you! We have received your query.");
        // Reset form
        setName("");
        setPhone("");
        setEmail("");
        setService("");
        setMessage("");
      } else {
        setStatus("error");
        setErrors({ server: data.error || "An error occurred. Please try again." });
      }
    } catch (err) {
      console.error(err);
      setStatus("error");
      setErrors({ server: "Failed to submit. Please check your connection and try again." });
    }
  };

  return (
    <section id="contact" ref={formRef} className="relative bg-midnight-navy py-20 md:py-28 overflow-hidden text-white">
      
      {/* Decorative floating green/blue blobs per brand energy releases */}
      <div className="absolute top-10 -right-20 -z-10 h-80 w-80 rounded-full bg-secondary-green/10 blur-3xl animate-pulse duration-[6000ms]" />
      <div className="absolute -bottom-20 -left-20 -z-10 h-80 w-80 rounded-full bg-primary-blue/15 blur-3xl" />
      <div className="absolute top-1/2 left-10 -z-10 h-6 w-6 rounded-full border border-secondary-green/20 rotate-12 hidden md:block" />
      <div className="absolute bottom-1/4 right-10 -z-10 h-10 w-10 border border-primary-blue/30 rounded-lg rotate-45 hidden md:block" />

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: false, amount: 0.15 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto max-w-[1200px] px-6 md:px-8"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-6 flex flex-col items-start text-left">
            <EyebrowLabel light className="mb-4">
              Get In Touch
            </EyebrowLabel>

            <h2 className="font-sora font-bold text-heading-lg sm:text-display text-white leading-tight mb-6">
              Let’s facilitate your IT — today.
            </h2>

            <p className="font-dm-sans text-body text-frost-surface/80 leading-relaxed mb-10 max-w-lg">
              Choose your preferred channel below or send a request via our secure portal. Our Singapore technicians will get back to you shortly.
            </p>

            {/* Direct Parallel CTA Channels */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:w-auto">
              <Button
                variant="primary"
                href={generalWhatsappUrl}
                dataCta="contact-direct-whatsapp"
                className="justify-center shadow-lg"
                icon={
                  <Image
                    src="/icons/whatsapp.png"
                    alt="WhatsApp"
                    width={22}
                    height={22}
                    className="h-5.5 w-5.5 rounded-full object-cover shrink-0"
                  />
                }
                iconPosition="left"
              >
                WhatsApp Us
              </Button>
              
              <Button
                variant="outline-white"
                href={`tel:${whatsappNumber}`}
                dataCta="contact-direct-call"
                className="justify-center"
              >
                📞 Call {phoneNumber}
              </Button>

              <Button
                variant="outline-white"
                href={`mailto:${emailAddress}`}
                dataCta="contact-direct-email"
                className="justify-center text-body-sm font-normal"
              >
                ✉️ Email Hello
              </Button>
            </div>

            <p className="text-caption text-steel-blue-gray mt-4">
              * WhatsApp & Phone support active Monday–Saturday, 9am–6pm.
            </p>
          </div>

          {/* Right Column: Floating White Form Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-cards p-8 sm:p-10 text-midnight-navy shadow-xl max-w-lg mx-auto">
              
              <h3 className="font-sora font-semibold text-heading text-midnight-navy mb-2">
                Send a Secure Enquiry
              </h3>
              <p className="font-dm-sans text-body-sm text-steel-blue-gray mb-6">
                Tell us what you need sorted, and we’ll respond within 15 minutes.
              </p>

              {/* Success Notification */}
              {status === "success" && (
                <div className="flex items-start gap-3 rounded-inputs bg-secondary-green/10 border border-secondary-green/20 p-4 mb-6 text-slate-navy animate-fade-in">
                  <CheckCircle2 className="h-5 w-5 text-secondary-green shrink-0 mt-0.5" />
                  <div className="text-body-sm font-dm-sans">
                    <p className="font-bold text-midnight-navy">Enquiry Sent!</p>
                    <p>{successMsg}</p>
                  </div>
                </div>
              )}

              {/* General/Server Error Notification */}
              {status === "error" && errors.server && (
                <div className="flex items-start gap-3 rounded-inputs bg-frost-surface border border-smoke-gray p-4 mb-6 text-slate-navy animate-fade-in">
                  <AlertCircle className="h-5 w-5 text-smoke-gray shrink-0 mt-0.5" />
                  <div className="text-body-sm font-dm-sans">
                    <p className="font-bold text-midnight-navy">Submission Failed</p>
                    <p className="text-steel-blue-gray">{errors.server}</p>
                  </div>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                
                {/* Name */}
                <div className="flex flex-col items-start gap-1">
                  <label htmlFor="name" className="font-dm-sans font-medium text-caption text-slate-navy">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
                    }}
                    placeholder="E.g. Cheryl Tan"
                    className={`w-full rounded-inputs border bg-white px-4 py-3 text-body-sm text-midnight-navy focus:outline-2 focus:outline-primary-blue ${
                      errors.name ? "border-smoke-gray focus:outline-smoke-gray" : "border-mist-blue focus:border-primary-blue"
                    }`}
                  />
                  {errors.name && <span className="text-[11px] text-smoke-gray font-medium pl-1">{errors.name}</span>}
                </div>

                {/* Phone */}
                <div className="flex flex-col items-start gap-1">
                  <label htmlFor="phone" className="font-dm-sans font-medium text-caption text-slate-navy">
                    Contact Number (WhatsApp preferred) *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={phone}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      if (errors.phone) setErrors((prev) => ({ ...prev, phone: "" }));
                    }}
                    placeholder="E.g. +65 8123 4567"
                    className={`w-full rounded-inputs border bg-white px-4 py-3 text-body-sm text-midnight-navy focus:outline-2 focus:outline-primary-blue ${
                      errors.phone ? "border-smoke-gray focus:outline-smoke-gray" : "border-mist-blue focus:border-primary-blue"
                    }`}
                  />
                  {errors.phone && <span className="text-[11px] text-smoke-gray font-medium pl-1">{errors.phone}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col items-start gap-1">
                  <label htmlFor="email" className="font-dm-sans font-medium text-caption text-slate-navy">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors((prev) => ({ ...prev, email: "" }));
                    }}
                    placeholder="cheryl.tan@company.sg"
                    className={`w-full rounded-inputs border bg-white px-4 py-3 text-body-sm text-midnight-navy focus:outline-2 focus:outline-primary-blue ${
                      errors.email ? "border-smoke-gray focus:outline-smoke-gray" : "border-mist-blue focus:border-primary-blue"
                    }`}
                  />
                  {errors.email && <span className="text-[11px] text-smoke-gray font-medium pl-1">{errors.email}</span>}
                </div>

                {/* Service Dropdown */}
                <div className="flex flex-col items-start gap-1">
                  <label htmlFor="service" className="font-dm-sans font-medium text-caption text-slate-navy">
                    IT Service Needed *
                  </label>
                  <select
                    id="service"
                    value={service}
                    onChange={(e) => {
                      setService(e.target.value);
                      if (errors.service) setErrors((prev) => ({ ...prev, service: "" }));
                    }}
                    className={`w-full rounded-inputs border bg-white px-4 py-3 text-body-sm text-midnight-navy focus:outline-2 focus:outline-primary-blue appearance-none ${
                      errors.service ? "border-smoke-gray focus:outline-smoke-gray" : "border-mist-blue focus:border-primary-blue"
                    }`}
                    style={{
                      backgroundImage: `url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%232b3a57' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e")`,
                      backgroundRepeat: "no-repeat",
                      backgroundPosition: "right 16px center",
                      backgroundSize: "16px",
                    }}
                  >
                    <option value="" disabled>Select an option...</option>
                    <option value="business">Business IT Services (Office Setup, Retainers, Cloud)</option>
                    <option value="home">Home IT Services (Mesh Wi-Fi, PC Fixes, Device Help)</option>
                    <option value="notsure">Not Sure / Other enquiry</option>
                  </select>
                  {errors.service && <span className="text-[11px] text-smoke-gray font-medium pl-1">{errors.service}</span>}
                </div>

                {/* Message */}
                <div className="flex flex-col items-start gap-1">
                  <label htmlFor="message" className="font-dm-sans font-medium text-caption text-slate-navy">
                    Describe your issue (Optional)
                  </label>
                  <textarea
                    id="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="E.g. We are moving to a new office and need networks cabled, routers set up, and Google Workspace configured."
                    rows={3}
                    className="w-full rounded-inputs border border-mist-blue bg-white px-4 py-3 text-body-sm text-midnight-navy focus:border-primary-blue focus:outline-2 focus:outline-primary-blue resize-none"
                  />
                </div>

                {/* Submit button (nested style: 8px border radius variant) */}
                <Button
                  type="submit"
                  disabled={status === "submitting"}
                  variant="primary"
                  dataCta="contact-form-submit"
                  roundedVariant="input"
                  className="w-full py-4 text-center mt-2 shadow-lg"
                  icon={status === "submitting" ? null : <Send className="h-4 w-4" />}
                  iconPosition="right"
                >
                  {status === "submitting" ? "Sending Request..." : "Send Request to FAZL"}
                </Button>

              </form>

            </div>
          </div>

        </div>
        </motion.div>
    </section>
  );
}
