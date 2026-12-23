import React, { useState } from 'react';
import { Copy, Check, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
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
        <div className="py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1 min-w-0">
            <span className="font-mono text-[10px] text-mutedSilver tracking-widest uppercase block">
              EMAIL
            </span>
            <a
              href={`mailto:${profileData.email}?subject=Portfolio%20Inquiry`}
              className="group flex items-center gap-2.5 min-w-0"
            >
              <Mail className="w-4 h-4 text-crimson shrink-0 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-mono text-xs sm:text-sm text-crispWhite group-hover:text-crimson transition-colors truncate">
                {profileData.email}
              </span>
            </a>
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
        <div className="py-4 sm:py-5 flex items-center justify-between gap-3 sm:gap-4">
          <div className="space-y-1 min-w-0">
            <span className="font-mono text-[10px] text-mutedSilver tracking-widest uppercase block">
              PHONE / WHATSAPP
            </span>
            <a
              href={`https://wa.me/${profileData.phoneRaw.replace(/[^0-9]/g, '')}`}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 min-w-0"
            >
              <Phone className="w-4 h-4 text-crimson shrink-0 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-mono text-xs sm:text-sm text-crispWhite group-hover:text-crimson transition-colors truncate">
                {profileData.phone}
              </span>
            </a>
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

        {/* Row 3: LinkedIn */}
        <div className="py-4 sm:py-5 flex items-center justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <span className="font-mono text-[10px] text-mutedSilver tracking-widest uppercase block">
              LINKEDIN
            </span>
            <a
              href={profileData.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-2.5 min-w-0"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="w-4 h-4 text-crimson shrink-0 group-hover:scale-110 transition-transform duration-200"
                aria-hidden="true"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect width="4" height="12" x="2" y="9" />
                <circle cx="4" cy="4" r="2" />
              </svg>
              <span className="font-mono text-xs sm:text-sm text-crispWhite group-hover:text-crimson transition-colors truncate">
                linkedin.com/in/suthan-k2005
              </span>
            </a>
          </div>
          <a
            href={profileData.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="Open LinkedIn Profile"
            title="Open LinkedIn Profile"
            className="p-2 sm:p-2.5 rounded-lg border border-neutral-800 bg-neutral-900/60 hover:bg-neutral-800 hover:border-neutral-700 text-silver hover:text-white transition-all shrink-0 flex items-center justify-center"
          >
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Row 4: Location */}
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
    </div>
  );
}
