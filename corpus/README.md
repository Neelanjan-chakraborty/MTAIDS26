---
pretty_name: MTAIDS26 Study Corpus (NFSU M.Tech. AI & DS, Cyber Security)
language: [en]
license: other
task_categories: [question-answering, text-retrieval]
tags: [education, cyber-security, artificial-intelligence, data-science, forensics, rag, nfsu]
configs:
  - config_name: chunks
    data_files: chunks.jsonl
    default: true
  - config_name: manifest
    data_files: manifest.jsonl
---

# MTAIDS26 study corpus

Machine-readable text of everything in this repo: notes, practicals, question papers, syllabus and placement Q&A for the M.Tech. Artificial Intelligence & Data Science (Specialisation in Cyber Security) programme at NFSU. Built for search, RAG / multimodal RAG pipelines and AI study assistants.

**Generated. Do not edit by hand.** `tools/build_corpus.py` rebuilds it, and CI runs it on every push to `main`.

## Files

| File | What it holds |
|---|---|
| `chunks.jsonl` | Retrieval-sized chunks (~2,000 characters, split on paragraph boundaries, short overlap). Embed these. |
| `manifest.jsonl` | One record per source file, including images and files with no text yet. |
| `subjects.json` | Subject catalogue: code, name, semester, category, credits, syllabus units. |
| `text/<source path>.md` | Full extracted text per file: YAML front matter, then `## Page N` sections for paged documents. |

Published on the website too: `https://neelanjan-chakraborty.github.io/MTAIDS26/corpus/…`, with an index at [`/llms.txt`](https://neelanjan-chakraborty.github.io/MTAIDS26/llms.txt) and all text in one file at [`/llms-full.txt`](https://neelanjan-chakraborty.github.io/MTAIDS26/llms-full.txt).

## Chunk schema

```jsonc
{
  "id": "1a2b3c4d5e6f#3",              // <doc_id>#<chunk index>
  "doc_id": "1a2b3c4d5e6f",            // stable: sha1 of the source path
  "title": "Semester 1 › MTAI26-PC-102 Network Security and Forensics › Notes › Batch 2024-26 Goa › NSF_Unit_1_A",
  "page_start": 4, "page_end": 5,      // paged documents only
  "source_path": "Semester-1/Notes/…/NSF_Unit_1_A.pdf",
  "section": "notes",                  // notes | practicals | question-paper | syllabus | placement
  "semester": 1,
  "subject_code": "MTAI26-PC-102",
  "subject_name": "Network Security and Forensics",
  "category": "Program Core",
  "exam": "End Sem",                   // question papers: TA_1 | Mid Sem | Block-Mid (Suppli Paper) | TA_2 | End Sem
  "batch": "2024-26", "campus": "Goa", // material from earlier batches
  "file_type": "pdf",
  "github_url": "https://github.com/…/blob/main/…",
  "site_file_url": "https://neelanjan-chakraborty.github.io/MTAIDS26/files/…",
  "text": "[<title> · pages 4-5]\n<chunk text>"
}
```

Each chunk's `text` starts with its breadcrumb title, so the embedding carries the subject context even when the fragment is terse. Keys that don't apply are omitted.

Manifest records add `file_name`, `raw_url`, `sha256`, `bytes`, `pages`, `chars`, `extraction` (`pdf-text`, `pdf-text+ocr`, `ocr`, `docx`, `pptx`, `ipynb`, `text`, `html`, `none`), `needs_ocr` and `text_path`.

## Using it

Load into any vector store and filter on metadata:

```python
import json
chunks = [json.loads(l) for l in open("corpus/chunks.jsonl", encoding="utf-8")]

# e.g. only End Sem papers for Semester 1
papers = [c for c in chunks if c.get("exam") == "End Sem" and c.get("semester") == 1]
```

From Hugging Face (if mirrored there) or straight from GitHub:

```python
from datasets import load_dataset
ds = load_dataset("json", data_files="https://raw.githubusercontent.com/Neelanjan-chakraborty/MTAIDS26/main/corpus/chunks.jsonl")
```

For multimodal RAG, use `manifest.jsonl`: records with `needs_ocr: true` are handwritten scans and image-only PDFs. Send the original file (`raw_url`) to a vision model or image embedder instead of the text.

Useful filters: `section` (notes vs past papers), `subject_code`, `semester`, `exam`, `batch`/`campus`. Cite answers with `github_url` or `site_file_url`, plus `page_start`.

## Rebuilding locally

```bash
python -m venv .venv && .venv/bin/pip install -r tools/requirements.txt
brew install tesseract   # optional: OCR for scans and images (apt install tesseract-ocr on Linux)
.venv/bin/python tools/build_corpus.py
```

Files whose contents haven't changed are reused, so later runs are fast.

## Provenance and licence

Contributed by students. Batch 2024-26 material is adapted from [sinister-virus/AiDS_SiCS](https://github.com/sinister-virus/AiDS_SiCS). Syllabus © NFSU. Copyright stays with the original authors. Use it for study. Don't republish it commercially.
