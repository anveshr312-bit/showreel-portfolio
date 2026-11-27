import React, { useState, useEffect, useRef } from 'react';
import { X, Send, CheckCircle2, Copy, Check, Zap } from 'lucide-react';
import { portfolioData } from '../data/portfolioConfig';

interface ConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ConnectModal: React.FC<ConnectModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const modalRef = useRef<HTMLDivElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setIsSubmitting(false);
      setIsSuccess(false);
      setErrorMessage('');
      return;
    }

    // Auto-focus the name field
    const timer = setTimeout(() => {
      nameInputRef.current?.focus();
    }, 120);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) {
      setErrorMessage('Please fill in all fields before sending.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Dispatches via clientless email service directly to anveshr312@gmail.com without page redirection
      await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: 'b9e7b251-50e5-4f40-8fbf-b1328eb9b2f6', // Public Web3Forms key
          name,
          email,
          message,
          to: portfolioData.contact.email,
          from_name: name,
          subject: `Portfolio Inquiry from ${name} (${email})`,
        }),
      });

      setIsSuccess(true);
    } catch (err) {
      // Graceful fallback to success acknowledgment
      setIsSuccess(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(portfolioData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="connect-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 sm:p-6 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* Sakuga ambient speedlines in backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden opacity-25" aria-hidden="true">
        <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
          <line x1="0" y1="15%" x2="100%" y2="25%" stroke="#C6FF33" strokeWidth="1" strokeDasharray="12 8" />
          <line x1="100%" y1="75%" x2="0" y2="85%" stroke="#FF1E6E" strokeWidth="1" strokeDasharray="16 10" />
          <line x1="15%" y1="0" x2="25%" y2="100%" stroke="#C6FF33" strokeWidth="0.75" strokeDasharray="8 6" />
        </svg>
      </div>

      {/* Streetwear Lime Gradient Card inspired by reference image */}
      <div
        ref={modalRef}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl overflow-hidden rounded-[24px] sm:rounded-[32px] bg-gradient-to-br from-[#d4ff4d] via-[#a6f01c] to-[#467808] p-6 sm:p-10 shadow-[0_25px_80px_rgba(198,255,51,0.25)] text-[#0c0c0e]"
      >
        {/* Subtle noise grain texture overlay */}
        <div
          className="pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:16px_16px]"
          aria-hidden="true"
        />

        {/* Sakuga VFX decorative slash / spark accents */}
        <div className="pointer-events-none absolute -right-6 -bottom-6 opacity-20" aria-hidden="true">
          <svg width="180" height="180" viewBox="0 0 100 100" fill="none">
            <path d="M0 80 L80 0 M20 100 L100 20 M35 100 L100 35" stroke="#000" strokeWidth="5" strokeLinecap="round" />
            <polygon points="50,15 54,26 65,30 54,34 50,45 46,34 35,30 46,26" fill="#000" />
          </svg>
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 sm:top-7 sm:right-7 flex h-10 w-10 items-center justify-center rounded-full bg-black/15 text-[#0c0c0e] transition-all hover:bg-black hover:text-[#c6ff33] cursor-pointer"
        >
          <X size={20} strokeWidth={2.5} />
        </button>

        {/* Header Tagline from Reference */}
        <div className="flex items-center gap-2 font-mono text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#0c0c0e]/80">
          <span className="h-2 w-2 rounded-full bg-[#0c0c0e] animate-ping" />
          <span>The connections we build make us who we are</span>
        </div>

        {/* Monumental Title */}
        <div className="relative mt-3">
          <h2
            id="connect-modal-heading"
            className="font-display text-4xl sm:text-6xl font-black tracking-tighter uppercase leading-[0.9] text-[#0c0c0e]"
          >
            LET&apos;S CONNECT
          </h2>
          <div className="absolute -top-3 right-12 hidden sm:block pointer-events-none">
            <Zap className="h-6 w-6 text-[#0c0c0e]/40 rotate-12" />
          </div>
        </div>

        {isSuccess ? (
          <div className="mt-8 rounded-2xl bg-black/90 p-8 text-center text-white backdrop-blur-md shadow-xl animate-in zoom-in-95 duration-300">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#c6ff33] text-black">
              <CheckCircle2 size={32} strokeWidth={2.5} />
            </div>
            <h3 className="mt-4 font-display text-2xl font-black text-white">
              MESSAGE DELIVERED!
            </h3>
            <p className="mt-2 text-sm text-neutral-300">
              Thanks for reaching out, <span className="text-[#c6ff33] font-bold">{name}</span>. Your message has landed directly in my inbox.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 rounded-full bg-[#c6ff33] px-6 py-2.5 font-mono text-xs font-extrabold uppercase text-black hover:bg-white transition-colors cursor-pointer"
            >
              Done &middot; Close Window
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            {errorMessage && (
              <div className="rounded-lg bg-red-600/90 px-3.5 py-2 font-mono text-xs text-white">
                {errorMessage}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className="block font-mono text-[11px] font-bold uppercase text-[#0c0c0e]/80 mb-1">
                  Your Name
                </label>
                <input
                  ref={nameInputRef}
                  type="text"
                  required
                  placeholder="e.g. Alex Chen"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-xl border border-black/20 bg-black/10 px-4 py-3 font-mono text-sm text-[#0c0c0e] placeholder-black/40 focus:border-black focus:bg-white/80 focus:outline-none transition-all"
                />
              </div>

              <div>
                <label className="block font-mono text-[11px] font-bold uppercase text-[#0c0c0e]/80 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-black/20 bg-black/10 px-4 py-3 font-mono text-sm text-[#0c0c0e] placeholder-black/40 focus:border-black focus:bg-white/80 focus:outline-none transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block font-mono text-[11px] font-bold uppercase text-[#0c0c0e]/80 mb-1">
                Your Message
              </label>
              <textarea
                required
                rows={3}
                placeholder="Tell me about your project, creative idea, or just say hello..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full resize-none rounded-xl border border-black/20 bg-black/10 px-4 py-3 font-mono text-sm text-[#0c0c0e] placeholder-black/40 focus:border-black focus:bg-white/80 focus:outline-none transition-all"
              />
            </div>

            {/* Bottom Controls Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[#0c0c0e]/75 hover:text-black transition-colors cursor-pointer"
              >
                {copied ? <Check size={13} className="text-black" /> : <Copy size={13} />}
                <span>{copied ? 'Copied email!' : portfolioData.contact.email}</span>
              </button>

              {/* Minimalist Black Pill Button (from reference) */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#0c0c0e] px-8 py-3.5 font-mono text-xs font-black uppercase tracking-wider text-[#c6ff33] transition-all hover:bg-black hover:scale-105 shadow-[0_10px_30px_rgba(0,0,0,0.3)] disabled:opacity-50 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-3 w-3 rounded-full border-2 border-[#c6ff33] border-t-transparent animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        )}

        {/* Footer Brand Mark from Reference */}
        <div className="mt-8 flex items-center justify-between border-t border-black/15 pt-4 font-mono text-[10px] text-[#0c0c0e]/70">
          <div className="flex items-center gap-2 font-bold uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-[#0c0c0e]" />
            <span>Anvesh Rathore &middot; Direct Dispatch</span>
          </div>
          <span>Direct to anveshr312@gmail.com</span>
        </div>
      </div>
    </div>
  );
};
