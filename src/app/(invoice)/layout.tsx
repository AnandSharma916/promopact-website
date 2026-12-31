import type { Metadata } from "next";
import "@/styles/invoice.css";

export const metadata: Metadata = {
  title: "Proforma Invoice",
  robots: { index: false, follow: false },
};

export default function InvoiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
