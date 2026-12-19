import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Copy, Check, ArrowUpRight, MessageCircle, ChevronDown, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './BrandIcons';

export default function ContactSection({ t, lang }) {
  const formRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState('idle'); // idle | sending | sent | opened_whatsapp | opened_gmail | error
  const [showMoreLinks, setShowMoreLinks] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: t.contact.form.projectTypes[0],
    message: '',
  });
  const isAr = lang === 'ar';
  const moreLinks = PROFILE.moreFreelanceLinks || [];
  const hasWeb3FormsKey = Boolean(PROFILE.web3formsKey && PROFILE.web3formsKey.trim());

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    PROFILE.email
  )}`;

  const buildFormattedBody = () =>
    isAr
      ? `الاسم: ${formData.name}\nالبريد الإلكتروني: ${formData.email}\nنوع المشروع: ${formData.projectType}\n\nالتفاصيل:\n${formData.message}`
      : `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\n\nDetails:\n${formData.message}`;

  const buildWhatsAppUrl = () => {
    const header = isAr ? 'مرحباً محمد، عندي تفاصيل مشروع جديد:\n\n' : 'Hi Mohamed, I have a new project inquiry:\n\n';
    return `${PROFILE.whatsappUrl}?text=${encodeURIComponent(header + buildFormattedBody())}`;
  };

  const buildGmailUrl = () =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      PROFILE.email
    )}&su=${encodeURIComponent(
      `[Portfolio Inquiry] ${formData.projectType} - ${formData.name}`
    )}&body=${encodeURIComponent(buildFormattedBody())}`;

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PROFILE.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleSendViaGmail = () => {
    if (formRef.current && !formRef.current.reportValidity()) return;
    window.open(buildGmailUrl(), '_blank', 'noopener,noreferrer');
    setStatus('opened_gmail');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Instant zero-failure WhatsApp delivery when no Web3Forms key is configured
    if (!hasWeb3FormsKey) {
      window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
      setStatus('opened_whatsapp');
      return;
    }

    // Silent background email via Web3Forms with strict 8s timeout
    setStatus('sending');
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        signal: controller.signal,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: PROFILE.web3formsKey.trim(),
          subject: `[Portfolio Inquiry] ${formData.projectType} - ${formData.name}`,
          from_name: formData.name,
          name: formData.name,
          email: formData.email,
          project_type: formData.projectType,
          message: formData.message,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.success) {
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
    } finally {
      clearTimeout(timeoutId);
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
                type="button"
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
          ref={formRef}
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

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={status === 'sending'}
              className="inline-flex items-center gap-2 rounded-full bg-[#111113] px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F5F2] transition hover:bg-[#9E7B2F] disabled:opacity-60 dark:bg-[#D4AF37] dark:text-[#08080A] dark:hover:bg-[#E8D08B] cursor-pointer"
            >
              {hasWeb3FormsKey ? (
                <>
                  <span>
                    {status === 'sending'
                      ? isAr
                        ? 'جاري الإرسال...'
                        : 'SENDING...'
                      : t.contact.form.submit}
                  </span>
                  <ArrowUpRight className="h-4 w-4" />
                </>
              ) : (
                <>
                  <MessageCircle className="h-4 w-4" />
                  <span>{isAr ? 'إرسال عبر واتساب' : 'SEND VIA WHATSAPP'}</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSendViaGmail}
              className="inline-flex items-center gap-2 rounded-full border border-black/15 px-6 py-3.5 text-xs font-semibold tracking-[0.14em] uppercase text-[#111113] transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/15 dark:text-[#F5F5F2] dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37] cursor-pointer"
            >
              <Mail className="h-4 w-4" />
              <span>{isAr ? 'إرسال عبر GMAIL' : 'SEND VIA GMAIL'}</span>
            </button>
          </div>

          <div className="mt-4">
            {status === 'sent' && (
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {isAr
                  ? 'تم إرسال رسالتك بنجاح إلى بريد محمد!'
                  : "Message sent successfully to Mohamed's Gmail!"}
              </p>
            )}

            {status === 'opened_whatsapp' && (
              <p className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {isAr
                  ? 'تم تجهيز رسالتك وفتح واتساب مباشرة — اضغط إرسال للتواصل فوراً!'
                  : 'Your inquiry is ready in WhatsApp — hit send to connect instantly!'}
              </p>
            )}

            {status === 'opened_gmail' && (
              <p className="text-xs font-medium text-[#9E7B2F] dark:text-[#D4AF37]">
                {isAr
                  ? 'تم تجهيز رسالتك وفتح Gmail — اضغط إرسال للتأكيد!'
                  : 'Your inquiry is pre-filled in Gmail — hit send to deliver!'}
              </p>
            )}

            {status === 'error' && (
              <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
                {isAr ? 'تعذر الإرسال الخلفي — أرسلها فوراً عبر ' : 'Direct send unavailable — send instantly via '}
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold underline"
                >
                  WhatsApp
                </a>
                {isAr ? ' أو ' : ' or '}
                <a
                  href={buildGmailUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold underline"
                >
                  Gmail
                </a>
                .
              </p>
            )}
          </div>
        </motion.form>
      </div>
    </section>
  );
}
