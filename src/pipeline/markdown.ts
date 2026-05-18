import { marked } from "marked";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

export interface ResumeSections {
  name: string;
  headline: string;
  body: string;
}

const NAME_RE = /^#\s+(.+)$/m;
const HEADLINE_RE = /^>\s+(.+)$/m;

export function extractSections(md: string): ResumeSections {
  const nameMatch = md.match(NAME_RE);
  const headlineMatch = md.match(HEADLINE_RE);
  return {
    name: nameMatch ? nameMatch[1].trim() : "Untitled",
    headline: headlineMatch ? headlineMatch[1].trim() : "",
    body: md.replace(NAME_RE, "").replace(HEADLINE_RE, "").trim()
  };
}

export function markdownToHtml(md: string): string {
  const sections = extractSections(md);
  const header = renderHeader(sections);
  const bodyHtml = marked.parse(sections.body, { async: false }) as string;
  return `<header class="resume-head">${header}</header><main class="resume-body">${bodyHtml}</main>`;
}

function renderHeader(s: ResumeSections): string {
  const headline = s.headline ? `<p class="headline">${escapeHtml(s.headline)}</p>` : "";
  return `<h1>${escapeHtml(s.name)}</h1>${headline}`;
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function wordCount(md: string): number {
  return md.trim().split(/\s+/).filter(Boolean).length;
}

export function hasContactBlock(md: string): boolean {
  return /(\bemail\b|\bphone\b|@[\w.-]+\.\w+)/i.test(md);
}
