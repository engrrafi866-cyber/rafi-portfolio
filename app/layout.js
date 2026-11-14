import "./globals.css";
import "./header-weather.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import { Analytics } from "@vercel/analytics/next";

const siteUrl = "https://rafi-portfolio-rafi-ahammed-ullas.vercel.app";
const profileImage = "/cv-profile-photo.jpg";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rafi Ahammed Ullas | Portfolio",
    template: "%s | Rafi Ahammed Ullas"
  },
  description:
    "Rafi Ahammed Ullas is a Computer Science and Engineering student with a Computer Technology diploma background and skills in graphic design, Microsoft Office, office management, and computer operation.",
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true
    }
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "Rafi Ahammed Ullas | Portfolio",
    title: "Rafi Ahammed Ullas | Portfolio",
    description:
      "Academic background, creative skills, and professional profile of Rafi Ahammed Ullas.",
    images: [
      {
        url: profileImage,
        width: 240,
        height: 320,
        alt: "Portrait of Rafi Ahammed Ullas"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafi Ahammed Ullas | Portfolio",
    description:
      "Academic background, creative skills, and professional profile of Rafi Ahammed Ullas.",
    images: [profileImage]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="site-main">{children}</main>
        <SiteFooter />
        <Analytics />
        <script src="/site-features.js" defer></script>
        <script src="/weather.js" defer></script>
      </body>
    </html>
  );
}
