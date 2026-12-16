import Image from "next/image";
import { loadLegalDocument } from "../lib/markdown";

export default function LegalPage({ name }: { name: "privacy" | "terms" }) {
  const { html } = loadLegalDocument(name);

  return (
    <>
      <header className="site-header">
        <div className="wrap header-row">
          <a className="brand" href="/" aria-label="Olutech DigitalHub home">
            <Image src="/olutech-wordmark.webp" alt="" width={360} height={210} priority />
            <span className="brand-label">DigitalHub</span>
          </a>
          <a className="text-link" href="/">Back to home</a>
        </div>
      </header>
      <main className="legal-main">
        <article className="legal-wrap" dangerouslySetInnerHTML={{ __html: html }} />
      </main>
    </>
  );
}
