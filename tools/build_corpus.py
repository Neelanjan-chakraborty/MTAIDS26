#!/usr/bin/env python3
"""Build an AI/RAG-ready text corpus from the study material in this repo.

Outputs (all under corpus/):
  text/<source path>.md   extracted text per file, YAML front matter + "## Page N" sections
  manifest.jsonl          one record per source file (metadata, extraction status, sha256)
  chunks.jsonl            ~retrieval-sized chunks with metadata, ready to embed
  subjects.json           subject catalogue (code, name, semester, credits, syllabus units)

Extraction: PDF via PyMuPDF, DOCX, PPTX, notebooks, text/code. If the `tesseract`
binary is on PATH, images and scanned PDF pages are OCR'd too. Unchanged files
(same sha256 and same OCR availability) are reused from the previous run.

Usage: python tools/build_corpus.py [--no-ocr]
"""
from __future__ import annotations

import argparse
import hashlib
import html
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "corpus"
REPO = "https://github.com/Neelanjan-chakraborty/MTAIDS26"
SITE = "https://neelanjan-chakraborty.github.io/MTAIDS26"

CATEGORY = {"PC": "Program Core", "PE": "Program Elective", "UC": "University Core",
            "SE": "Skill Enhancement", "DI": "Major Project"}
SECTION = {"Notes": "notes", "Practicals": "practicals", "Question Paper": "question-paper"}
EXAMS = ["TA_1", "Mid Sem", "Block-Mid (Suppli Paper)", "TA_2", "End Sem"]
TEXT_EXT = {"md", "txt", "py", "sh", "ps1", "bat", "csv", "log", "json", "yml", "yaml", "c", "cpp", "java", "js", "r", "sql"}
IMAGE_EXT = {"png", "jpg", "jpeg", "webp", "tif", "tiff", "bmp"}
SKIP_NAMES = {".gitkeep", ".DS_Store", "Thumbs.db", ".picasa.ini"}
SKIP_DIRS = {".picasaoriginals"}
OCR_MIN_CHARS = 40  # pages with less extractable text than this are treated as scanned
CHUNK_CHARS = 2000
CHUNK_OVERLAP = 200


def source_files() -> list[str]:
    try:
        out = subprocess.run(["git", "ls-files", "-z"], cwd=ROOT, capture_output=True, check=True).stdout
        files = [f for f in out.decode().split("\0") if f]
    except (OSError, subprocess.CalledProcessError):
        files = [p.relative_to(ROOT).as_posix() for p in ROOT.rglob("*") if p.is_file()]
    keep = []
    for f in files:
        parts = f.split("/")
        if not (re.match(r"Semester-\d+$", parts[0]) or parts[0] == "Placement" or f == "Syllabus - MTech AIDS.pdf"):
            continue
        if parts[-1] in SKIP_NAMES or parts[-1].startswith("~$") or SKIP_DIRS & set(parts):
            continue
        if (ROOT / f).is_file():
            keep.append(f)
    return sorted(keep)


def metadata(rel: str) -> dict:
    parts = rel.split("/")
    m: dict = {"source_path": rel, "file_name": parts[-1], "file_type": Path(rel).suffix.lstrip(".").lower()}
    if rel == "Syllabus - MTech AIDS.pdf":
        m["section"] = "syllabus"
    elif parts[0] == "Placement":
        m["section"] = "placement"
    else:
        m["semester"] = int(parts[0].split("-")[1])
        m["section"] = SECTION.get(parts[1], parts[1].lower())
        for p in parts[2:-1]:
            sm = re.match(r"MTAI26-([A-Z]{2})-(\d+)(L?) - (.+)$", p)
            if sm:
                cat, num, lab, name = sm.groups()
                m["subject_code"] = f"MTAI26-{cat}-{num}"
                m["subject_name"] = re.sub(r" Laboratory$", "", name) if lab else name
                m["category"] = CATEGORY.get(cat, cat)
                if lab:
                    m["lab"] = True
            elif p in EXAMS:
                m["exam"] = p
            elif p == "Electives":
                m["elective"] = True
        if parts[-1] == "README.md" and "subject_code" in m and len(parts) == (5 if m.get("elective") else 4):
            m["section"] = "syllabus"
    bm = re.search(r"Batch (\d{4}-\d{2})\s*\(?([A-Za-z]+)\)?", rel)
    if bm:
        m["batch"], m["campus"] = bm.group(1), bm.group(2)
    m["github_url"] = f"{REPO}/blob/main/" + "/".join(_q(p) for p in parts)
    m["raw_url"] = f"{REPO}/raw/main/" + "/".join(_q(p) for p in parts)
    if parts[0].startswith("Semester-"):
        m["site_file_url"] = f"{SITE}/files/" + "/".join(_q(p) for p in parts)
    if "subject_code" in m:
        m["site_subject_url"] = f"{SITE}/subject/{m['subject_code'].removeprefix('MTAI26-').lower()}/"
    return m


