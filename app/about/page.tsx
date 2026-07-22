import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About",
  description: "About JSON Formatter — a free, privacy-first, client-side JSON formatting and validation tool.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 prose prose-zinc dark:prose-invert">
      <h1>About JSON Formatter</h1>
      <p>
        JSON Formatter is a free online tool built for developers who need to quickly format, validate, and explore
        JSON data without installing anything or signing up for an account.
      </p>
      <h2>Why we built it</h2>
      <p>
        Working with unformatted or minified JSON &mdash; from API responses, config files, or logs &mdash; is
        painful without proper indentation. We wanted a fast, no-friction tool that works entirely in the browser, so
        your data stays private and the tool stays instant.
      </p>
      <h2>Our principles</h2>
      <ul>
        <li><strong>Privacy-first:</strong> your JSON is never uploaded to a server; all parsing happens locally in your browser.</li>
        <li><strong>Free, no signup:</strong> the core tool will always be free to use.</li>
        <li><strong>Fast and simple:</strong> minimal, focused UI with no unnecessary clutter.</li>
      </ul>
      <p>
        Have feedback or a feature request? We&apos;d love to hear from you on the <a href="/contact">Contact page</a>.
      </p>
    </div>
  );
}
