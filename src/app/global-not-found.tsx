import type { Metadata } from "next";

export const metadata: Metadata = { title: "Page Not Found | Promopact Marketing" };

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", textAlign: "center", padding: "20vh 20px" }}>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist.</p>
        {/* A full page load, because this page has its own <html>. */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <a href="/" style={{ color: "#E91E63" }}>
          Back to home
        </a>
      </body>
    </html>
  );
}