def _q(s: str) -> str:
    from urllib.parse import quote
    return quote(s)


def title_of(m: dict) -> str:
    bits = []
    if "semester" in m:
        bits.append(f"Semester {m['semester']}")
    if "subject_code" in m:
        bits.append(f"{m['subject_code']} {m['subject_name']}")
    bits.append({"notes": "Notes", "practicals": "Practicals", "question-paper": "Question Paper",
                 "placement": "Placement", "syllabus": "Syllabus"}.get(m["section"], m["section"]))
    if "exam" in m:
        bits.append(m["exam"])
    if "batch" in m:
        bits.append(f"Batch {m['batch']} {m['campus']}")
    bits.append(Path(m["file_name"]).stem)
    return " › ".join(bits)


# ---------- extraction ----------

def ocr_image(path: Path) -> str:
    r = subprocess.run(["tesseract", str(path), "-", "--psm", "3"], capture_output=True, text=True)
    return r.stdout


def clean(s: str) -> str:
    s = s.replace("\x00", "").replace("\r\n", "\n").replace("\r", "\n")
    s = re.sub(r"[ \t]+\n", "\n", s)
    s = re.sub(r"\n[ \t]{2,}(?=\S)", "\n", s)  # layout indentation from PDF text
    s = re.sub(r"\n{3,}", "\n\n", s)
    return s.strip()


def extract(path: Path, ext: str, ocr: bool) -> tuple[list[str], str]:
    """Return (pages, method). Single-page formats return one 'page'."""
    if ext == "pdf":
        import pymupdf
        pages, used_ocr = [], False
        with pymupdf.open(path) as doc:
            for page in doc:
                t = page.get_text("text", sort=True)
                if ocr and len(t.strip()) < OCR_MIN_CHARS:
                    with tempfile.TemporaryDirectory() as td:
                        img = Path(td) / "p.png"
                        page.get_pixmap(dpi=200).save(img)
                        o = ocr_image(img)
                    if len(o.strip()) > len(t.strip()):
                        t, used_ocr = o, True
                pages.append(clean(t))
        return pages, "pdf-text+ocr" if used_ocr else "pdf-text"
    if ext in IMAGE_EXT:
        return ([clean(ocr_image(path))], "ocr") if ocr else ([""], "none")
    if ext == "docx":
        import docx
        d = docx.Document(str(path))
        lines = []
        for p in d.paragraphs:
            if not p.text.strip():
                continue
            style = (p.style.name or "").lower() if p.style is not None else ""
            hm = re.match(r"heading (\d)", style)
            lines.append(("#" * (int(hm.group(1)) + 2) + " " if hm else "") + p.text)
        for t in d.tables:
            for row in t.rows:
                lines.append("| " + " | ".join(c.text.strip().replace("\n", " ") for c in row.cells) + " |")
        return [clean("\n\n".join(lines))], "docx"
    if ext == "pptx":
        from pptx import Presentation
        pages = []
        for s in Presentation(str(path)).slides:
            texts = [sh.text_frame.text for sh in s.shapes if sh.has_text_frame and sh.text_frame.text.strip()]
            if s.has_notes_slide and s.notes_slide.notes_text_frame.text.strip():
                texts.append("Speaker notes: " + s.notes_slide.notes_text_frame.text)
            pages.append(clean("\n\n".join(texts)))
        return pages, "pptx"
    if ext == "ipynb":
        nb = json.loads(path.read_text(encoding="utf-8", errors="replace"))
        out = []
        for c in nb.get("cells", []):
            src = "".join(c.get("source", []))
            if not src.strip():
                continue
            if c.get("cell_type") == "code":
                out.append(f"```python\n{src}\n```")
                for o in c.get("outputs", []):
                    txt = "".join(o.get("text", []) or o.get("data", {}).get("text/plain", []))
                    if txt.strip():
                        out.append("Output:\n```\n" + txt[:2000] + "\n```")
            else:
                out.append(src)
        return [clean("\n\n".join(out))], "ipynb"
    if ext in {"html", "htm"}:
        s = path.read_text(encoding="utf-8", errors="replace")
        s = re.sub(r"(?is)<(script|style)\b.*?</\1>", " ", s)
        s = re.sub(r"(?i)<br\s*/?>|</(p|div|h\d|li|tr)>", "\n", s)
        return [clean(html.unescape(re.sub(r"<[^>]+>", " ", s)))], "html"
    if ext in TEXT_EXT:
        s = path.read_text(encoding="utf-8", errors="replace")
        if ext == "md":
            s = re.sub(r"\A---\n.*?\n---\n", "", s, flags=re.S)
        elif ext not in {"txt", "log", "csv"}:
            s = f"```{ext}\n{s}\n```"
        return [clean(s)], "text"
    return [""], "unsupported"


