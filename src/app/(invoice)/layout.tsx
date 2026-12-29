import type { Metadata } from "next";
import "@/styles/invoice.css";

export const metadata: Metadata = { title: "Proforma Invoice" };

export default function InvoiceLayout({ children }: { children: React.ReactNode }) {
  return (
    <html>
      <body>{children}</body>
    </html>
  );
}
