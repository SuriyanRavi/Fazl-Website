import React from "react";
import Link from "next/link";
import { CheckSquare } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-midnight-navy text-white/70 py-16 font-dm-sans border-t border-white/10">
      <div className="mx-auto max-w-[1200px] px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10 mb-12">
          {/* Logo & Branding */}
          <div className="md:col-span-2 flex flex-col gap-4">
            <Link
              href="#"
              className="flex items-center gap-2 text-heading font-sora font-bold text-white group"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-secondary-green text-white">
                <CheckSquare className="h-5 w-5" strokeWidth={2.5} />
              </div>
              <span className="tracking-tight text-white">
                FAZL<span className="text-secondary-green">.</span>
              </span>
            </Link>
            
            <p className="text-body-sm leading-relaxed max-w-sm">
              We facilitate fast, affordable IT action with zero jargon. End-to-end support for business offices and home networks across Singapore.
            </p>
            <div className="text-caption text-steel-blue-gray mt-2">
              <p>FAZL Pte. Ltd. (Singapore)</p>
              {/* TODO: client to confirm UEN */}
              <p>Company UEN: 202612345Z</p>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="font-sora font-semibold text-body-sm text-white mb-4 uppercase tracking-wider">
              Services
            </h4>
            <ul className="flex flex-col gap-2.5 text-body-sm">
              <li>
                <a href="#services" className="hover:text-white transition-colors">Managed Support</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Office IT Setup</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Mesh Wi-Fi & Internet</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Cloud Migrations</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Security & Scam Proofing</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sora font-semibold text-body-sm text-white mb-4 uppercase tracking-wider">
              Solutions
            </h4>
            <ul className="flex flex-col gap-2.5 text-body-sm">
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">New Office Setup Bundle</a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">Outsourced IT Retainer</a>
              </li>
              <li>
                <a href="#solutions" className="hover:text-white transition-colors">Home Wi-Fi & Family Tech</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-sora font-semibold text-body-sm text-white mb-4 uppercase tracking-wider">
              Company
            </h4>
            <ul className="flex flex-col gap-2.5 text-body-sm">
              <li>
                <a href="#testimonials" className="hover:text-white transition-colors">Our Reviews</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-white transition-colors">FAQ & Support</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Get in touch</a>
              </li>
              <li>
                <span className="text-smoke-gray">Careers (Coming soon)</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-caption text-steel-blue-gray">
          <p>© {currentYear} FAZL Pte. Ltd. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
