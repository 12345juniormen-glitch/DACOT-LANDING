"use client";

import { messages, type Locale } from "@/lib/i18n";
import { SocialContactLink } from "@/components/social-contact-link";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { LanguageSelector } from "@/components/language-selector";
import { BrandMark, Wordmark } from "@/components/brand";
import { ContactTrigger } from "@/components/contact-modal";
import { cn } from "@/lib/utils";

export function SiteHeader({ locale }: { locale: Locale }) {
  const t = messages[locale];
  const navItems = [
    { label: t.platform, href: "#plataforma" },
    { label: t.modules, href: "#modulos" },
    { label: t.how, href: "#como-funciona" },
    { label: t.configure, href: "#montar" },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const progressRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 12);
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, ratio))})`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : previous;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          scrolled || open
            ? "border-b border-line bg-ink/85 backdrop-blur-xl"
            : "border-b border-transparent",
        )}
      >
        <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between px-3 sm:px-5 md:h-[76px] md:px-10">
          <Link prefetch={false}
            href="#topo"
            className="relative z-10 flex items-center gap-1.5 sm:gap-3"
            aria-label={t.home}
            onClick={() => setOpen(false)}
          >
            <BrandMark className="text-fg" />
            <Wordmark />
          </Link>

          <nav className="hidden items-center gap-4 lg:flex xl:gap-9" aria-label={t.mainNav}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 font-mono text-[10.5px] uppercase tracking-[0.18em] text-muted transition-colors hover:text-fg"
              >
                {item.label}
                <span className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-copper transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="relative z-10 flex items-center gap-1 sm:gap-3">
            <LanguageSelector locale={locale} />
            <div className="hidden md:block">
              <ContactTrigger data-guide-header primary className="!min-h-10 !py-1 !text-[10px]" onClick={() => setOpen(false)}>
                {t.bookShort}
              </ContactTrigger>
            </div>

            <a
              href="https://hub.dacot.com.br"
              className="inline-flex min-h-10 shrink-0 items-center bg-surface-2 px-1 font-mono text-[10px] uppercase text-fg transition-colors hover:bg-fg/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-fg sm:px-4 sm:tracking-[0.08em]"
            >
              {t.client}
            </a>

            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="menu-mobile"
              className="flex size-9 shrink-0 items-center justify-center border border-line-strong text-fg sm:size-10 lg:hidden"
            >
              <span className="sr-only">{open ? t.closeMenu : t.openMenu}</span>
              <span className="relative block h-[9px] w-[18px]">
                <span
                  className={cn(
                    "absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300",
                    open && "translate-y-[4px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "absolute bottom-0 left-0 h-px w-full bg-current transition-transform duration-300",
                    open && "-translate-y-[4px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>

        <span className="absolute inset-x-0 bottom-0 h-px overflow-hidden">
          <span
            ref={progressRef}
            className="block h-full w-full origin-left scale-x-0 bg-copper/80"
          />
        </span>
      </header>

      <div
        id="menu-mobile"
        className={cn(
          "fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink px-5 pb-8 pt-[100px] transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <nav className="flex flex-col" aria-label={t.mobileNav}>
          {navItems.map((item, index) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="flex items-baseline gap-4 border-b border-line py-5 font-display text-[30px] font-medium tracking-[-0.03em]"
            >
              <span className="font-mono text-[10px] tracking-[0.2em] text-copper">
                0{index + 1}
              </span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="mt-8 flex flex-col gap-3">
          <ContactTrigger
            primary
            className="w-full justify-between"
            onClick={() => setOpen(false)}
          >
            {t.book}
          </ContactTrigger>
          <SocialContactLink locale={locale} channel="whatsapp"
            onClick={() => setOpen(false)}
            className="mt-2 font-mono text-[11px] uppercase tracking-[0.16em] text-muted"
          >
            {t.whatsappLink}
          </SocialContactLink>
        </div>

        <p className="mt-auto max-w-[280px] text-[13px] leading-relaxed text-faint">
          {t.mobileAbout}
        </p>
      </div>
    </>
  );
}
