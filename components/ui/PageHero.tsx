import { Container } from "./Container";
import { Breadcrumb, type Crumb } from "./Breadcrumb";

/** İç sayfaların ortak koyu başlık bölümü. */
export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumb,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumb: Crumb[];
  /** Başlığın altına eklenecek butonlar veya rozetler. */
  children?: React.ReactNode;
}) {
  return (
    <section className="on-dark relative isolate overflow-hidden bg-ink-950 py-14 sm:py-18">
      <div className="absolute inset-0 grid-texture opacity-50" aria-hidden="true" />
      <div
        className="absolute -top-32 left-1/4 h-80 w-[40rem] opacity-55"
        style={{
          background:
            "radial-gradient(ellipse at center, color-mix(in srgb, var(--color-brand-500) 38%, transparent), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <Container className="relative">
        <Breadcrumb items={breadcrumb} tone="dark" />

        <div className="mt-6 max-w-3xl">
          {eyebrow && (
            <p className="mb-3 flex items-center gap-2 text-sm font-semibold tracking-[0.14em] text-brand-300 uppercase">
              <span className="spectrum-bar h-1 w-8 rounded-full" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="text-3xl font-semibold text-white sm:text-4xl lg:text-5xl lg:leading-[1.1]">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-lg leading-relaxed text-ink-300">{description}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </section>
  );
}
