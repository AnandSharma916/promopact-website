import { InvoiceForm } from "@/components/InvoiceForm";
import { InvoiceTerms } from "@/components/InvoiceTerms";
import { PrintButton } from "@/components/PrintButton";

export default function InvoicePage() {
  return (
    <>
      <InvoiceForm />
      <InvoiceTerms />
      <PrintButton />
    </>
  );
}
