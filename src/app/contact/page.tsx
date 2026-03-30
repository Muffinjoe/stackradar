import ContactForm from "@/components/ui/ContactForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with the StackRadar team.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-gray-100">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-6">Contact Us</h1>
          <p className="text-xl text-gray-600 leading-relaxed">
            Have a question, suggestion, or partnership inquiry? We&apos;d love
            to hear from you.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <ContactForm />
        </div>
      </section>

      <section className="border-t border-gray-100 py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 prose-article">
          <h2>Prefer email?</h2>
          <p>
            You can also reach us directly at{" "}
            <a href="mailto:hello@stackradar.co">hello@stackradar.co</a>. We
            typically respond within one to two business days.
          </p>
        </div>
      </section>
    </>
  );
}
