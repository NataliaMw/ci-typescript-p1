import puppeteer, { type Browser } from "puppeteer";

let cached: Browser | null = null;

async function getBrowser(): Promise<Browser> {
  if (cached && cached.connected) return cached;
  cached = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox", "--disable-setuid-sandbox"]
  });
  return cached;
}

export async function htmlToPdf(html: string): Promise<Buffer> {
  const browser = await getBrowser();
  const page = await browser.newPage();
  try {
    await page.setContent(html, { waitUntil: "networkidle0" });
    const pdf = await page.pdf({
      format: "Letter",
      printBackground: true,
      margin: { top: "16mm", right: "14mm", bottom: "16mm", left: "14mm" }
    });
    return Buffer.from(pdf);
  } finally {
    await page.close();
  }
}

export async function shutdown(): Promise<void> {
  if (cached) {
    await cached.close();
    cached = null;
  }
}
