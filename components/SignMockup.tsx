import { cn } from "@/lib/cn";
import { accentVar, type MockupStyle } from "@/lib/accent";
import type { Accent } from "@/lib/services";

/**
 * Temsili tabela görseli.
 *
 * Gerçek proje fotoğrafları gelene kadar galeri ve kart görsellerinde
 * stok fotoğraf yerine bu bileşen kullanılır: dört farklı aydınlatma
 * kurgusunu (önden ışık, halo, ışıksız, metal) CSS ile canlandırır.
 * Fotoğraflar hazır olduğunda ilgili yerlerde <Image /> ile değiştirilir.
 */
export function SignMockup({
  text,
  accent = "blue",
  style = "glow",
  className,
}: {
  text: string;
  accent?: Accent;
  style?: MockupStyle;
  className?: string;
}) {
  const color = accentVar[accent];
  const light = style !== "flat";

  return (
    <div
      className={cn(
        // @container: yazı boyutu kartın genişliğine göre ölçeklenir (cqi)
        "@container relative isolate flex aspect-4/3 items-center justify-center overflow-hidden",
        // Düz zemin yerine hafif degrade — cephe duvarı hissi verir
        light
          ? "bg-linear-to-b from-ink-800 via-ink-900 to-ink-950"
          : "bg-linear-to-b from-ink-50 to-ink-200",
        className,
      )}
      style={{ "--sign-accent": color } as React.CSSProperties}
    >
      {/* Cephe dokusu */}
      <div
        className={cn(
          "absolute inset-0 grid-texture",
          light ? "opacity-100" : "opacity-40 invert",
        )}
        aria-hidden="true"
      />

      {/* Işığın duvara vurduğu yumuşak leke */}
      {light && (
        <div
          className="absolute inset-0 -z-10"
          style={{
            background: `radial-gradient(ellipse 70% 60% at 50% 48%, color-mix(in srgb, ${color} 62%, transparent), transparent 72%)`,
          }}
          aria-hidden="true"
        />
      )}

      <SignText text={text} style={style} />

      {/* Alt kenar gölgesi — tabelanın cepheden ayrıldığı hissi */}
      <div
        className={cn(
          "absolute inset-x-0 bottom-0 h-1/3",
          light
            ? "bg-linear-to-t from-black/45 to-transparent"
            : "bg-linear-to-t from-black/10 to-transparent",
        )}
        aria-hidden="true"
      />
    </div>
  );
}

function SignText({ text, style }: { text: string; style: MockupStyle }) {
  const shared =
    "relative px-6 text-center font-display text-[clamp(1.5rem,12cqi,4.5rem)] leading-none font-semibold tracking-tight uppercase";

  if (style === "halo") {
    // Ters ışık: harfler koyu kalır, arkasındaki duvar aydınlanır
    return (
      <p
        className={cn(shared, "text-ink-900")}
        style={{
          filter:
            "drop-shadow(0 0 14px color-mix(in srgb, var(--sign-accent) 85%, transparent)) drop-shadow(0 0 40px color-mix(in srgb, var(--sign-accent) 60%, transparent))",
        }}
      >
        {text}
      </p>
    );
  }

  if (style === "metal") {
    // Krom yüzey: metalik degrade + ince aksan yansıması
    return (
      <p
        className={cn(shared, "bg-clip-text text-transparent")}
        style={{
          backgroundImage:
            "linear-gradient(160deg, #ffffff 0%, #c8ccd2 22%, #7d838c 42%, #eef1f4 55%, #9aa1aa 72%, #ffffff 100%)",
          filter: "drop-shadow(0 0 24px color-mix(in srgb, var(--sign-accent) 45%, transparent))",
        }}
      >
        {text}
      </p>
    );
  }

  if (style === "flat") {
    // Işıksız pleksi: yalnızca gövde gölgesi
    return (
      <p
        className={cn(shared, "text-ink-800")}
        style={{ filter: "drop-shadow(3px 5px 6px rgb(0 0 0 / 0.28))" }}
      >
        {text}
      </p>
    );
  }

  // Önden aydınlatma: harflerin kendisi parlar
  return (
    <p
      className={cn(shared, "text-white")}
      style={{
        textShadow:
          "0 0 10px color-mix(in srgb, var(--sign-accent) 90%, transparent), 0 0 34px color-mix(in srgb, var(--sign-accent) 70%, transparent), 0 0 70px color-mix(in srgb, var(--sign-accent) 45%, transparent)",
      }}
    >
      {text}
    </p>
  );
}
