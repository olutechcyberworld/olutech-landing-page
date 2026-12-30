import type { Metadata } from "next";
import LegalPage from "../legal-page";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use the Olutech e-Services Desk, Research Desk and Digital Lab.",
  alternates: { canonical: "/terms" }
};

export default function TermsPage() {
  return <LegalPage name="terms" />;
}
