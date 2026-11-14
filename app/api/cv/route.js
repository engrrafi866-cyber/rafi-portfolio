const CV_SOURCE_URL = "https://rafi984.wordpress.com/wp-content/uploads/2026/11/cv-2k26.pdf";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    const upstream = await fetch(CV_SOURCE_URL, {
      headers: { "User-Agent": "Mozilla/5.0 RafiPortfolioCVPreview/1.0" },
      cache: "no-store"
    });

    if (!upstream.ok) {
      return new Response("CV PDF is temporarily unavailable.", {
        status: 502,
        headers: { "Cache-Control": "no-store" }
      });
    }

    const pdf = await upstream.arrayBuffer();
    const signature = new TextDecoder().decode(pdf.slice(0, 5));

    if (signature !== "%PDF-") {
      return new Response("The CV source did not return a valid PDF.", {
        status: 502,
        headers: { "Cache-Control": "no-store" }
      });
    }

    const download = new URL(request.url).searchParams.get("download") === "1";

    return new Response(pdf, {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${download ? "attachment" : "inline"}; filename="CV-2K26.pdf"`,
        "Content-Length": String(pdf.byteLength),
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
        "X-Content-Type-Options": "nosniff"
      }
    });
  } catch {
    return new Response("Unable to load the CV PDF right now.", {
      status: 502,
      headers: { "Cache-Control": "no-store" }
    });
  }
}
