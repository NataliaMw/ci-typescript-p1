import { describe, it, expect } from "vitest";
import {
  extractSections,
  markdownToHtml,
  wordCount,
  hasContactBlock
} from "../../src/pipeline/markdown.js";

describe("extractSections", () => {
  it("pulls the name from the first H1", () => {
    const s = extractSections("# Ada Lovelace\n\nsome body");
    expect(s.name).toBe("Ada Lovelace");
  });

  it("pulls the headline from the first blockquote", () => {
    const s = extractSections("# Ada\n> Mathematician\n\nbody");
    expect(s.headline).toBe("Mathematician");
  });

  it("defaults name to Untitled when missing", () => {
    const s = extractSections("just body text");
    expect(s.name).toBe("Untitled");
  });

  it("removes name and headline from body", () => {
    const s = extractSections("# Ada\n> Headline\n\nThe rest.");
    expect(s.body).toBe("The rest.");
  });
});

describe("markdownToHtml", () => {
  it("wraps output in resume-head and resume-body", () => {
    const html = markdownToHtml("# Ada\n> H\n\n## Skills\n- one");
    expect(html).toContain('class="resume-head"');
    expect(html).toContain('class="resume-body"');
  });

  it("escapes html inside the name", () => {
    const html = markdownToHtml("# <script>alert(1)</script>\n");
    expect(html).not.toContain("<script>alert");
    expect(html).toContain("&lt;script&gt;");
  });

  it("renders lists as ul", () => {
    const html = markdownToHtml("# x\n- a\n- b\n");
    expect(html).toMatch(/<ul>[\s\S]*<li>a<\/li>/);
  });
});

describe("wordCount", () => {
  it("counts words ignoring extra whitespace", () => {
    expect(wordCount("  hello   world  ")).toBe(2);
  });
  it("returns 0 on empty", () => {
    expect(wordCount("   ")).toBe(0);
  });
});

describe("hasContactBlock", () => {
  it("detects an email", () => {
    expect(hasContactBlock("contact: ada@example.com")).toBe(true);
  });
  it("detects the word phone case-insensitively", () => {
    expect(hasContactBlock("Phone: 555")).toBe(true);
  });
  it("returns false for plain prose", () => {
    expect(hasContactBlock("just a story")).toBe(false);
  });
});
