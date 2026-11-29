"use client";

import { messages, type Locale } from "@/lib/i18n";

export function SocialContactLink({ locale, channel, children, className, onClick, ...props }: { locale: Locale; channel: "instagram" | "whatsapp"; children: React.ReactNode; className?: string; onClick?: () => void; "aria-label"?: string }) {
  const t = messages[locale];
  const phone = process.env.NEXT_PUBLIC_DACOT_WHATSAPP?.replace(/\D/g, "");
  const href = channel === "instagram"
    ? "https://www.instagram.com/dacot.oficial/"
    : phone && phone.length >= 10 && phone.length <= 15 ? `https://wa.me/${phone}` : undefined;

  if (!href) return <span {...props} role="link" aria-disabled="true" title={t.whatsappDisabled} className={className}>{children}</span>;
  return <a {...props} href={href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>{children}</a>;
}
