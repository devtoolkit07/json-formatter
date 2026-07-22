import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about JSON Formatter — feedback, bug reports, and feature requests welcome.",
};

const CONTACT_EMAIL = "hello@example.com"; // TODO: replace with your real support address

export default function ContactPage() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 prose prose-zinc dark:prose-invert">
      <h1>Contact</h1>
      <p>
        Found a bug, have a feature request, or a general question about JSON Formatter? Email us at{" "}
        <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> and we&apos;ll get back to you.
      </p>
      <p>For advertising or partnership inquiries, please use the same address with the subject line &quot;Advertising&quot;.</p>
    </div>
  );
}
