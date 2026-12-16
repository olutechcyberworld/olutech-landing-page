import type { Metadata } from "next";
import LegalPage from "../legal-page";

export const metadata: Metadata = {
  title: "Privacy Notice",
  description: "How Olutech DigitalHub collects, uses, stores and protects your personal data.",
  alternates: { canonical: "/privacy" }
};

export default function PrivacyPage() {
  return <LegalPage name="privacy" />;
}
