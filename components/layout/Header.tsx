"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Clock, Mail, Menu, Phone, X } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ServiceIcon } from "@/components/ui/icons";
import { Logo } from "./Logo";
import { cn } from "@/lib/cn";
import { mainNav } from "@/lib/nav";
import { categoryLabels, servicesByCategory } from "@/lib/services";
import { site } from "@/lib/site.config";
import { accentStyles } from "@/lib/accent";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const megaRef = useRef<HTMLDivElement>(null);

  // Sayfa değişince açık menüleri kapat. Effect yerine render sırasında
  // düzeltme yapılır (React'in "prop değişince state'i ayarla" kalıbı);
  // böylece gezinme sonrası menü bir kare bile açık görünmez.
  const [renderedPath, setRenderedPath] = useState(pathname);
  if (renderedPath !== pathname) {
    setRenderedPath(pathname);
    setMobileOpen(false);
    setMegaOpen(false);
  }

  // Mobil menü açıkken arka planın kaymasını engelle
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setMegaOpen(false);
      setMobileOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const products = servicesByCategory("urun");
  const production = servicesByCategory("uretim");

  return (
    <>
      {/* Üst şerit — iletişim bilgileri. Sabit değil: aşağı kaydırılınca
          yerini ana çubuğa bırakır, böylece ekranda daha çok içerik kalır. */}
      <div className="hidden bg-ink-950 text-ink-300 lg:block">
        <Container className="flex h-10 items-center justify-between text-[0.8rem]">
          <div className="flex items-center gap-6">
            <a
              href={`tel:${site.contact.phoneHref}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {site.contact.phoneDisplay}
            </a>
            <a
              href={`mailto:${site.contact.email}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="size-3.5" aria-hidden="true" />
              {site.contact.email}
            </a>
          </div>
          <p className="flex items-center gap-2">
            <Clock className="size-3.5" aria-hidden="true" />
            {site.hours[0].days}: {site.hours[0].opens} – {site.hours[0].closes}
          </p>
        </Container>
      </div>

      {/* Ana çubuk */}
      <header
        className={cn(
          "sticky top-0 z-50 border-b bg-white/90 backdrop-blur-lg transition-shadow duration-300",
          scrolled ? "border-ink-200 shadow-sm" : "border-ink-100",
        )}
      >
        <Container className="flex h-18 items-center justify-between gap-6">
          <Logo className="h-8 sm:h-9" priority />

          {/* Masaüstü menü */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Ana menü">
            {mainNav.map((item) =>
              item.megaMenu ? (
                <div
                  key={item.href}
                  ref={megaRef}
                  className="relative"
                  onMouseEnter={() => setMegaOpen(true)}
                  onMouseLeave={() => setMegaOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setMegaOpen((open) => !open)}
                    aria-expanded={megaOpen}
                    aria-haspopup="true"
                    className={cn(
                      "flex cursor-pointer items-center gap-1 rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors",
                      pathname.startsWith(item.href)
                        ? "text-brand-700"
                        : "text-ink-700 hover:text-brand-700",
                    )}
                  >
                    {item.label}
                    <ChevronDown
                      className={cn("size-4 transition-transform", megaOpen && "rotate-180")}
                      aria-hidden="true"
                    />
                  </button>

                  {megaOpen && <MegaMenu products={products} production={production} />}
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-2 text-[0.95rem] font-medium transition-colors",
                    pathname === item.href
                      ? "text-brand-700"
                      : "text-ink-700 hover:text-brand-700",
                  )}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <ButtonLink href="/teklif-al" size="sm" className="hidden sm:inline-flex">
              Ücretsiz Teklif Al
              <ArrowRight className="size-4" aria-hidden="true" />
            </ButtonLink>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-ink-200 text-ink-800 transition-colors hover:border-brand-600 hover:text-brand-700 lg:hidden"
              aria-label="Menüyü aç"
              aria-expanded={mobileOpen}
            >
              <Menu className="size-5" aria-hidden="true" />
            </button>
          </div>
        </Container>
      </header>

      {mobileOpen && (
        <MobileMenu
          onClose={() => setMobileOpen(false)}
          products={products}
          production={production}
        />
      )}
    </>
  );
}

type ServiceList = ReturnType<typeof servicesByCategory>;

function MegaMenu({ products, production }: { products: ServiceList; production: ServiceList }) {
  return (
    <div className="absolute left-1/2 top-full w-[56rem] -translate-x-1/2 pt-3">
      <div className="overflow-hidden rounded-2xl border border-ink-200 bg-white shadow-2xl shadow-ink-950/10">
        <div className="spectrum-bar h-1" aria-hidden="true" />
        <div className="grid grid-cols-2 divide-x divide-ink-100">
          <MegaColumn category="urun" services={products} />
          <MegaColumn category="uretim" services={production} />
        </div>
        <div className="flex items-center justify-between border-t border-ink-100 bg-ink-50 px-6 py-3">
          <p className="text-sm text-ink-600">Aradığınız işi bulamadınız mı? Özel üretim yapıyoruz.</p>
          <Link
            href="/teklif-al"
            className="flex items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800"
          >
            Teklif alın
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MegaColumn({
  category,
  services,
}: {
  category: "urun" | "uretim";
  services: ServiceList;
}) {
  return (
    <div className="p-6">
      <p className="mb-1 font-display text-sm font-semibold tracking-wide text-ink-900 uppercase">
        {categoryLabels[category].title}
      </p>
      <p className="mb-4 text-sm text-ink-500">{categoryLabels[category].description}</p>
      <ul className="space-y-1">
        {services.map((service) => (
          <li key={service.slug}>
            <Link
              href={`/hizmetler/${service.slug}`}
              className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-ink-50"
            >
              <span
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-lg transition-transform group-hover:scale-105",
                  accentStyles[service.accent].chip,
                )}
              >
                <ServiceIcon name={service.icon} className="size-4.5 text-ink-800" />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-ink-900 group-hover:text-brand-700">
                  {service.navTitle}
                </span>
                <span className="line-clamp-1 block text-xs text-ink-500">{service.summary}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileMenu({
  onClose,
  products,
  production,
}: {
  onClose: () => void;
  products: ServiceList;
  production: ServiceList;
}) {
  const [servicesOpen, setServicesOpen] = useState(true);

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        className="absolute inset-0 bg-ink-950/50 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Menüyü kapat"
      />

      <div className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl">
        <div className="flex h-18 shrink-0 items-center justify-between border-b border-ink-100 px-5">
          <Logo className="h-8" />
          <button
            type="button"
            onClick={onClose}
            className="flex size-10 cursor-pointer items-center justify-center rounded-full border border-ink-200 text-ink-800"
            aria-label="Menüyü kapat"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-5 py-4" aria-label="Mobil menü">
          <button
            type="button"
            onClick={() => setServicesOpen((open) => !open)}
            aria-expanded={servicesOpen}
            className="flex w-full cursor-pointer items-center justify-between py-3 font-display text-lg font-medium text-ink-900"
          >
            Hizmetler
            <ChevronDown
              className={cn("size-5 transition-transform", servicesOpen && "rotate-180")}
              aria-hidden="true"
            />
          </button>

          {servicesOpen && (
            <div className="mb-2 space-y-4 pb-2">
              {(
                [
                  ["urun", products],
                  ["uretim", production],
                ] as const
              ).map(([category, list]) => (
                <div key={category}>
                  <p className="mb-1 px-1 text-xs font-semibold tracking-wider text-ink-400 uppercase">
                    {categoryLabels[category].title}
                  </p>
                  <ul>
                    {list.map((service) => (
                      <li key={service.slug}>
                        <Link
                          href={`/hizmetler/${service.slug}`}
                          className="flex items-center gap-3 rounded-lg px-1 py-2.5 text-ink-700 active:bg-ink-50"
                        >
                          <span
                            className={cn(
                              "flex size-8 shrink-0 items-center justify-center rounded-lg",
                              accentStyles[service.accent].chip,
                            )}
                          >
                            <ServiceIcon name={service.icon} className="size-4 text-ink-800" />
                          </span>
                          {service.navTitle}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          <div className="border-t border-ink-100 pt-2">
            {mainNav
              .filter((item) => !item.megaMenu)
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="block py-3 font-display text-lg font-medium text-ink-900"
                >
                  {item.label}
                </Link>
              ))}
          </div>
        </nav>

        <div className="shrink-0 space-y-3 border-t border-ink-100 p-5">
          <ButtonLink href="/teklif-al" className="w-full">
            Ücretsiz Teklif Al
            <ArrowRight className="size-4" aria-hidden="true" />
          </ButtonLink>
          <ButtonLink href={`tel:${site.contact.phoneHref}`} variant="outline" className="w-full">
            <Phone className="size-4" aria-hidden="true" />
            {site.contact.phoneDisplay}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
