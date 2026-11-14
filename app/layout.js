import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

const siteUrl = "https://rafi-portfolio-blush.vercel.app";
const profileImage =
  "https://rafi984.wordpress.com/wp-content/uploads/2026/11/rafi-profile-photo.jpg?w=1024";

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
    index: false,
    follow: false,
    googleBot: {
      index: false,
      follow: false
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
        width: 1024,
        height: 1024,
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
        <script src="/site-features.js" defer></script>
      </body>
    </html>
  );
}