# ---------- chunking ----------

def paragraphs(pages: list[str]) -> list[tuple[int, str]]:
    """(page number, paragraph) pairs; over-long paragraphs are hard-split on sentence/space."""
    out = []
    for pi, page in enumerate(pages, 1):
        for p in re.split(r"\n{2,}", page):
            p = p.strip()
            while len(p) > CHUNK_CHARS:
                cut = max(p.rfind(". ", 0, CHUNK_CHARS), p.rfind(" ", 0, CHUNK_CHARS))
                cut = cut + 1 if cut > CHUNK_CHARS // 2 else CHUNK_CHARS
                out.append((pi, p[:cut].strip()))
                p = p[cut:].strip()
            if p:
                out.append((pi, p))
    return out


def make_chunks(doc_id: str, m: dict, pages: list[str]) -> list[dict]:
    """Pack paragraphs into ~CHUNK_CHARS chunks across page breaks, overlapping by one short paragraph."""
    keys = ("source_path", "section", "semester", "subject_code", "subject_name", "category",
            "exam", "batch", "campus", "file_type", "github_url", "site_file_url")
    base = {k: m[k] for k in keys if k in m}
    paged = len(pages) > 1
    groups, cur = [], []
    for para in paragraphs(pages):
        if cur and sum(len(t) + 2 for _, t in cur) + len(para[1]) > CHUNK_CHARS:
            groups.append(cur)
            cur = [cur[-1]] if len(cur[-1][1]) <= CHUNK_OVERLAP else []
        cur.append(para)
    if cur:
        groups.append(cur)
    out = []
    for g in groups:
        p0, p1 = g[0][0], g[-1][0]
        where = (f" · page {p0}" if p0 == p1 else f" · pages {p0}-{p1}") if paged else ""
        out.append({
            "id": f"{doc_id}#{len(out)}",
            "doc_id": doc_id,
            "title": m["title"],
            **({"page_start": p0, "page_end": p1} if paged else {}),
            **base,
            # Prefixing the breadcrumb gives embeddings the subject context even for terse fragments.
            "text": f"[{m['title']}{where}]\n" + "\n\n".join(t for _, t in g),
        })
    return out


# ---------- subjects ----------

def subjects() -> list[dict]:
    out = []
    for readme in sorted(ROOT.glob("Semester-*/Notes/**/MTAI26-*/README.md")):
        s = readme.read_text(encoding="utf-8")
        fm = re.match(r"---\n(.*?)\n---\n", s, re.S)
        if not fm:
            continue
        data = {}
        for line in fm.group(1).splitlines():
            km = re.match(r'(\w+):\s*"?(.*?)"?\s*$', line)
            if km:
                v = km.group(2)
                data[km.group(1)] = int(v) if v.isdigit() else v
        units = re.findall(r"### (Unit-\d+)[^\n]*\n\n(.+?)\n", s)
        rel = readme.relative_to(ROOT).as_posix()
        code = data.get("subject_code", "")
        out.append({
            "subject_code": code,
            "subject_name": data.get("subject_name"),
            "semester": data.get("semester"),
            "category": data.get("category"),
            "credits": data.get("credits"),
            "kind": data.get("kind"),
            "units": [{"unit": u, "topics": t.strip()} for u, t in units],
            "syllabus_path": rel,
            "site_url": f"{SITE}/subject/{code.removeprefix('MTAI26-').lower()}/" if code else None,
        })
    return out


# ---------- main ----------

