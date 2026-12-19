import { ArrowUp } from 'lucide-react';

export default function Footer({ t }) {
  return (
    <footer className="border-t border-black/[0.08] py-10 dark:border-white/[0.08]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 sm:flex-row sm:px-8">
        <p className="font-mono-code text-[11px] tracking-[0.12em] text-stone-500 uppercase dark:text-zinc-500">
          © {new Date().getFullYear()} {t.hero.name} — {t.footer.rights}
        </p>

        <a
          href="#top"
          aria-label="Back to top"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-stone-600 transition hover:border-[#9E7B2F] hover:text-[#9E7B2F] dark:border-white/10 dark:text-zinc-400 dark:hover:border-[#D4AF37] dark:hover:text-[#D4AF37]"
        >
          <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
