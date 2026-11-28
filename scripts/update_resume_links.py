"""Inject verified project and certificate hyperlinks into approved resume PDF without altering text or layout."""
from __future__ import annotations

import json
from pathlib import Path
import fitz  # PyMuPDF
from PIL import Image, ImageChops

ROOT = Path(__file__).resolve().parents[1]
REGISTRY_PATH = ROOT / "src" / "data" / "projectRegistry.json"
SOURCE_PDF = Path(r"C:\Users\Aryan\Downloads\Krushil_Modi_Resume (2).pdf")
DEST_PDF = ROOT / "public" / "resume" / "Krushil_Modi_Resume.pdf"
SCRATCH_VERIFY = Path(r"C:\Users\Aryan\.gemini\antigravity\brain\38c9bc11-0f09-4f4d-85f0-72df4684ac07\scratch\resume_updated_render.png")


def main() -> None:
    if not SOURCE_PDF.exists():
        raise FileNotFoundError(f"Original approved resume not found: {SOURCE_PDF}")

    registry = json.loads(REGISTRY_PATH.read_text(encoding="utf-8"))
    DEST_PDF.parent.mkdir(parents=True, exist_ok=True)

    doc_orig = fitz.open(SOURCE_PDF)
    assert len(doc_orig) == 1, f"Expected 1-page resume, got {len(doc_orig)}"
    orig_text = doc_orig[0].get_text("text")
    orig_pix = doc_orig[0].get_pixmap(dpi=150)

    doc = fitz.open(SOURCE_PDF)
    page = doc[0]
    existing_uris = {lk.get("uri") for lk in page.get_links() if lk.get("uri")}

    # 1. Clickable email annotation
    email_uri = registry["resume"]["email"]
    email_text = email_uri.replace("mailto:", "")
    if email_uri not in existing_uris:
        rects = page.search_for(email_text)
        assert rects, f"Could not find email text in PDF: {email_text}"
        for rect in rects:
            page.insert_link({"kind": fitz.LINK_URI, "from": rect, "uri": email_uri})

    # 2. Clickable project title annotations (y between 200 and 500)
    for proj in registry["projects"]:
        title = proj.get("resumeTitle")
        target = proj.get("resumeTargetUrl")
        if not title or not target:
            continue
        rects = [r for r in page.search_for(title) if 200 <= r.y0 <= 500]
        assert rects, f"Could not locate resume project title: {title!r}"
        for rect in rects:
            page.insert_link({"kind": fitz.LINK_URI, "from": rect, "uri": target})

    # 3. Clickable verified certificate annotations (strictly within certifications block, y >= minY)
    for cert in registry.get("certificates", []):
        phrases = cert.get("resumeMatchPhrases") or []
        verify_url = cert.get("verifyUrl")
        min_y = cert.get("minY", 535)
        if not phrases or not verify_url:
            continue
        matched_rects = []
        for phrase in phrases:
            hits = [r for r in page.search_for(phrase) if r.y0 >= min_y]
            assert hits, f"Certificate phrase {phrase!r} not found >= y={min_y}"
            matched_rects.append(hits[0])
        combined = matched_rects[0]
        for r in matched_rects[1:]:
            combined = combined | r
        page.insert_link({"kind": fitz.LINK_URI, "from": combined, "uri": verify_url})

    doc.save(DEST_PDF, garbage=3, deflate=True)
    doc.close()

    # Verify strict text + visual equivalence
    doc_new = fitz.open(DEST_PDF)
    assert len(doc_new) == 1, f"Updated PDF must remain 1 page, got {len(doc_new)}"
    new_text = doc_new[0].get_text("text")
    assert new_text == orig_text, "PDF text altered unexpectedly!"

    new_pix = doc_new[0].get_pixmap(dpi=150)
    im1 = Image.frombytes("RGB", [orig_pix.width, orig_pix.height], orig_pix.samples)
    im2 = Image.frombytes("RGB", [new_pix.width, new_pix.height], new_pix.samples)
    bbox = ImageChops.difference(im1, im2).getbbox()
    assert bbox is None, f"Visual pixel diff detected inside PDF render: {bbox}"

    SCRATCH_VERIFY.parent.mkdir(parents=True, exist_ok=True)
    im2.save(SCRATCH_VERIFY)

    links = doc_new[0].get_links()
    print(f"PASS: 1-page PDF saved cleanly to {DEST_PDF.relative_to(ROOT)} ({DEST_PDF.stat().st_size // 1024} KB)")
    print("PASS: Extracted text 100% identical; rendered pixels 100% identical (0 pixel diff).")
    print(f"Verified {len(links)} clickable URI annotations:")
    for lk in links:
        print(f"  -> {lk.get('uri')} | rect={tuple(round(x, 1) for x in lk['from'])}")


if __name__ == "__main__":
    main()
