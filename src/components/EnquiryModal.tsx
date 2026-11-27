import React, { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import { portfolioConfig } from '../data/portfolioConfig';
import {
  SakugaActionButton,
  SakugaInputControl,
  useSakugaToast,
} from './sakuga/SakugaControls';

interface EnquiryModalProps {
  isOpen: boolean;
  initialScope: string;
  onClose: () => void;
  onDownloadProfile: () => void;
}

export const EnquiryModal: React.FC<EnquiryModalProps> = ({
  isOpen,
  initialScope,
  onClose,
  onDownloadProfile,
}) => {
  const { showToast } = useSakugaToast();
  const [senderName, setSenderName] = useState('');
  const [senderOrg, setSenderOrg] = useState('');
  const [scope, setScope] = useState(initialScope);
  const [message, setMessage] = useState('');
  const [validationError, setValidationError] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedBrief, setCopiedBrief] = useState(false);

  useEffect(() => {
    setScope(initialScope);
  }, [initialScope]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const buildEnquiryText = () =>
    [
      `Name: ${senderName.trim() || 'Not specified'}`,
      `Organization: ${senderOrg.trim() || 'Not specified'}`,
      `Focus Area: ${scope}`,
      '',
      message.trim(),
    ].join('\n');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioConfig.contact.email);
      setCopiedEmail(true);
      showToast('Email copied');
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const dispatchMailDraft = () => {
    if (!senderName.trim() || !message.trim()) {
      setValidationError('Enter your name and a brief project note before composing an email.');
      return;
    }
    setValidationError('');
    showToast('Opening email draft');
    const subject = encodeURIComponent(`Portfolio Enquiry: ${scope} from ${senderName.trim()}`);
    const body = encodeURIComponent(buildEnquiryText());
    window.location.href = `mailto:${portfolioConfig.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyBrief = async () => {
    if (!senderName.trim() || !message.trim()) {
      setValidationError('Enter your name and a brief project note first.');
      return;
    }
    setValidationError('');
    try {
      await navigator.clipboard.writeText(
        `To: ${portfolioConfig.contact.email}\nSubject: ${scope} — ${senderName.trim()}\n\n${buildEnquiryText()}`
      );
      setCopiedBrief(true);
      showToast('Enquiry brief copied');
      setTimeout(() => setCopiedBrief(false), 2400);
    } catch {
      // Clipboard blocked fallback
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Direct enquiry composer"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-[var(--line-strong)] bg-[var(--canvas)] p-6 text-[var(--text-primary)] sm:p-8"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-[var(--text-primary)]">
              Direct enquiry composer
            </h2>
            <p className="mt-1 text-sm text-[var(--text-secondary)]">
              Formats your note into a ready-to-send email draft or clipboard summary
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry composer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--line)] text-[var(--text-primary)] hover:border-[var(--text-primary)] cursor-pointer"
          >
            <X size={16} strokeWidth={1.5} />
          </button>
        </div>

        {/* Direct Email Copy Strip */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-5">
          <a
            href={`mailto:${portfolioConfig.contact.email}`}
            className="text-sm font-medium text-[var(--text-primary)] underline underline-offset-4"
          >
            {portfolioConfig.contact.email}
          </a>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-3 py-1.5 text-xs text-[var(--text-primary)] hover:border-[var(--line-strong)] cursor-pointer"
            >
              {copiedEmail ? <Check size={14} strokeWidth={1.5} /> : <Copy size={14} strokeWidth={1.5} />}
              <span>{copiedEmail ? 'Copied email' : 'Copy email'}</span>
            </button>
            <button
              type="button"
              onClick={onDownloadProfile}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--line)] px-3 py-1.5 text-xs text-[var(--text-primary)] hover:border-[var(--line-strong)] cursor-pointer"
            >
              <Download size={14} strokeWidth={1.5} />
              <span>Profile summary</span>
            </button>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            dispatchMailDraft();
          }}
          noValidate
          className="mt-6 space-y-5"
        >
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="modal-enquiry-name"
                className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
              >
                Your name
              </label>
              <SakugaInputControl
                id="modal-enquiry-name"
                label="Your name"
                placeholder="Rohan Mehta"
                value={senderName}
                onChange={setSenderName}
              />
            </div>

            <div>
              <label
                htmlFor="modal-enquiry-org"
                className="mb-1.5 block text-xs font-medium text-[var(--text-primary)]"
              >
                Company or context
              </label>
              <SakugaInputControl
                id="modal-enquiry-org"
                label="Company or context"
                placeholder="Early-stage product team"
                value={senderOrg}
                onChange={setSenderOrg}
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-[var(--text-primary)]">Focus area</span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {portfolioConfig.contact.enquiryScopeOptions.map((option) => {
                const selected = scope === option;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setScope(option)}
                    className={`rounded-lg border px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                      selected
                        ? 'border-[var(--accent)] bg-[var(--solid-bg)] font-medium text-[var(--solid-ink)]'
                        : 'border-[var(--line)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--line-strong)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="modal-enquiry-message"
              className="block text-xs font-medium text-[var(--text-primary)]"
            >
              Context and objectives
            </label>
            <textarea
              id="modal-enquiry-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share role scope, team stage, or project goals"
              className="mt-1.5 w-full rounded-lg border border-[var(--line-strong)] bg-[var(--surface-subtle)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          {validationError && (
            <p role="alert" className="text-xs font-medium text-[var(--accent)]">
              {validationError}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <SakugaActionButton variant="primary" onClick={dispatchMailDraft}>
              Open email draft
            </SakugaActionButton>

            <button
              type="button"
              onClick={handleCopyBrief}
              className="inline-flex items-center gap-2 rounded-md border border-[var(--line-strong)] px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] hover:border-[var(--text-primary)] cursor-pointer"
            >
              {copiedBrief ? <Check size={14} strokeWidth={1.5} /> : <Copy size={14} strokeWidth={1.5} />}
              <span>{copiedBrief ? 'Brief copied' : 'Copy formatted brief'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
