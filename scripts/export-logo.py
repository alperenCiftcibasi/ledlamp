"""LedLamp logosunu kaynak PDF'ten site varlıklarına çevirir.

Kaynak PDF tamamen vektör (gömülü raster yok, yazılar outline'a çevrilmiş),
bu yüzden SVG çıktısı her boyutta kayıpsız ölçeklenir. PDF'in 3 sayfası:
  1. şeffaf zemin, gri wordmark + mavi slogan  -> ana logo
  2. koyu gri zemin, beyaz wordmark            -> zemini atılıp koyu zemin logosu
  3. mavi zemin (kullanılmıyor)

Kullanım:  python scripts/export-logo.py ["...\\lop lamp logo1.pdf"]

Bir kez çalıştırılır; çıktılar public/logo/ ve app/ altına yazılıp repoya girer.
"""

import re
import sys
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
LOGO_DIR = ROOT / "public" / "logo"
APP_DIR = ROOT / "app"

DEFAULT_PDF = r"C:/Users/csp/Downloads/lop lamp logo1.pdf"

# Lamba işareti: kanca + abajur + ışınlar. Wordmark'ın "C" harfi bu bölgeden
# aşağı devam ettiği için kırpma sınırı elle belirlendi (favicon/app ikonu).
MARK_CLIP = fitz.Rect(276, 83, 341, 137)

# 2. sayfadaki tam sayfa zemin dikdörtgeni - koyu zemin logosunda atılır.
BACKGROUND_PATH = re.compile(
    r'<path transform="matrix\(1,0,0,-1,0,[\d.]+\)" d="M0 0H[\d.]+V[\d.]+H0Z" fill="#4d4d4f"/>\n?'
)


def content_box(page: fitz.Page, skip_full_page: bool = False) -> fitz.Rect:
    """Sayfadaki çizimleri kapsayan sınır (artboard boşluğunu atar)."""
    box = fitz.Rect()
    for drawing in page.get_drawings():
        rect = drawing["rect"]
        if skip_full_page and rect.width > page.rect.width * 0.95:
            continue  # zemin dikdörtgeni
        box |= rect
    return box if not box.is_empty else page.rect


def keep_only(svg: str, page: fitz.Page, box: fitz.Rect) -> str:
    """viewBox dışında kalan path'leri siler (kırpılmış varlıklar küçülsün diye).

    PyMuPDF path'leri get_drawings() ile aynı sırada üretir; sıra tutmazsa
    sessizce yanlış çıktı vermek yerine hata veririz.
    """
    head, _, body = svg.partition("</defs>")
    paths = re.findall(r"<path\b[^>]*/>", body)
    drawings = page.get_drawings()
    if len(paths) != len(drawings):
        raise SystemExit(f"path sayisi ({len(paths)}) cizim sayisi ({len(drawings)}) ile eslesmiyor")

    dropped = {p for p, d in zip(paths, drawings) if not d["rect"].intersects(box)}
    for path_el in dropped:
        body = body.replace(path_el + "\n", "").replace(path_el, "")
    return head + "</defs>" + body


def write_svg(
    page: fitz.Page,
    box: fitz.Rect,
    path: Path,
    drop_background: bool = False,
    crop: bool = False,
) -> None:
    """Sayfayı SVG'ye çevirir, viewBox'ı içeriğe kırpar, zemini isteğe bağlı atar."""
    svg = page.get_svg_image(matrix=fitz.Matrix(1, 1))
    if drop_background:
        svg, count = BACKGROUND_PATH.subn("", svg, count=1)
        if count == 0:
            raise SystemExit(f"{path.name}: zemin dikdörtgeni bulunamadi, desen guncellenmeli")
    if crop:
        svg = keep_only(svg, page, box)

    view_box = f"{box.x0:.3f} {box.y0:.3f} {box.width:.3f} {box.height:.3f}"
    svg = re.sub(
        r'width="[\d.]+" height="[\d.]+" viewBox="[^"]+"',
        f'width="{box.width:.3f}" height="{box.height:.3f}" viewBox="{view_box}"',
        svg,
        count=1,
    )
    path.write_text(svg, encoding="utf-8")
    print(f"  {path.relative_to(ROOT)}  viewBox={view_box}  {len(svg) // 1024} KB")


def write_png(
    page: fitz.Page,
    box: fitz.Rect,
    path: Path,
    size: int,
    background: tuple[int, int, int, int] = (0, 0, 0, 0),
) -> None:
    """Kare PNG üretir: işaret ortalanır, kenarlarda %10 boşluk bırakılır."""
    scale = (size * 0.8) / max(box.width, box.height)
    pix = page.get_pixmap(matrix=fitz.Matrix(scale, scale), clip=box, alpha=True)

    mark = Image.frombytes("RGBA", (pix.width, pix.height), pix.samples)
    canvas = Image.new("RGBA", (size, size), background)
    canvas.alpha_composite(mark, ((size - pix.width) // 2, (size - pix.height) // 2))
    canvas.save(path)
    print(f"  {path.relative_to(ROOT)}  {size}x{size}")


def main() -> None:
    pdf_path = sys.argv[1] if len(sys.argv) > 1 else DEFAULT_PDF
    doc = fitz.open(pdf_path)
    LOGO_DIR.mkdir(parents=True, exist_ok=True)

    light, dark = doc[0], doc[1]

    print("SVG:")
    write_svg(light, content_box(light), LOGO_DIR / "ledlamp-logo.svg")
    write_svg(dark, content_box(dark, skip_full_page=True), LOGO_DIR / "ledlamp-logo-white.svg", drop_background=True)
    write_svg(light, MARK_CLIP, LOGO_DIR / "ledlamp-mark.svg", crop=True)

    print("PNG:")
    white = (255, 255, 255, 255)
    write_png(light, MARK_CLIP, APP_DIR / "icon.png", 512, background=white)
    write_png(light, MARK_CLIP, APP_DIR / "apple-icon.png", 180, background=white)
    write_png(light, MARK_CLIP, LOGO_DIR / "ledlamp-mark.png", 512)

    doc.close()


if __name__ == "__main__":
    main()
