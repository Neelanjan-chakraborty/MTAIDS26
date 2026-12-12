# MTAIDS26

**Website:** https://neelanjan-chakraborty.github.io/MTAIDS26/ (built from this repo with Astro; see `site/`)

Semester-wise notes, practicals and question papers.

## Structure

```
Semester-N/
├── Notes/
│   └── <SubjectCode> - <SubjectName>/
├── Practicals/
│   └── <SubjectCode> - <SubjectName>/
└── Question Paper/
    └── <SubjectCode> - <SubjectName>/
```

Example: `Semester-1/Notes/MTAI26-PC-101 - Mathematical Foundation for Artificial Intelligence/`

## Question Paper layout (Semesters 1 & 2)

Each subject folder contains:

```
TA_1/
Mid Sem/
Block-Mid (Suppli Paper)/
TA_2/
End Sem/
```

See [CONTRIBUTING.md](CONTRIBUTING.md) to add files.

## Supported file types (previewed on the website)

| Where | Files |
|---|---|
| Notes | PDF, handwritten scans (png/jpg/webp), Markdown, interactive HTML (e.g. Claude artifacts), notebooks, text |
| Practicals | scripts (`.sh .py .ps1 .bat`), logs, `.pcap`/`.pcapng` (packet table in browser), `.ipynb`, PDF, CSV, images |
| Question Paper | PDF or images, inside the exam folder |

Anything else can still be downloaded. Files above 100 MB cannot be pushed to GitHub.

## For AI tools, search and RAG

Everything is also available as machine-readable text, rebuilt by CI on every push:

- [`corpus/`](corpus/README.md): extracted Markdown for every PDF, docx, pptx, notebook and scan (OCR), plus `chunks.jsonl` (RAG-ready chunks with subject, semester, exam and page metadata), `manifest.jsonl` and `subjects.json`
- [`llms.txt`](llms.txt) and [`AGENTS.md`](AGENTS.md): guides for LLMs and coding agents
- Website: [`/llms.txt`](https://neelanjan-chakraborty.github.io/MTAIDS26/llms.txt), [`/llms-full.txt`](https://neelanjan-chakraborty.github.io/MTAIDS26/llms-full.txt), a sitemap, schema.org `Course` data, and an "Extracted text" section plus a Markdown link on every file page

Rebuild locally with `pip install -r tools/requirements.txt && python tools/build_corpus.py` (install `tesseract` for OCR).

## Run the site locally

```
cd site
npm install
npm run dev      # or: npm run build
```

Deployment is automatic on push to `main` (GitHub Actions -> Pages).

## Credits
Batch 2024-26 material (notes, labs, question papers, placement Q&A) is adapted from [sinister-virus/AiDS_SiCS](https://github.com/sinister-virus/AiDS_SiCS) (also mirrored at [kp7742/NFSU_MTech_AiDS](https://github.com/kp7742/NFSU_MTech_AiDS)). Books, videos and files over 20 MB were left out.
