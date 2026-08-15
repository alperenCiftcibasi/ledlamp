import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

import { Container } from "@/components/ui/Container";
import { socialIcons } from "@/components/ui/icons";
import { Logo } from "./Logo";
import { footerNav } from "@/lib/nav";
import { categoryLabels, servicesByCategory } from "@/lib/services";
import { formattedAddress, site } from "@/lib/site.config";

const socialLabels: Record<keyof typeof socialIcons, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  linkedin: "LinkedIn",
  youtube: "YouTube",
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-ink-950 text-ink-400">
      <div className="spectrum-bar h-1" aria-hidden="true" />

      <Container className="py-14 lg:py-16">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Marka */}
          <div className="lg:col-span-4">
            <Logo variant="light" className="h-10" />
            <p className="mt-5 max-w-sm leading-relaxed">{site.shortDescription}</p>

            <div className="mt-6 flex gap-2">
              {(Object.keys(socialIcons) as (keyof typeof socialIcons)[]).map((key) => {
                const Icon = socialIcons[key];
                return (
                  <a
                    key={key}
                    href={site.social[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={socialLabels[key]}
                    className="flex size-10 items-center justify-center rounded-full border border-white/10 text-ink-300 transition-colors hover:border-brand-500 hover:bg-brand-600 hover:text-white"
                  >
                    <Icon className="size-4.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Hizmet sütunları */}
          {(["urun", "uretim"] as const).map((category) => (
            <div key={category} className="lg:col-span-2">
              <h2 className="mb-4 font-display text-sm font-semibold tracking-wider text-white uppercase">
                {category === "urun" ? "Ürünler" : "Üretim"}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {servicesByCategory(category).map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={`/hizmetler/${service.slug}`}
                      className="transition-colors hover:text-white"
                    >
                      {service.navTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Kurumsal */}
          {footerNav.map((group) => (
            <div key={group.title} className="lg:col-span-2">
              <h2 className="mb-4 font-display text-sm font-semibold tracking-wider text-white uppercase">
                {group.title}
              </h2>
              <ul className="space-y-2.5 text-sm">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* İletişim */}
          <div className="lg:col-span-2">
            <h2 className="mb-4 font-display text-sm font-semibold tracking-wider text-white uppercase">
              İletişim
            </h2>
            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={`tel:${site.contact.phoneHref}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {site.contact.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.contact.email}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                  {site.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                <span>{formattedAddress()}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 size-4 shrink-0 text-brand-500" aria-hidden="true" />
                <span>
                  {site.hours[0].days}
                  <br />
                  {site.hours[0].opens} – {site.hours[0].closes}
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Hizmet bölgeleri — yerel arama görünürlüğü için */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <h2 className="mb-3 text-sm font-semibold text-white">Hizmet verdiğimiz bölgeler</h2>
          <p className="text-sm leading-relaxed">{site.regions.join(" · ")}</p>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {site.legalName}. Tüm hakları saklıdır.
          </p>
          <p className="text-ink-500">{categoryLabels.urun.title} · {categoryLabels.uretim.title}</p>
        </Container>
      </div>
    </footer>
  );
}
