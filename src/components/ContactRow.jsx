import React, { useState } from 'react';
import { Copy, Check, Mail, Phone, MapPin } from 'lucide-react';
import { profileData } from '../data/profile';

export default function ContactRow({ onShowToast }) {
  const [copiedKey, setCopiedKey] = useState(null);

  const copyToClipboard = (text, label, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    onShowToast?.(`Copied ${label} to clipboard!`);
    setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  return (
    <div className="space-y-7 pt-2 lg:pt-7 xl:pt-8">
      {/* Availability Headline */}
      <h3 className="font-sans font-bold text-lg sm:text-xl text-crispWhite leading-snug max-w-md">
        Open to full-time Python &amp; React developer roles, internships, and commercial web projects.
      </h3>

      {/* 3 Contact Rows with Clean Hairline Separators */}
      <div className="border-t border-b border-neutral-800/80 divide-y divide-neutral-800/80">
        {/* Row 1: Email */}
        <div className="py-4 sm:py-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-mutedSilver tracking-widest uppercase block">
              EMAIL
            </span>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-crimson shrink-0" />
              <span className="font-mono text-xs sm:text-sm text-crispWhite">
                {profileData.email}
              </span>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard(profileData.email, 'email', 'email')}
            aria-label="Copy Email"
            title="Copy Email"
            className="p-2 sm:p-2.5 rounded-lg border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 hover:border-neutral-700 text-silver hover:text-white transition-all shrink-0 flex items-center justify-center"
          >
            {copiedKey === 'email' ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Row 2: Phone / WhatsApp */}
        <div className="py-4 sm:py-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-mutedSilver tracking-widest uppercase block">
              PHONE / WHATSAPP
            </span>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-crimson shrink-0" />
              <span className="font-mono text-xs sm:text-sm text-crispWhite">
                {profileData.phone}
              </span>
            </div>
          </div>
          <button
            onClick={() => copyToClipboard(profileData.phoneRaw, 'phone number', 'phone')}
            aria-label="Copy Phone Number"
            title="Copy Phone Number"
            className="p-2 sm:p-2.5 rounded-lg border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 hover:border-neutral-700 text-silver hover:text-white transition-all shrink-0 flex items-center justify-center"
          >
            {copiedKey === 'phone' ? (
              <Check className="w-4 h-4 text-emerald-400" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* Row 3: Location */}
        <div className="py-4 sm:py-5 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-mutedSilver tracking-widest uppercase block">
              LOCATION
            </span>
            <div className="flex items-center gap-2.5">
              <MapPin className="w-4 h-4 text-crimson shrink-0" />
              <span className="font-mono text-xs sm:text-sm text-silver">
                {profileData.location}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Social Links with Crimson Arrows */}
      <div className="flex flex-wrap items-center gap-6 sm:gap-8 pt-6 font-mono text-xs sm:text-sm">
        <a
          href={profileData.github}
          target="_blank"
          rel="noreferrer"
          className="text-silver hover:text-white flex items-center gap-1.5 transition-colors group"
        >
          <span>GitHub</span>
          <span className="text-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
        </a>

        <a
          href={profileData.linkedin}
          target="_blank"
          rel="noreferrer"
          className="text-silver hover:text-white flex items-center gap-1.5 transition-colors group"
        >
          <span>LinkedIn</span>
          <span className="text-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
        </a>

        <a
          href="#resume"
          onClick={(e) => {
            e.preventDefault();
            onShowToast?.("Resume downloaded / opened!");
            window.open('/resume.pdf', '_blank');
          }}
          className="text-silver hover:text-white flex items-center gap-1.5 transition-colors group"
        >
          <span>Download Resume</span>
          <span className="text-crimson group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
        </a>
      </div>
    </div>
  );
}
