/** Koşullu sınıf birleştirici — harici bağımlılık gerektirmeyen küçük yardımcı. */
export function cn(...values: (string | false | null | undefined)[]): string {
  return values.filter(Boolean).join(" ");
}
