import { NextResponse } from "next/server";

import { authIstemcisi } from "@/lib/supabase/sunucu";

/**
 * Çıkış. Layout'taki `<form method="post">` buraya gönderir.
 *
 * POST kullanılıyor: GET olsaydı bir görsel/link önyüklemesi bile oturumu
 * kapatabilirdi (CSRF'e açık çıkış).
 */
export async function POST(request: Request) {
  const supabase = await authIstemcisi();
  await supabase.auth.signOut();

  // 303: POST sonrası GET'e dönmesi için doğru kod.
  return NextResponse.redirect(new URL("/admin/giris", request.url), 303);
}
