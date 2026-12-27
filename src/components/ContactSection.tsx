import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Info,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'sent'; detail: string }
  | { status: 'no-backend'; mailtoHref: string; formattedBody: string }
  | { status: 'error'; detail: string };

export const ContactSection: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({
    status: 'idle',
  });
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMessage, setCopiedMessage] = useState(false);

  const validate = (data: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!data.fullName.trim() || data.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!data.email.trim() || !emailPattern.test(data.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!data.subject.trim() || data.subject.trim().length < 3) {
      next.subject = 'Please add a short subject for your inquiry.';
    }
    if (!data.message.trim() || data.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle' });
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as
      | string
      | undefined;

    const formattedBody = `Name: ${values.fullName.trim()}\nEmail: ${values.email.trim()}\nSubject: ${values.subject.trim()}\n\n${values.message.trim()}`;
    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      values.subject.trim()
    )}&body=${encodeURIComponent(formattedBody)}`;

    if (!endpoint || !endpoint.trim()) {
      setSubmitState({
        status: 'no-backend',
        mailtoHref,
        formattedBody,
      });
      return;
    }

    setSubmitState({ status: 'submitting' });
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Server responded with status ${response.status}`);
      }

      setSubmitState({
        status: 'sent',
        detail:
          'Your message was delivered successfully. Thank you for reaching out!',
      });
      setValues({ fullName: '', email: '', subject: '', message: '' });
    } catch (err) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Unable to reach contact endpoint.';
      setSubmitState({
        status: 'error',
        detail: `Could not deliver message automatically (${msg}). You can email ${PROFILE.email} directly instead.`,
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleCopyMessage = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedMessage(true);
      setTimeout(() => setCopiedMessage(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 border-t border-slate-300/60 dark:border-slate-800/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
        >
          {/* Left Column: Direct Details & Real Social Profiles */}
          <div className="lg:col-span-5">
            <p className="text-xs font-mono text-[#0891B2] dark:text-[#22D3EE] tracking-wider">
              Get In Touch
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-[#F8FAFC] tracking-tight">
              Have an Opportunity or Project in Mind?
            </h2>
            <p className="mt-3 text-base text-slate-600 dark:text-[#94A3B8] leading-relaxed">
              I&apos;m always interested in connecting with professionals,
              exploring opportunities and learning through meaningful projects.
            </p>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between gap-3 rounded-2xl neu-surface-sm p-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#3B82F6] shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                      Email
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="text-sm font-mono text-slate-900 dark:text-[#F8FAFC] hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors truncate block"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] rounded-lg neu-btn-soft shrink-0 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#22D3EE]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl neu-surface-sm p-4">
                <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#3B82F6] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                    Phone
                  </p>
                  <a
                    href={PROFILE.phoneHref}
                    className="text-sm font-mono tabular-nums text-slate-900 dark:text-[#F8FAFC] hover:text-[#2563EB] dark:hover:text-[#22D3EE] transition-colors"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5 rounded-2xl neu-surface-sm p-4">
                <div className="w-10 h-10 rounded-xl neu-inset flex items-center justify-center text-[#3B82F6] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-[#94A3B8]">
                    Location
                  </p>
                  <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* Real LinkedIn & GitHub Links */}
            <div className="mt-6 pt-6 border-t border-slate-300/60 dark:border-slate-800/80 space-y-3">
              <p className="text-xs font-mono text-slate-500 dark:text-[#94A3B8]">
                Social Profiles
              </p>

              <a
                href={PROFILE.social.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl neu-btn-soft px-4 py-3 text-sm"
              >
                <span className="inline-flex items-center gap-2.5 text-slate-800 dark:text-[#CBD5E1] min-w-0">
                  <Linkedin className="w-4 h-4 text-[#2563EB] dark:text-[#3B82F6] shrink-0" />
                  <span className="truncate font-mono text-xs">
                    {PROFILE.social.linkedinDisplay}
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#3B82F6] transition-colors shrink-0" />
              </a>

              <a
                href={PROFILE.social.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 rounded-xl neu-btn-soft px-4 py-3 text-sm"
              >
                <span className="inline-flex items-center gap-2.5 text-slate-800 dark:text-[#CBD5E1] min-w-0">
                  <Github className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE] shrink-0" />
                  <span className="truncate font-mono text-xs">
                    {PROFILE.social.githubDisplay}
                  </span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-slate-500 group-hover:text-[#0891B2] dark:group-hover:text-[#22D3EE] transition-colors shrink-0" />
              </a>
            </div>
          </div>

          {/* Right Column: Neumorphic Contact Form */}
          <div className="lg:col-span-7 rounded-[28px] neu-surface p-6 sm:p-8">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-[#94A3B8]">
              Fill out the form below for Data Analyst opportunities,
              internships, or analytics discussions.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-fullName"
                    className="block text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-fullName"
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    value={values.fullName}
                    onChange={(e) => handleChange('fullName', e.target.value)}
                    placeholder="e.g. Priya Sharma"
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? 'error-fullName' : undefined
                    }
                    className={`w-full rounded-xl neu-inset px-4 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/60 ${
                      errors.fullName ? 'ring-1 ring-rose-500' : ''
                    }`}
                  />
                  {errors.fullName && (
                    <p
                      id="error-fullName"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    className={`w-full rounded-xl neu-inset px-4 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/60 ${
                      errors.email ? 'ring-1 ring-rose-500' : ''
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="error-email"
                      className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
                    >
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={values.subject}
                  onChange={(e) => handleChange('subject', e.target.value)}
                  placeholder="Data Analyst Opportunity / Project Collaboration"
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={
                    errors.subject ? 'error-subject' : undefined
                  }
                  className={`w-full rounded-xl neu-inset px-4 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/60 ${
                    errors.subject ? 'ring-1 ring-rose-500' : ''
                  }`}
                />
                {errors.subject && (
                  <p
                    id="error-subject"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder="Tell me about the role, team, or analytics project..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? 'error-message' : undefined
                  }
                  className={`w-full rounded-xl neu-inset px-4 py-2.5 text-sm text-slate-900 dark:text-[#F8FAFC] placeholder:text-slate-400 dark:placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/60 resize-y ${
                    errors.message ? 'ring-1 ring-rose-500' : ''
                  }`}
                />
                {errors.message && (
                  <p
                    id="error-message"
                    className="mt-1.5 text-xs text-rose-600 dark:text-rose-400 flex items-center gap-1"
                  >
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={submitState.status === 'submitting'}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] disabled:opacity-60 rounded-xl neu-btn-primary whitespace-nowrap cursor-pointer"
                >
                  {submitState.status === 'submitting' ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>

                <span className="text-xs text-slate-500 dark:text-[#64748B]">
                  Integration key:{' '}
                  <code className="font-mono text-slate-700 dark:text-[#94A3B8]">
                    {PROFILE.contactIntegration.endpointEnvKey}
                  </code>
                </span>
              </div>

              {submitState.status === 'sent' && (
                <div
                  role="status"
                  className="rounded-xl bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-500/40 p-4 text-sm text-emerald-800 dark:text-emerald-200 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span>{submitState.detail}</span>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="rounded-xl bg-rose-50 dark:bg-rose-950/50 border border-rose-500/40 p-4 text-sm text-rose-800 dark:text-rose-200 flex items-start gap-2.5"
                >
                  <AlertCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                  <span>{submitState.detail}</span>
                </div>
              )}

              {submitState.status === 'no-backend' && (
                <div
                  role="status"
                  className="rounded-2xl neu-inset p-4 sm:p-5 space-y-3"
                >
                  <div className="flex items-start gap-2.5 text-sm text-slate-700 dark:text-[#CBD5E1]">
                    <Info className="w-4 h-4 text-[#0891B2] dark:text-[#22D3EE] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        Message validated — no mail backend connected yet
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-[#94A3B8] leading-relaxed">
                        This static portfolio does not fake email delivery. Set{' '}
                        <code className="font-mono text-slate-800 dark:text-[#CBD5E1]">
                          VITE_CONTACT_ENDPOINT
                        </code>{' '}
                        for automatic delivery — or send your validated message
                        directly now:
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pl-6">
                    <a
                      href={submitState.mailtoHref}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-[#3B82F6] hover:bg-[#2563EB] rounded-lg neu-btn-primary whitespace-nowrap"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyMessage(submitState.formattedBody)
                      }
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-[#CBD5E1] rounded-lg neu-btn-soft whitespace-nowrap cursor-pointer"
                    >
                      {copiedMessage ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#0891B2] dark:text-[#22D3EE]" />
                          <span>Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
