import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

export const REPO_ROOT = path.resolve(process.cwd(), '..');
const SKIP = new Set(['.gitkeep', '.DS_Store', 'Thumbs.db']);
const TYPES = { Notes: 'notes', Practicals: 'practicals', 'Question Paper': 'qp' } as const;
export type Kind = (typeof TYPES)[keyof typeof TYPES];

export const CATEGORY: Record<string, string> = {
  PC: 'Program Core',
  PE: 'Program Elective',
  UC: 'University Core',
  SE: 'Skill Enhancement',
  DI: 'Major Project',
};
export const EXAMS = ['TA_1', 'Mid Sem', 'Block-Mid (Suppli Paper)', 'TA_2', 'End Sem'];

export interface FileItem {
  rel: string; // path from repo root, posix
  name: string;
  ext: string;
  size: number;
  group: string; // sub-folder inside the subject folder ('' if none)
  id: string; // url slug for the view page
}
export interface Section {
  dir: string;
  readme?: { data: Record<string, any>; body: string };
  files: FileItem[];
}
export interface Subject {
  code: string; // e.g. PC-101
  full: string; // MTAI26-PC-101
  name: string;
  semester: number;
  cat: string;
  category: string;
  notes?: Section;
  practicals?: Section;
  qp?: Section;
  labName?: string;
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const used = new Set<string>();
function makeId(rel: string) {
  let id = slug(rel.replace(/^Semester-/, 's').replace(/MTAI26-([A-Z]{2}-\d+L?) - [^/]+/, '$1').replace('Question Paper', 'qp')) || 'file';
  let i = 2;
  const base = id;
  while (used.has(id)) id = `${base}-${i++}`;
  used.add(id);
  return id;
}

function collect(dir: string, subjectDir: string, out: FileItem[]) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name) || e.name.startsWith('~$')) continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) collect(p, subjectDir, out);
    else {
      if (dir === subjectDir && e.name === 'README.md') continue;
      const rel = path.relative(REPO_ROOT, p).split(path.sep).join('/');
      const group = path.relative(subjectDir, dir).split(path.sep).join('/');
      out.push({ rel, name: e.name, ext: path.extname(e.name).slice(1).toLowerCase(), size: fs.statSync(p).size, group, id: makeId(rel) });
    }
  }
}

let cache: Subject[] | null = null;
export function getSubjects(): Subject[] {
  if (cache) return cache;
  const map = new Map<string, Subject>();
  const re = /^MTAI26-([A-Z]{2})-(\d+)(L?) - (.+)$/;
  for (const sem of fs.readdirSync(REPO_ROOT)) {
    const sm = /^Semester-(\d+)$/.exec(sem);
    if (!sm) continue;
    const semester = +sm[1];
    for (const [typeName, kind] of Object.entries(TYPES)) {
      const tdir = path.join(REPO_ROOT, sem, typeName);
      if (!fs.existsSync(tdir)) continue;
      const find = (d: string) => {
        for (const e of fs.readdirSync(d, { withFileTypes: true })) {
          if (!e.isDirectory()) continue;
          const m = re.exec(e.name);
          if (!m) { find(path.join(d, e.name)); continue; } // e.g. Electives/
          const [, cat, num, isLab, name] = m;
          const code = `${cat}-${num}`;
          const sdir = path.join(d, e.name);
          let s = map.get(code);
          if (!s) {
            s = { code, full: `MTAI26-${code}`, name: isLab ? name.replace(/ Laboratory$/, '') : name, semester, cat, category: CATEGORY[cat] ?? cat };
            map.set(code, s);
          }
          if (isLab) s.labName = name;
          const files: FileItem[] = [];
          collect(sdir, sdir, files);
          const rp = path.join(sdir, 'README.md');
          let readme;
          if (fs.existsSync(rp)) {
            const g = matter(fs.readFileSync(rp, 'utf8'));
            readme = { data: g.data, body: g.content };
          }
          files.sort((a, b) => a.group.localeCompare(b.group) || a.name.localeCompare(b.name, undefined, { numeric: true }));
          (s as any)[kind] = { dir: path.relative(REPO_ROOT, sdir).split(path.sep).join('/'), readme, files } satisfies Section;
        }
      };
      find(tdir);
    }
  }
  cache = [...map.values()].sort((a, b) => a.semester - b.semester || a.code.localeCompare(b.code));
  return cache;
}

export function allFiles() {
  const out: { file: FileItem; subject: Subject; kind: Kind }[] = [];
  for (const s of getSubjects())
    for (const k of ['notes', 'practicals', 'qp'] as Kind[]) for (const f of s[k]?.files ?? []) out.push({ file: f, subject: s, kind: k });
  return out;
}

export const KIND_LABEL: Record<Kind, string> = { notes: 'Notes', practicals: 'Practicals', qp: 'Question Papers' };
export const url = (p: string) => (import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p.replace(/^\//, ''));
export const fileUrl = (rel: string) => url('files/' + rel.split('/').map(encodeURIComponent).join('/'));
export const fmtSize = (n: number) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(1)} KB` : `${(n / 1048576).toFixed(1)} MB`);

const ICON: Record<string, string> = { pdf: '📕', png: '🖼️', jpg: '🖼️', jpeg: '🖼️', webp: '🖼️', gif: '🖼️', svg: '🖼️', html: '🌐', htm: '🌐', ipynb: '📓', pcap: '🦈', pcapng: '🦈', md: '📝', csv: '📊', log: '📜', sh: '⌨️', py: '🐍', ps1: '⌨️', bat: '⌨️' };
export const icon = (ext: string) => ICON[ext] ?? '📄';
