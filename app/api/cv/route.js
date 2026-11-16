function escapePdfText(value) {
  return String(value).replace(/[^\x20-\x7E]/g, "-").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");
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

function makePdf() {
  const sections = [
    ["RAFI AHAMMED ULLAS", ["Rajshahi, Bangladesh", "Phone: +8801708341448", "Email: engrrafi866@gmail.com", "LinkedIn: linkedin.com/in/rafi-ahammed-ullas-ab794a434", "Portfolio: rafi-portfolio-blush.vercel.app"]],
    ["PROFESSIONAL SUMMARY", ["Detail-oriented Computer Operator holding a Diploma in Computer Technology and pursuing a B.Sc. in Computer Science and Engineering (CSE). Skilled in bilingual typing (30 WPM in English and Bangla), MS Office, Adobe Photoshop, Illustrator, IT support, and AI-assisted workflows."]],
    ["CORE SKILLS", ["Office & Computer Operations: Computer Operation, Office Management, MS Word, MS Excel, MS PowerPoint", "Typing & Language: English Typing (30 WPM), Bangla Typing (30 WPM), Bangla & English", "Graphic Design & Technical: Adobe Photoshop, Adobe Illustrator, IT Support, C Language, AI-Assisted Web Development"]],
    ["INDUSTRIAL ATTACHMENT & TRAINING", ["2026 | 3 Months | BDSET, Hi-Tech Park, Rajshahi - AI Project (Google Colab). Worked on industry-oriented AI language workflows.", "2024 | 3 Months | RAJIT - Professional training in graphic design and print-ready document layout.", "2023 | 3 Months | ARODESK, Hi-Tech Park, Rajshahi - Industrial attachment in graphic design and visual production."]],
    ["PROJECTS", ["AI Language in Colab: Built and tested an AI language project in Google Colab to process and evaluate language-based workflows.", "Personal Portfolio Website: Developed and deployed a responsive personal website showcasing skills, academic background, and projects."]],
    ["EDUCATION", ["B.Sc. in Computer Science and Engineering (CSE) | 2024-Present | Batch: 28th | North Bengal International University, Rajshahi.", "Four-Year Diploma in Engineering - Computer Technology | 2023 | Session: 2018-19 | CGPA: 3.32 / 4.00 | Rajshahi Polytechnic Institute, Rajshahi.", "Secondary School Certificate (S.S.C. Vocational) - Computer & Information Technology | 2018 | Session: 2016 | GPA: 4.93 / 5.00 | Jotraghab Bilateral High School, Rajshahi."]],
    ["REFERENCES", ["Abdur Rashid | Chief Instructor, Rajshahi Mohila Polytechnic Institute | Phone: +8801552498515", "Fazlul Huq | Instructor, Rajshahi Polytechnic Institute | Phone: +8801913540578"]]
  ];
  const lines = [];
  for (const [heading, paragraphs] of sections) {
    lines.push({ text: heading, heading: true });
    for (const paragraph of paragraphs) {
      for (const line of wrap(paragraph, 88)) lines.push({ text: line, heading: false });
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
  const catalogId = add("");
  const pagesId = add("");
  const fontId = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const pageIds = [];
  for (const pageLines of pages) {
    let stream = "BT\n";
    for (const line of pageLines) {
      const size = line.heading ? 12 : 9;
      const color = line.heading ? "0.05 0.38 0.25" : "0.12 0.14 0.13";
      stream += `/F1 ${size} Tf ${color} rg 1 0 0 1 48 ${line.y} Tm (${escapePdfText(line.text)}) Tj\n`;
    }
    stream += "ET";
    const streamId = add(`<< /Length ${Buffer.byteLength(stream, "ascii")} >>\nstream\n${stream}\nendstream`);
    const pageId = add(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontId} 0 R >> >> /Contents ${streamId} 0 R >>`);
    pageIds.push(pageId);
  }
  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map(id => id + " 0 R").join(" ")}] /Count ${pageIds.length} >>`;
  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((obj, index) => {
    offsets.push(Buffer.byteLength(pdf, "ascii"));
    pdf += `${index + 1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf, "ascii");
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const offset of offsets.slice(1)) pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, "ascii");
}

export async function GET(request) {
  const pdf = makePdf();
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${request.nextUrl.searchParams.get("view") === "1" ? "inline" : "attachment"}; filename="Rafi-Ahammed-Ullas-CV.pdf"`,
      "Content-Length": String(pdf.length),
      "Cache-Control": "public, max-age=3600"
    }
  });
}
