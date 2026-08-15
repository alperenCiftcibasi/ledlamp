import type { Accent } from "./services";

/**
 * Temsili tabela görselinin aydınlatma kurgusu (bkz. components/SignMockup).
 * glow = önden ışık · halo = ters ışık · metal = krom yüzey · flat = ışıksız
 */
export type MockupStyle = "glow" | "halo" | "flat" | "metal";

/**
 * Aksan renklerinin sınıf karşılıkları.
 *
 * Tailwind sınıf adlarını derleme anında tarar, bu yüzden `bg-spectrum-${x}`
 * gibi dinamik birleştirme çalışmaz; eşleme statik olmak zorunda.
 *
 * Not: aksanlar yalnızca dekoratif kullanılır (şerit, parıltı, nokta).
 * Beyaz zeminde okunurluğu düşük olan sarı/limon tonları metin rengi olarak
 * kullanılmaz — metinler her zaman ink/brand paletinden gelir.
 */
/** Satır içi stil (gölge, parıltı) gerektiğinde kullanılan CSS değişkenleri. */
export const accentVar: Record<Accent, string> = {
  red: "var(--color-spectrum-red)",
  orange: "var(--color-spectrum-orange)",
  yellow: "var(--color-spectrum-yellow)",
  lime: "var(--color-spectrum-lime)",
  green: "var(--color-spectrum-green)",
  teal: "var(--color-spectrum-teal)",
  blue: "var(--color-spectrum-blue)",
};

export const accentStyles: Record<
  Accent,
  { bar: string; dot: string; chip: string; glow: string; onDarkText: string }
> = {
  red: {
    bar: "bg-spectrum-red",
    dot: "bg-spectrum-red",
    chip: "bg-spectrum-red/10",
    glow: "shadow-[0_0_48px_-12px_var(--color-spectrum-red)]",
    onDarkText: "text-spectrum-red",
  },
  orange: {
    bar: "bg-spectrum-orange",
    dot: "bg-spectrum-orange",
    chip: "bg-spectrum-orange/10",
    glow: "shadow-[0_0_48px_-12px_var(--color-spectrum-orange)]",
    onDarkText: "text-spectrum-orange",
  },
  yellow: {
    bar: "bg-spectrum-yellow",
    dot: "bg-spectrum-yellow",
    chip: "bg-spectrum-yellow/15",
    glow: "shadow-[0_0_48px_-12px_var(--color-spectrum-yellow)]",
    onDarkText: "text-spectrum-yellow",
  },
  lime: {
    bar: "bg-spectrum-lime",
    dot: "bg-spectrum-lime",
    chip: "bg-spectrum-lime/10",
    glow: "shadow-[0_0_48px_-12px_var(--color-spectrum-lime)]",
    onDarkText: "text-spectrum-lime",
  },
  green: {
    bar: "bg-spectrum-green",
    dot: "bg-spectrum-green",
    chip: "bg-spectrum-green/10",
    glow: "shadow-[0_0_48px_-12px_var(--color-spectrum-green)]",
    onDarkText: "text-spectrum-green",
  },
  teal: {
    bar: "bg-spectrum-teal",
    dot: "bg-spectrum-teal",
    chip: "bg-spectrum-teal/10",
    glow: "shadow-[0_0_48px_-12px_var(--color-spectrum-teal)]",
    onDarkText: "text-spectrum-teal",
  },
  blue: {
    bar: "bg-spectrum-blue",
    dot: "bg-spectrum-blue",
    chip: "bg-spectrum-blue/10",
    glow: "shadow-[0_0_48px_-12px_var(--color-spectrum-blue)]",
    onDarkText: "text-spectrum-blue",
  },
};
