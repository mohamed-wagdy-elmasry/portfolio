import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ArrowUpRight, MessageCircle, ChevronDown } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function ContactSection({ t, lang }) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [showMoreLinks, setShowMoreLinks] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: t.contact.form.projectTypes[0],
    message: '',
  });
  const isAr = lang === 'ar';
  const moreLinks = PROFILE.moreFreelanceLinks || [];

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}`;

  const gmailFallbackUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}&su=${encodeURIComponent(
    `[Portfolio Inquiry] ${formData.projectType} - ${formData.name}`
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nDetails:\n${formData.message}`
  )}`;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          project_type: formData.projectType,
          message: formData.message,
          _subject: `[Portfolio Inquiry] ${formData.projectType} - ${formData.name}`,
          _template: 'table',
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success !== 'false') {
        setStatus('sent');
        setFormData({
          name: '',
          email: '',
          projectType: t.contact.form.projectTypes[0],
          message: '',
        });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl border-t border-black/[0.08] px-5 py-28 dark:border-white/[0.08] sm:px-8"
    >
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono-code text-xs tracking-[0.22em] text-[#9E7B2F] uppercase dark:text-[#D4AF37]">
            07 / {t.contact.eyebrow}
          </p>
          <h2 className="font-display mt-3 text-3xl font-bold leading-tight text-[#111113] dark:text-[#F5F5F2] sm:text-5xl">
            {t.contact.title}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-zinc-400">
            {t.contact.subtitle}
          </p>

          <div className="mt-8 space-y-4 border-t border-black/[0.08] pt-7 dark:border-white/[0.08]">
            <div className="flex items-center justify-between gap-2">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noreferrer"
                className="truncate text-sm font-semibold text-[#111113] hover:text-[#9E7B2F] dark:text-[#F5F5F2] dark:hover:text-[#D4AF37]"
              >
                {PROFILE.email}
              </a>
              <button
                onClick={handleCopyEmail}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-black/10 px-3 py-1 text-[11px] font-semibold text-stone-600 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-400 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37] cursor-pointer"
              >
                {copied ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
                <span>{copied ? t.contact.copied : t.contact.copyEmail}</span>
              </button>
            </div>

            <div>
              <a
                href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                dir="ltr"
                className="inline-block font-mono-code text-sm text-stone-600 hover:text-[#9E7B2F] dark:text-zinc-400 dark:hover:text-[#D4AF37]"
              >
                {PROFILE.phone}
              </a>
            </div>

            <div className="pt-2">
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#111113] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F5F2] transition hover:bg-[#9E7B2F] dark:bg-[#D4AF37] dark:text-[#08080A] dark:hover:bg-[#E8D08B]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>{t.contact.whatsappBtn}</span>
              </a>
            </div>
          </div>

          {/* All Verified Social & Freelance Links */}
          <div className="mt-8 flex flex-wrap gap-2">
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
            >
              <LinkedinIcon className="h-3.5 w-3.5" />
              LinkedIn
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
              GitHub
            </a>
            {PROFILE.freelanceLinks.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-medium text-stone-700 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-300 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
              >
                <span>{isAr && p.nameAr ? p.nameAr : p.name}</span>
                <ArrowUpRight className="h-3 w-3 opacity-60" />
              </a>
            ))}
            {moreLinks.length > 0 && (
              <button
                type="button"
                onClick={() => setShowMoreLinks((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full border border-dashed border-[#9E7B2F]/40 px-3.5 py-1.5 text-xs font-medium text-[#9E7B2F] transition hover:border-[#9E7B2F] dark:border-[#D4AF37]/40 dark:text-[#D4AF37] dark:hover:border-[#D4AF37] cursor-pointer"
              >
                <span>
                  {showMoreLinks
                    ? isAr
                      ? 'إخفاء'
                      : 'Less'
                    : isAr
                      ? `+${moreLinks.length} منصات أخرى`
                      : `+${moreLinks.length} More`}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${showMoreLinks ? 'rotate-180' : ''}`}
                />
              </button>
            )}
          </div>

          <AnimatePresence>
            {showMoreLinks && moreLinks.length > 0 && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden"
              >
                <div className="mt-2.5 flex flex-wrap gap-2 pt-1">
                  {moreLinks.map((p) => (
                    <a
                      key={p.name}
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-black/10 px-3.5 py-1.5 text-xs font-medium text-stone-600 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-400 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
                    >
                      <span>{isAr && p.nameAr ? p.nameAr : p.name}</span>
                      <ArrowUpRight className="h-3 w-3 opacity-60" />
                    </a>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="luxury-card rounded-[28px] p-7 sm:p-9 lg:col-span-7"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="font-mono-code block text-[11px] tracking-[0.14em] text-stone-500 uppercase dark:text-zinc-500">
                {t.contact.form.name}
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder={t.contact.form.namePlaceholder}
                className="mt-2 w-full border-b border-black/15 bg-transparent pb-3 text-sm text-[#111113] outline-none transition focus:border-[#9E7B2F] dark:border-white/15 dark:text-[#F5F5F2] dark:focus:border-[#D4AF37]"
              />
            </div>

            <div>
              <label className="font-mono-code block text-[11px] tracking-[0.14em] text-stone-500 uppercase dark:text-zinc-500">
                {t.contact.form.email}
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder={t.contact.form.emailPlaceholder}
                className="mt-2 w-full border-b border-black/15 bg-transparent pb-3 text-sm text-[#111113] outline-none transition focus:border-[#9E7B2F] dark:border-white/15 dark:text-[#F5F5F2] dark:focus:border-[#D4AF37]"
              />
            </div>
          </div>

          <div className="mt-7">
            <label className="font-mono-code block text-[11px] tracking-[0.14em] text-stone-500 uppercase dark:text-zinc-500">
              {t.contact.form.projectType}
            </label>
            <select
              value={formData.projectType}
              onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
              className="mt-2 w-full border-b border-black/15 bg-transparent pb-3 text-sm text-[#111113] outline-none transition focus:border-[#9E7B2F] dark:border-white/15 dark:bg-[#111114] dark:text-[#F5F5F2] dark:focus:border-[#D4AF37]"
            >
              {t.contact.form.projectTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="mt-7">
            <label className="font-mono-code block text-[11px] tracking-[0.14em] text-stone-500 uppercase dark:text-zinc-500">
              {t.contact.form.message}
            </label>
            <textarea
              rows={4}
              required
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder={t.contact.form.messagePlaceholder}
              className="mt-2 w-full resize-none border-b border-black/15 bg-transparent pb-3 text-sm text-[#111113] outline-none transition focus:border-[#9E7B2F] dark:border-white/15 dark:text-[#F5F5F2] dark:focus:border-[#D4AF37]"
            />
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-full bg-[#111113] px-7 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F5F2] transition hover:bg-[#9E7B2F] disabled:opacity-60 dark:bg-[#F5F5F2] dark:text-[#08080A] dark:hover:bg-[#D4AF37] cursor-pointer"
            >
              <span>
                {status === 'sending'
                  ? isAr
                    ? 'جاري الإرسال...'
                    : 'SENDING...'
                  : t.contact.form.submit}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </button>

            {status === 'sent' && (
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {isAr
                  ? 'تم إرسال رسالتك بنجاح إلى بريد محمد!'
                  : "Message sent successfully to Mohamed's Gmail!"}
              </p>
            )}

            {status === 'error' && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {isAr ? 'تعذر الإرسال المباشر — ' : 'Direct send failed — '}
                <a
                  href={gmailFallbackUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="underline font-bold"
                >
                  {isAr ? 'افتح Gmail لإرسالها فوراً' : 'Open Gmail Compose'}
                </a>
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
