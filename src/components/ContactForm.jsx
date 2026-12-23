import React, { useState } from 'react';
import emailjs from '@emailjs/browser';
import { CheckCircle2, AlertCircle } from 'lucide-react';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || '';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || '';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || '';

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
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    if (errorMsg) setErrorMsg('');
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      onShowToast?.("Please complete all required fields.");
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      const msg = "EmailJS is not configured yet. Please add your Service ID, Template ID, and Public Key.";
      setErrorMsg(msg);
      onShowToast?.(msg);
      return;
    }

    setIsSubmitting(true);
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.name.trim(),
          name: formData.name.trim(),
          from_email: formData.email.trim(),
          email: formData.email.trim(),
          reply_to: formData.email.trim(),
          phone: formData.phone.trim() || 'Not provided',
          inquiry_type: formData.inquiryType,
          message: formData.message.trim(),
          to_name: 'Suthan Kishore',
          to_email: 'suthankishore001@gmail.com'
        },
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setSubmitted(true);
      onShowToast?.("Message sent to suthankishore001@gmail.com!");
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiryType: 'Freelance Project',
        message: ''
      });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err) {
      console.error('EmailJS send error:', err);
      const msg = "Failed to send message right now. Please try again or email directly.";
      setErrorMsg(msg);
      onShowToast?.(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-[#0D0B0C] sm:bg-[#0A0A0A] border border-crimson/55 sm:border-crimson/25 rounded-2xl p-5 sm:p-8 lg:p-9 shadow-[0_0_26px_rgba(212,21,20,0.22)] sm:shadow-[0_0_20px_rgba(212,21,20,0.08)] transition-all duration-300 hover:border-crimson/40 hover:shadow-[0_0_25px_rgba(212,21,20,0.12)] space-y-5 sm:space-y-6">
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

        {errorMsg && (
          <div className="flex items-start gap-2 rounded-xl border border-crimson/50 bg-crimson/10 px-3.5 py-2.5 text-xs text-crimson font-sans">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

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
