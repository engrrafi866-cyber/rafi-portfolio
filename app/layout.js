import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import FacebookPostPopup from "../components/FacebookPostPopup";

const isGitHubPages = process.env.GITHUB_PAGES === "true";
const assetPrefix = isGitHubPages ? (process.env.PAGES_BASE_PATH || "/rafi-portfolio") : "";
const siteOrigin = isGitHubPages ? "https://engrrafi866-cyber.github.io" : "https://rafi-portfolio-blush.vercel.app";
const siteUrl = `${siteOrigin}${assetPrefix}`;
const profileImage = `${assetPrefix}/cv-profile-photo.jpg`;

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Rafi Ahammed Ullas",
  url: siteUrl,
  image: new URL(profileImage, siteUrl).toString(),
  description: "Computer Operator and Computer Science and Engineering student in Rajshahi, Bangladesh.",
  jobTitle: "Computer Operator",
  knowsAbout: [
    "Computer Operation",
    "Computer Science and Engineering",
    "Computer Technology",
    "Microsoft Office",
    "Graphic Design",
    "IT Support",
    "Python (Beginner)",
    "C Language (Beginner)",
    "Google Colab AI coding"
  ],
  sameAs: [
    "https://www.facebook.com/rafiahammed66",
    "https://www.linkedin.com/in/rafi-ahammed-ullas-ab794a434/",
    "https://www.behance.net/rafi66",
    "https://www.youtube.com/@rs-866"
  ],
  mainEntityOfPage: siteUrl
};

export const metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: "Rafi Ahammed Ullas | Portfolio",
    template: "%s | Rafi Ahammed Ullas"
  },
  description: "Portfolio of Rafi Ahammed Ullas, a Computer Operator and CSE student in Rajshahi, Bangladesh. Explore education, practical skills, projects, CV, and contact details.",
  applicationName: "Rafi Ahammed Ullas Portfolio",
  authors: [{ name: "Rafi Ahammed Ullas", url: siteUrl }],
  creator: "Rafi Ahammed Ullas",
  publisher: "Rafi Ahammed Ullas",
  keywords: [
    "Rafi Ahammed Ullas",
    "Rafi Ullas portfolio",
    "Computer Operator",
    "Computer Science and Engineering student",
    "Computer Technology",
    "Graphic Design",
    "Microsoft Office",
    "Rajshahi Bangladesh"
  ],
  category: "Personal Portfolio",
  icons: {
    icon: [{ url: profileImage, type: "image/jpeg" }],
    shortcut: profileImage,
    apple: profileImage
  },
  alternates: {
    canonical: `${assetPrefix}/`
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
    url: `${assetPrefix}/`,
    siteName: "Rafi Ahammed Ullas | Portfolio",
    title: "Rafi Ahammed Ullas | Portfolio",
    description: "Explore the education, skills, projects, CV, and professional profiles of Rafi Ahammed Ullas.",
    images: [{ url: profileImage, width: 520, height: 650, alt: "Rafi Ahammed Ullas" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Rafi Ahammed Ullas | Portfolio",
    description: "Education, skills, projects, and CV of Rafi Ahammed Ullas.",
    images: [profileImage]
  }
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1a191a",
  colorScheme: "dark"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <FacebookPostPopup />
        <main id="main-content" className="site-main">{children}</main>
        <SiteFooter />
        <script src={`${assetPrefix}/site-features.js`} defer></script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </body>
    </html>
  );
}
