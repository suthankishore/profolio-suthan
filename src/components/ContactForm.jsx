import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function ContactForm({ onShowToast }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'Freelance Project',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onShowToast?.("Please complete all required fields.");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      onShowToast?.("Message dispatched to Suthan Kishore!");
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiryType: 'Freelance Project',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    }, 600);
  };

  return (
    <div className="bg-[#0A0A0A] border border-crimson/25 rounded-2xl p-5 sm:p-8 lg:p-9 shadow-[0_0_20px_rgba(212,21,20,0.08)] transition-all duration-300 hover:border-crimson/40 hover:shadow-[0_0_25px_rgba(212,21,20,0.12)] space-y-5 sm:space-y-6">
      {/* Form Header */}
      <div>
        <p className="font-sans text-sm sm:text-base text-silver/85 leading-relaxed">
          Fill out the form below and I&apos;ll get back to you soon.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Topic Selector */}
        <div className="space-y-2.5">
          <label className="block font-mono text-[10px] sm:text-[11px] text-mutedSilver uppercase tracking-wider font-semibold">
            WHAT ARE WE DISCUSSING?
          </label>
          <div className="flex flex-nowrap sm:flex-wrap items-center gap-1.5 sm:gap-2.5">
            {['Full-Time Role', 'Internship', 'Freelance Project'].map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setFormData((prev) => ({ ...prev, inquiryType: option }))}
                className={`px-2 py-2 sm:px-4 sm:py-2 rounded-xl text-[10px] sm:text-sm font-sans whitespace-nowrap shrink-0 transition-all border ${
                  formData.inquiryType === option
                    ? 'border-crimson text-white bg-crimson/15 shadow-[0_0_12px_rgba(212,21,20,0.2)] font-medium'
                    : 'border-neutral-800 bg-neutral-900/50 text-neutral-400 hover:text-white hover:border-neutral-700'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        {/* Name */}
        <div className="space-y-1.5">
          <label className="block font-mono text-[10px] sm:text-[11px] text-mutedSilver uppercase tracking-wider font-semibold">
            YOUR NAME *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Anand Sharma"
            required
            className="w-full bg-[#111111] border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-crimson/80 focus:ring-1 focus:ring-crimson/80 transition-colors"
          />
        </div>

        {/* Email and Mobile Number side-by-side */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block font-mono text-[10px] sm:text-[11px] text-mutedSilver uppercase tracking-wider font-semibold">
              YOUR EMAIL *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="anand@company.com"
              required
              className="w-full bg-[#111111] border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-crimson/80 focus:ring-1 focus:ring-crimson/80 transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block font-mono text-[10px] sm:text-[11px] text-mutedSilver uppercase tracking-wider font-semibold">
              MOBILE NUMBER
            </label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full bg-[#111111] border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-crimson/80 focus:ring-1 focus:ring-crimson/80 transition-colors"
            />
          </div>
        </div>

        {/* Message */}
        <div className="space-y-1.5">
          <label className="block font-mono text-[10px] sm:text-[11px] text-mutedSilver uppercase tracking-wider font-semibold">
            MESSAGE *
          </label>
          <textarea
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell me about the role, team, or project scope..."
            required
            className="w-full bg-[#111111] border border-neutral-800 rounded-xl px-4 py-3 text-sm text-white placeholder-neutral-600 focus:outline-none focus:border-crimson/80 focus:ring-1 focus:ring-crimson/80 transition-colors resize-none min-h-[110px]"
          />
        </div>

        {/* Large Crimson Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 px-6 bg-crimson hover:bg-[#b51211] active:scale-[0.99] disabled:opacity-50 text-white font-mono text-xs sm:text-sm uppercase tracking-wider font-bold rounded-xl flex items-center justify-center gap-2 transition-all shadow-[0_4px_24px_rgba(212,21,20,0.35)] group"
        >
          {isSubmitting ? (
            <span>SENDING MESSAGE...</span>
          ) : submitted ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>MESSAGE SENT!</span>
            </>
          ) : (
            <>
              <span>SEND MESSAGE</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}
