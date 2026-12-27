from html import escape
from pathlib import Path
import os
import shutil
import subprocess

from docx import Document


ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
RESUME = PUBLIC / "resume-adarsh.pdf"
RESUME_PREVIEW = PUBLIC / "resume-adarsh-preview.png"
COVER_LETTER = PUBLIC / "coverletter-adarsh.docx"
COVER_PREVIEW = PUBLIC / "coverletter-adarsh-preview.html"


def sync_resume_preview():
    poppler = os.environ.get("POPPLER_BIN") or shutil.which("pdftoppm")
    fallback = Path(r"E:\poppler-24.08.0\Library\bin\pdftoppm.exe")
    if not poppler and fallback.exists():
        poppler = str(fallback)
    if not poppler:
        raise RuntimeError("pdftoppm was not found. Install Poppler, add it to PATH, or set POPPLER_BIN.")
    subprocess.run(
        [poppler, "-png", "-r", "180", "-singlefile", str(RESUME), str(RESUME_PREVIEW.with_suffix(""))],
        check=True,
    )


def paragraph_html(paragraph, index):
    pieces = []
    for run in paragraph.runs:
        content = escape(run.text).replace("\n", "<br>")
        if run.bold:
            content = f"<strong>{content}</strong>"
        if run.italic:
            content = f"<em>{content}</em>"
        pieces.append(content)
    content = "".join(pieces) or escape(paragraph.text)
    class_name = "cover-name" if index == 0 else "cover-subtitle" if index == 1 else "cover-contact" if index == 2 else "cover-subject" if paragraph.text.lower().startswith("subject:") else ""
    class_attr = f' class="{class_name}"' if class_name else ""
    return f"<p{class_attr}>{content}</p>"


def sync_cover_letter_preview():
    document = Document(COVER_LETTER)
    paragraphs = [paragraph_html(paragraph, index) for index, paragraph in enumerate(p for p in document.paragraphs if p.text.strip())]
    page = """<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<style>
*{box-sizing:border-box}html,body{margin:0;min-height:100%;background:#fff;color:#172033;font-family:Arial,Helvetica,sans-serif}
main{width:min(100%,800px);min-height:100vh;margin:auto;padding:clamp(24px,6vw,64px);line-height:1.72;font-size:16px}
p{margin:0 0 18px}.cover-name{margin-bottom:3px;color:#123b74;font-size:28px;font-weight:700;line-height:1.2}
.cover-subtitle{margin-bottom:5px;color:#475569;font-weight:600}.cover-contact{margin-bottom:28px;color:#475569;font-size:14px}
.cover-subject{margin-bottom:22px;padding-bottom:12px;border-bottom:2px solid #2563eb;font-weight:700;color:#123b74}
@media(max-width:480px){main{padding:24px 20px;font-size:15px;line-height:1.65}.cover-name{font-size:24px}}
</style></head><body><main>""" + "\n".join(paragraphs) + "</main></body></html>"
    COVER_PREVIEW.write_text(page, encoding="utf-8")


if __name__ == "__main__":
    if RESUME.exists():
        try:
            sync_resume_preview()
            print(f"Updated {RESUME_PREVIEW}")
        except Exception as error:
            print(f"Resume preview not updated: {error}")
    if COVER_LETTER.exists():
        try:
            sync_cover_letter_preview()
            print(f"Updated {COVER_PREVIEW}")
        except Exception as error:
            raise SystemExit(f"Cover letter preview not updated: {error}")
