import "./globals.css";
import "./header-weather.css";
import SiteHeader from "../components/SiteHeader";
import SiteDirectoryMenu from "../components/SiteDirectoryMenu";
import NoticeBar from "../components/NoticeBar";
import SiteFooter from "../components/SiteFooter";
import { Analytics } from "@vercel/analytics/next";

const siteUrl = "https://rafi-portfolio-blush.vercel.app";
const profileImage = "/cv-profile-photo.jpg";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rafi Ahammed Ullas",
  url: siteUrl,
  image: new URL(profileImage, siteUrl).toString(),
  description:
    "Rafi Ahammed Ullas is a Computer Science and Engineering student with a Computer Technology diploma background and interests in graphic design, Microsoft Office, office management, and computer operation.",
  jobTitle: "Computer Science and Engineering Student",
  knowsAbout: [
    "Computer Science and Engineering",
    "Computer Technology",
    "Graphic Design",
    "Microsoft Office",
    "Office Management",
    "Computer Operation"
  ],
  mainEntityOfPage: siteUrl
};

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Rafi Ahammed Ullas | Official Portfolio",
    template: "%s | Rafi Ahammed Ullas"
  },
  description:
    "Official portfolio of Rafi Ahammed Ullas. Explore his biography, education, Computer Science and Engineering studies, computer technology background, graphic design skills, projects, CV, and contact information.",
  applicationName: "Rafi Ahammed Ullas Portfolio",
  authors: [{ name: "Rafi Ahammed Ullas", url: siteUrl }],
  creator: "Rafi Ahammed Ullas",
  publisher: "Rafi Ahammed Ullas",
  keywords: [
    "Rafi Ahammed Ullas",
    "Rafi Ahammed Ullas portfolio",
    "Rafi Ullas",
    "Rafi Ahammed",
    "Computer Science and Engineering student",
    "Computer Technology",
    "Graphic Design",
    "Microsoft Office",
    "Office Management",
    "Computer Operation",
    "Bangladesh"
  ],
  category: "Personal Portfolio",
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
    shortcut: "/favicon.svg"
  },
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  openGraph: {
    type: "profile",
    locale: "en_BD",
    url: "/",
    siteName: "Rafi Ahammed Ullas | Official Portfolio",
    title: "Rafi Ahammed Ullas | Official Portfolio",
    description:
      "Visit the official portfolio of Rafi Ahammed Ullas to explore his education, skills, projects, CV, and contact information.",
    images: [
      {
        url: profileImage,
        width: 240,
        height: 320,
        alt: "Rafi Ahammed Ullas"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafi Ahammed Ullas | Official Portfolio",
    description:
      "Explore the official portfolio, education, skills, projects, and CV of Rafi Ahammed Ullas.",
    images: [profileImage]
  }
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <SiteDirectoryMenu />
        <NoticeBar />
        <main id="main-content" className="site-main">{children}</main>
        <SiteFooter />
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <script src="/site-features.js" defer></script>
        <script src="/weather.js" defer></script>
      </body>
    </html>
  );
}
