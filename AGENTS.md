# Notes for AI agents

This repo is study material for NFSU's M.Tech. AI & Data Science (Cyber Security) programme. It also includes the Astro site that publishes it.

## Reading the material
- Start with `corpus/`, not the binaries. `corpus/text/<source path>.md` holds the extracted text of every PDF, docx, pptx, notebook and (where OCR ran) scan. `corpus/chunks.jsonl` is pre-chunked for retrieval. See `corpus/README.md` for the schema.
- `corpus/subjects.json` (or each subject's `Semester-N/Notes/MTAI26-*/README.md`) gives the syllabus: units, course outcomes, reference books.
- `needs_ocr: true` in `corpus/manifest.jsonl` marks a handwritten scan or an image-only PDF with no text yet. Open the original file with a vision model.
- When answering from the material, cite the source file (`github_url` / `site_file_url`) and the page.

## Changing the repo
- New material goes in `Semester-N/<Notes|Practicals|Question Paper>/<subject folder>/`. See `CONTRIBUTING.md`. Keep the folder names as they are: the site and the corpus builder parse them.
- Never edit `corpus/` by hand. Regenerate it with `python tools/build_corpus.py` (deps: `tools/requirements.txt`, plus `tesseract` for OCR). CI rebuilds it and commits it on push to `main`.
- Site: `cd site && npm install && npm run build`. Pages are in `site/src/pages`. Content discovery is in `site/src/lib/content.ts`, and corpus access is in `site/src/lib/corpus.ts`.