def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--no-ocr", action="store_true")
    args = ap.parse_args()
    ocr = not args.no_ocr and shutil.which("tesseract") is not None
    print(f"OCR: {'on' if ocr else 'off (install tesseract to OCR scans/images)'}")

    prev = {}
    mf = OUT / "manifest.jsonl"
    if mf.exists():
        for line in mf.read_text(encoding="utf-8").splitlines():
            r = json.loads(line)
            prev[r["source_path"]] = r
    prev_chunks: dict[str, list[dict]] = {}
    cf = OUT / "chunks.jsonl"
    if cf.exists():
        for line in cf.read_text(encoding="utf-8").splitlines():
            c = json.loads(line)
            prev_chunks.setdefault(c["doc_id"], []).append(c)

    text_dir = OUT / "text"
    manifest, chunks, written = [], [], set()
    files = source_files()
    for i, rel in enumerate(files, 1):
        path = ROOT / rel
        sha = hashlib.sha256(path.read_bytes()).hexdigest()
        m = metadata(rel)
        doc_id = hashlib.sha1(rel.encode()).hexdigest()[:12]
        m = {"id": doc_id, "title": title_of(m), **m, "sha256": sha, "bytes": path.stat().st_size}
        out_md = text_dir / (rel + ".md")
        old = prev.get(rel)
        # Reuse unchanged files; redo them only if OCR has become available and they have scanned pages.
        # Never the reverse, so a local run without tesseract keeps OCR text produced in CI.
        reusable = (old and old.get("sha256") == sha
                    and not (ocr and not old.get("ocr_available") and old.get("low_text_pages", 0))
                    and (not old.get("text_path") or (ROOT / old["text_path"]).exists()))
        if reusable:
            m.update({k: old[k] for k in ("pages", "chars", "low_text_pages", "extraction", "ocr_available",
                                          "needs_ocr", "text_path") if k in old})
            chunks.extend(prev_chunks.get(doc_id, []))
            if m.get("text_path"):
                written.add(ROOT / m["text_path"])
            manifest.append(m)
            continue
        print(f"[{i}/{len(files)}] {rel}")
        try:
            pages, method = extract(path, m["file_type"], ocr)
        except Exception as e:  # corrupt/encrypted files shouldn't stop the build
            print(f"  ! {e}", file=sys.stderr)
            pages, method = [""], f"error: {type(e).__name__}"
        chars = sum(len(p) for p in pages)
        visual = m["file_type"] in IMAGE_EXT or m["file_type"] == "pdf"
        m.update({"pages": len(pages), "chars": chars,
                  "low_text_pages": sum(len(p) < OCR_MIN_CHARS for p in pages) if visual else 0,
                  "extraction": method, "ocr_available": ocr,
                  "needs_ocr": visual and chars < OCR_MIN_CHARS})
        if chars:
            fm = {k: v for k, v in m.items() if k not in ("sha256", "ocr_available", "needs_ocr", "low_text_pages", "bytes")}
            body = []
            for pi, p in enumerate(pages, 1):
                if len(pages) > 1:
                    body.append(f"## Page {pi}\n\n{p or '_(no text on this page)_'}")
                else:
                    body.append(p)
            out_md.parent.mkdir(parents=True, exist_ok=True)
            out_md.write_text("---\n" + "".join(f"{k}: {json.dumps(v, ensure_ascii=False)}\n" for k, v in fm.items())
                              + "---\n\n# " + m["title"] + "\n\n" + "\n\n".join(body) + "\n", encoding="utf-8")
            m["text_path"] = out_md.relative_to(ROOT).as_posix()
            written.add(out_md)
            chunks.extend(make_chunks(doc_id, m, pages))
        manifest.append(m)

    # drop text files whose source was removed
    if text_dir.exists():
        for p in text_dir.rglob("*.md"):
            if p not in written:
                p.unlink()
        for d in sorted((p for p in text_dir.rglob("*") if p.is_dir()), key=lambda p: -len(p.parts)):
            if not any(d.iterdir()):
                d.rmdir()

    OUT.mkdir(exist_ok=True)
    mf.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in manifest), encoding="utf-8")
    cf.write_text("".join(json.dumps(c, ensure_ascii=False) + "\n" for c in chunks), encoding="utf-8")
    (OUT / "subjects.json").write_text(json.dumps(subjects(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    pending = sum(1 for r in manifest if r.get("needs_ocr"))
    print(f"{len(manifest)} files, {sum(1 for r in manifest if r.get('text_path'))} with text, "
          f"{len(chunks)} chunks, {pending} need OCR")


if __name__ == "__main__":
    main()
