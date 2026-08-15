"use client";

import { useEffect, useState } from "react";
import { Phone } from "lucide-react";

import { WhatsAppIcon } from "@/components/ui/icons";
import { cn } from "@/lib/cn";
import { site, whatsappLink } from "@/lib/site.config";

/**
 * Sağ altta sabit duran WhatsApp ve arama kısayolları.
 * Kutuharf ve benzeri sektör sitelerinde dönüşümü en çok besleyen öğe;
 * sayfanın biraz aşağı kaydırılmasından sonra görünür hale gelir.
 */
export function FloatingContact() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={cn(
        "fixed right-4 bottom-4 z-40 flex flex-col gap-3 transition-all duration-300 sm:right-6 sm:bottom-6",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0",
      )}
    >
      <a
        href={`tel:${site.contact.phoneHref}`}
        aria-label={`Telefonla ara: ${site.contact.phoneDisplay}`}
        className="flex size-13 items-center justify-center rounded-full bg-ink-950 text-white shadow-xl shadow-ink-950/25 transition-transform hover:scale-105 active:scale-95 sm:hidden"
      >
        <Phone className="size-5.5" aria-hidden="true" />
      </a>

      <a
        href={whatsappLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp'tan yazın"
        className="group flex h-13 items-center gap-3 rounded-full bg-[#25D366] pr-5 pl-3.5 text-white shadow-xl shadow-[#25D366]/30 transition-transform hover:scale-105 active:scale-95"
      >
        <WhatsAppIcon className="size-6.5 shrink-0" />
        <span className="hidden text-sm font-semibold sm:inline">WhatsApp&apos;tan yazın</span>
      </a>
    </div>
  );
}
