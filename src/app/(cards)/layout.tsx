import "@fortawesome/fontawesome-free/css/all.min.css";
import "@/styles/card.css";

export default function CardLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&display=swap"
          precedence="default"
        />
        {children}
      </body>
    </html>
  );
}
