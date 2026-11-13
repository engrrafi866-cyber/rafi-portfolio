import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: {
    default: "Rafi Ahammed Ullas | Portfolio",
    template: "%s | Rafi Ahammed Ullas"
  },
  description:
    "Personal portfolio of Rafi Ahammed Ullas — Computer Science and Engineering, creative skills, digital work, and journeys."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main className="site-main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
