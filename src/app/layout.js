import { Inter, Montserrat, Raleway } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { LOGO_URL, SITE_NAME, TAGLINE } from "@/lib/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat" });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });

export const metadata = {
  title: {
    default: `${SITE_NAME} | ${TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Northern Youth Initiative (NYI) is a community-based organization in Moyale, Kenya, empowering youth through peacebuilding, climate action, advocacy, mental health and community health programs.",
  icons: { icon: LOGO_URL },
  creator: "Colourful Visual Communication",
  openGraph: {
    siteName: SITE_NAME,
    type: "website",
    locale: "en_KE",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${montserrat.variable} ${raleway.variable}`}
    >
      <body className="min-h-screen bg-white font-sans">
        <SiteHeader />
        <main className="pt-16">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
