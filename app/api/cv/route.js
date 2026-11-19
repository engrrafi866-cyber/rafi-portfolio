import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { deflateSync } from "node:zlib";
import sharp from "sharp";

function escapePdfText(value) {
  return String(value)
    .replace(/[^\x20-\x7E]/g, "-")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrap(text, limit = 88) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > limit && line) {
      lines.push(line);
      line = word;
    } else {
      line = (line + " " + word).trim();
    }
  }
  if (line) lines.push(line);
  return lines;
}

function jpegDimensions(buffer) {
  if (buffer[0] !== 0xff || buffer[1] !== 0xd8) {
    throw new Error("CV profile photo is not a JPEG image");
  }
  let offset = 2;
  while (offset + 9 < buffer.length) {
    if (buffer[offset] !== 0xff) { offset += 1; continue; }
    const marker = buffer[offset + 1];
    const length = buffer.readUInt16BE(offset + 2);
    if ([0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf].includes(marker)) {
      return {
        width: buffer.readUInt16BE(offset + 7),
        height: buffer.readUInt16BE(offset + 5)
      };
    }
    if (length < 2) break;
    offset += 2 + length;
  }
  throw new Error("Could not read CV photo dimensions");
}

async function makePdf() {
  const sections = [
    ["RAFI AHAMMED ULLAS", ["Rajshahi, Bangladesh", "Phone: +8801708341448", "Email: engrrafi866@gmail.com", "LinkedIn: linkedin.com/in/rafi-ahammed-ullas-ab794a434", "Portfolio: rafi-portfolio-blush.vercel.app"]],
    ["PROFESSIONAL SUMMARY", ["Detail-oriented Computer Operator holding a Diploma in Computer Technology and pursuing a B.Sc. in Computer Science and Engineering (CSE). Skilled in bilingual typing (30 WPM in English and Bangla), MS Office, Adobe Photoshop, Illustrator, IT support, and AI-assisted workflows."]],
    ["CORE SKILLS", ["Office & Computer Operations: Computer Operation, Office Management, MS Word, MS Excel, MS PowerPoint", "Typing & Language: English Typing (30 WPM), Bangla Typing (30 WPM), Bangla & English", "Graphic Design & Technical: Adobe Photoshop, Adobe Illustrator, IT Support, C Language, AI-Assisted Web Development"]],
    ["INDUSTRIAL ATTACHMENT & TRAINING", ["2026 | 3 Months | BDSET, Hi-Tech Park, Rajshahi - AI Project (Google Colab). Worked on industry-oriented AI language workflows.", "2024 | 3 Months | RAJIT - Professional training in graphic design and print-ready document layout.", "2023 | 3 Months | ARODESK, Hi-Tech Park, Rajshahi - Industrial attachment in graphic design and visual production."]],
    ["PROJECTS", ["AI Language in Colab: Built and tested an AI language project in Google Colab to process and evaluate language-based workflows.", "Personal Portfolio Website: Developed and deployed a responsive personal website showcasing skills, academic background, and projects."]],
    ["EDUCATION", ["B.Sc. in Computer Science and Engineering (CSE) | 2024-Present | Batch: 28th | North Bengal International University, Rajshahi.", "Four-Year Diploma in Engineering - Computer Technology | 2023 | Session: 2018-19 | CGPA: 3.32 / 4.00 | Rajshahi Polytechnic Institute, Rajshahi.", "Secondary School Certificate (S.S.C. Vocational) - Computer & Information Technology | 2018 | Session: 2016 | GPA: 4.93 / 5.00 | Jotraghab Bilateral High School, Rajshahi."]],
    ["REFERENCES", ["Abdur Rashid | Chief Instructor, Rajshahi Mohila Polytechnic Institute | Phone: +8801552498515", "Fazlul Huq | Instructor, Rajshahi Polytechnic Institute | Phone: +8801913540578"]]
  ];

  const photo = await readFile(join(process.cwd(), "public", "cv-profile-photo.jpg"));
  const { data: photoPixels, info: photoInfo } = await sharp(photo).rotate().removeAlpha().toColourspace("srgb").raw().toBuffer({ resolveWithObject: true });
  const compressedPhoto = deflateSync(photoPixels);

  const lines = [];
  for (let sectionIndex = 0; sectionIndex < sections.length; sectionIndex++) {
    const [heading, paragraphs] = sections[sectionIndex];
    lines.push({ text: heading, heading: true });
    for (const paragraph of paragraphs) {
      const limit = sectionIndex === 0 ? 56 : 88;
      for (const line of wrap(paragraph, limit)) lines.push({ text: line, heading: false });
      lines.push({ text: "", heading: false });
    }
  }

  const pages = [[]];
  let y = 790;
  for (const line of lines) {
    const step = line.heading ? 22 : 15;
    if (y < 55) {
      pages.push([]);
      y = 790;
    }
    pages[pages.length - 1].push({ ...line, y });
    y -= step;
  }

  const objects = [];
  const add = (value) => { objects.push(value); return objects.length; };
  const catalogId = add(Buffer.from("<< /Type /Catalog /Pages 2 0 R >>", "ascii"));
  const pagesId = add(Buffer.alloc(0));
  const fontId = add(Buffer.from("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>", "ascii"));
  const imagePrefix = Buffer.from(
    `<< /Type /XObject /Subtype /Image /Width ${photoInfo.width} /Height ${photoInfo.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /FlateDecode /Length ${compressedPhoto.length} >>\\nstream\\n`,
    "ascii"
  );
  const imageId = add(Buffer.concat([imagePrefix, compressedPhoto, Buffer.from("\\nendstream", "ascii")]));
  const pageIds = [];

  for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
    const pageLines = pages[pageIndex];
    let stream = pageIndex === 0
      ? "q\n76 0 0 96 470 718 cm\n/Im1 Do\nQ\n"
      : "";
    stream += "BT\n";
    for (const line of pageLines) {
      const size = line.heading ? 12 : 9;
      const color = line.heading ? "0.05 0.38 0.25" : "0.12 0.14 0.13";
      stream += `/F1 ${size} Tf ${color} rg 1 0 0 1 48 ${line.y} Tm (${escapePdfText(line.text)}) Tj\n`;
    }
    stream += "ET";
    const streamBytes = Buffer.from(stream, "ascii");
    const streamId = add(Buffer.concat([
      Buffer.from(`<< /Length ${streamBytes.length} >>\nstream\n`, "ascii"),
      streamBytes,
      Buffer.from("\nendstream", "ascii")
    ]));
    const xObjects = pageIndex === 0 ? ` /XObject << /Im1 ${imageId} 0 R >>` : "";
    const pageId = add(Buffer.from(
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontId} 0 R >>${xObjects} >> /Contents ${streamId} 0 R >>`,
      "ascii"
    ));
    pageIds.push(pageId);
  }

  objects[pagesId - 1] = Buffer.from(
    `<< /Type /Pages /Kids [${pageIds.map(id => id + " 0 R").join(" ")}] /Count ${pageIds.length} >>`,
    "ascii"
  );

  const chunks = [Buffer.from("%PDF-1.4\n", "ascii")];
  const offsets = [0];
  let byteOffset = chunks[0].length;
  for (let index = 0; index < objects.length; index++) {
    const head = Buffer.from(`${index + 1} 0 obj\n`, "ascii");
    const tail = Buffer.from("\nendobj\n", "ascii");
    offsets.push(byteOffset);
    chunks.push(head, objects[index], tail);
    byteOffset += head.length + objects[index].length + tail.length;
  }

  const xrefOffset = byteOffset;
  let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) {
    xref += `${String(offset).padStart(10, "0")} 00000 n \n`;
  }
  xref += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  chunks.push(Buffer.from(xref, "ascii"));
  return Buffer.concat(chunks);
}

export async function GET(request) {
  const pdf = await makePdf();
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${request.nextUrl.searchParams.get("view") === "1" ? "inline" : "attachment"}; filename="Rafi-Ahammed-Ullas-CV.pdf"`,
      "Content-Length": String(pdf.length),
      "Cache-Control": "no-store"
    }
  });
}
