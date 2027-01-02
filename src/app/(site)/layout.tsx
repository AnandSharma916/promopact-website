import type { Metadata } from "next";
import Script from "next/script";
import { preconnect } from "react-dom";
import { ChatWidget } from "@/components/ChatWidget";
import { Footer } from "@/components/Footer";
import { OrganizationSchema } from "@/components/JsonLd";
import { Header } from "@/components/Header";
import { PageStyle } from "@/components/PageStyle";
import { SocialSidebar } from "@/components/SocialSidebar";
import { SITE_URL } from "@/lib/pages";
import "@/styles/site.css";
import "@/styles/social-sidebar.css";
import "@/styles/motion.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const GA_ID = "G-LNN93P731V";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Promopact Marketing",
  verification: { google: "jLPbY_wf_Lrg_2tU4hxEDvvilKHjJbdSXo4xn4G5EwE" },
};

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  // The font files come from this second address, so the connection is opened early.
  preconnect("https://fonts.gstatic.com", { crossOrigin: "anonymous" });

  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Oswald:wght@700&family=Outfit:wght@600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Poppins:wght@300;400;500;600;700&display=swap"
          precedence="default"
        />
        {/* For the enquiry popup (StartProject), which any page can open. */}
        <PageStyle name="contact-form" />
        <OrganizationSchema />
        <div className="page-progress" aria-hidden="true"></div>
        <Header />
        <div className="page-content">{children}</div>
        <Footer />
        <SocialSidebar />
        {/* Without a key, the site shows only the Tawk.to live chat below. */}
        {process.env.ANTHROPIC_API_KEY && <ChatWidget />}

        <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <Script id="google-analytics">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`}
        </Script>
        {/* No crossOrigin: Tawk.to sometimes omits the CORS header, which would block the chat. */}
        <Script
          src="https://embed.tawk.to/69ba3cd0f1726d1c37ece968/1jjvnr4lq"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
