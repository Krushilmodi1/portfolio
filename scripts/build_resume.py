"""Build A4 single-page Krushil_Modi_Resume.pdf from scripts/resume_source.html and verify text, fonts, links, and layout."""
from __future__ import annotations

import base64
import hashlib
import json
import subprocess
import tempfile
from pathlib import Path
import matplotlib
import pymupdf

ROOT = Path(__file__).resolve().parents[1]
SRC_HTML = ROOT / "scripts" / "resume_source.html"
DEST_PDF = ROOT / "public" / "resume" / "Krushil_Modi_Resume.pdf"
REGISTRY_JSON = ROOT / "src" / "data" / "projectRegistry.json"
KNOWLEDGE_JSON = ROOT / "src" / "data" / "assistantKnowledge.json"
EDGE_EXE = Path(r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe")
FONT_DIR = Path(matplotlib.__file__).resolve().parent / "mpl-data" / "fonts" / "ttf"


def _font_data_uri(filename: str) -> str:
    data = (FONT_DIR / filename).read_bytes()
    return "data:font/ttf;base64," + base64.b64encode(data).decode("ascii")


def _sync_resume_version(version: str) -> None:
    """Keep fallback resume version metadata aligned with the built PDF hash."""
    if REGISTRY_JSON.exists():
        reg = json.loads(REGISTRY_JSON.read_text(encoding="utf-8"))
        if isinstance(reg.get("resume"), dict):
            reg["resume"]["version"] = version
            REGISTRY_JSON.write_text(json.dumps(reg, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    if KNOWLEDGE_JSON.exists():
        know = json.loads(KNOWLEDGE_JSON.read_text(encoding="utf-8"))
        if isinstance(know.get("owner"), dict):
            know["owner"]["resumeUrl"] = f"/resume/Krushil_Modi_Resume.pdf?v={version}"
            KNOWLEDGE_JSON.write_text(json.dumps(know, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")


def main() -> None:
    if not SRC_HTML.exists():
        raise FileNotFoundError(f"Missing resume source HTML: {SRC_HTML}")
    if not EDGE_EXE.exists():
        raise FileNotFoundError(f"Microsoft Edge not found at {EDGE_EXE}")

    DEST_PDF.parent.mkdir(parents=True, exist_ok=True)
    html = SRC_HTML.read_text(encoding="utf-8")

    # Inline DejaVuSans fonts as data URIs so headless Edge embeds exact typography
    replacements = {
        "file:///C:/Users/Aryan/AppData/Local/Python/pythoncore-314-64/Lib/site-packages/matplotlib/mpl-data/fonts/ttf/DejaVuSans.ttf": _font_data_uri("DejaVuSans.ttf"),
        "file:///C:/Users/Aryan/AppData/Local/Python/pythoncore-314-64/Lib/site-packages/matplotlib/mpl-data/fonts/ttf/DejaVuSans-Bold.ttf": _font_data_uri("DejaVuSans-Bold.ttf"),
        "file:///C:/Users/Aryan/AppData/Local/Python/pythoncore-314-64/Lib/site-packages/matplotlib/mpl-data/fonts/ttf/DejaVuSans-Oblique.ttf": _font_data_uri("DejaVuSans-Oblique.ttf"),
    }
    for src, uri in replacements.items():
        html = html.replace(src, uri)

    with tempfile.NamedTemporaryFile("w", suffix=".html", encoding="utf-8", delete=False) as tmp:
        tmp.write(html)
        tmp_path = Path(tmp.name)

    try:
        subprocess.run(
            [
                str(EDGE_EXE),
                "--headless",
                "--disable-gpu",
                "--no-pdf-header-footer",
                f"--print-to-pdf={DEST_PDF}",
                tmp_path.as_uri(),
            ],
            check=True,
        )
    finally:
        tmp_path.unlink(missing_ok=True)

    doc = pymupdf.open(DEST_PDF)
    assert len(doc) == 1, f"Resume must remain 1 page, got {len(doc)}"
    page = doc[0]
    text = page.get_text("text")
    assert "Data Processing & Spatial SQLite ETL Pipeline" not in text
    assert "Big Data Analytics & AI" not in text
    assert "SUMMARY" in text and "TECHNICAL SKILLS" in text and "PROJECTS" in text
    links = page.get_links()
    fonts = {f[3] for f in page.get_fonts()}
    version = hashlib.sha256(DEST_PDF.read_bytes()).hexdigest()[:12]
    _sync_resume_version(version)
    print(f"Pages: {len(doc)} | Size: {DEST_PDF.stat().st_size // 1024} KB | Links: {len(links)} | Version: {version}")
    print("Embedded fonts:", sorted(fonts))


if __name__ == "__main__":
    main()
