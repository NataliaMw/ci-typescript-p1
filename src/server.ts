import express from "express";
import { markdownToHtml } from "./pipeline/markdown.js";
import { htmlToPdf } from "./pipeline/htmlToPdf.js";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const css = readFileSync(resolve(__dirname, "./templates/default.css"), "utf-8");

const app = express();
app.use(express.json({ limit: "1mb" }));

app.post("/api/render", async (req, res) => {
  const md = typeof req.body?.markdown === "string" ? req.body.markdown : "";
  if (!md.trim()) {
    res.status(400).json({ error: "markdown is required" });
    return;
  }
  try {
    const body = markdownToHtml(md);
    const html = `<!doctype html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${body}</body></html>`;
    const pdf = await htmlToPdf(html);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'inline; filename="resume.pdf"');
    res.send(pdf);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
});

app.get("/api/health", (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT ?? 8787);
app.listen(port, () => {
  console.log(`resume-builder api up on :${port}`);
});
