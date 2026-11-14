import chromium from "@sparticuz/chromium";
import puppeteer from "puppeteer-core";
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";

const outputDirectory = path.resolve(process.cwd(), "out");
const pdfPath = path.join(outputDirectory, "cv-2k26.pdf");

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".otf": "font/otf"
};

function resolveStaticFile(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0]);
  const relativePath = decoded.replace(/^\/+/, "");
  let target = path.resolve(outputDirectory, relativePath || "index.html");

  if (!target.startsWith(outputDirectory + path.sep) && target !== outputDirectory) {
    return null;
  }

  if (decoded.endsWith("/")) target = path.join(target, "index.html");
  return target;
}

const server = createServer(async (request, response) => {
  try {
    const target = resolveStaticFile(request.url || "/");
    if (!target) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    let filePath = target;
    try {
      const info = await stat(filePath);
      if (info.isDirectory()) filePath = path.join(filePath, "index.html");
    } catch {
      if (!path.extname(filePath)) {
        const htmlCandidate = filePath + ".html";
        try {
          await stat(htmlCandidate);
          filePath = htmlCandidate;
        } catch {
          response.writeHead(404).end("Not found");
          return;
        }
      } else {
        response.writeHead(404).end("Not found");
        return;
      }
    }

    const data = await readFile(filePath);
    response.writeHead(200, {
      "Content-Type": mimeTypes[path.extname(filePath).toLowerCase()] || "application/octet-stream",
      "Content-Length": data.length,
      "Cache-Control": "no-store"
    });
    response.end(data);
  } catch {
    response.writeHead(500).end("Internal server error");
  }
});

let browser;
try {
  await new Promise((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", resolve);
  });

  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;

  console.log("Starting headless Chromium for CV PDF generation...");
  browser = await puppeteer.launch({
    args: chromium.args,
    executablePath: await chromium.executablePath(),
    headless: true,
    defaultViewport: {
      width: 1280,
      height: 1000,
      deviceScaleFactor: 1
    }
  });

  const page = await browser.newPage();
  page.setDefaultNavigationTimeout(60000);
  page.setDefaultTimeout(30000);

  console.log("Loading the exported CV page...");
  const response = await page.goto(`${baseUrl}/cv-resume/`, {
    waitUntil: "domcontentloaded",
    timeout: 60000
  });

  if (!response || !response.ok()) {
    throw new Error(`CV page failed to load: ${response?.status() ?? "no response"}`);
  }

  await page.evaluate(async () => {
    if (document.fonts?.ready) await document.fonts.ready;
    await Promise.all(
      Array.from(document.images).map((image) => {
        if (image.complete) return Promise.resolve();
        return new Promise((resolve) => {
          image.addEventListener("load", resolve, { once: true });
          image.addEventListener("error", resolve, { once: true });
        });
      })
    );
  });

  await page.waitForSelector(".cv-resume-document", { visible: true });
  console.log("CV page loaded; rendering the PDF...");

  // Use the CV page's own print stylesheet and disable reveal effects for a complete export.
  await page.emulateMediaType("print");
  await page.emulateMediaFeatures([
    { name: "prefers-reduced-motion", value: "reduce" }
  ]);

  await page.pdf({
    path: pdfPath,
    format: "A4",
    printBackground: true,
    preferCSSPageSize: true,
    displayHeaderFooter: false
  });

  const pdf = await readFile(pdfPath);
  if (pdf.subarray(0, 5).toString() !== "%PDF-" || pdf.length < 10000) {
    throw new Error("Generated CV PDF failed validation.");
  }

  console.log(`Generated matching CV PDF: ${pdfPath} (${pdf.length} bytes)`);
} finally {
  if (browser) await browser.close();
  await new Promise((resolve) => server.close(resolve));
}
