import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for using the JSON Formatter website and tools.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 prose prose-zinc dark:prose-invert">
      <h1>Terms of Service</h1>
      <p>Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>

      <h2>Acceptance of terms</h2>
      <p>By using JSON Formatter (&quot;the Service&quot;), you agree to these Terms of Service. If you do not agree, please do not use the Service.</p>

      <h2>Description of service</h2>
      <p>
        The Service provides free, client-side tools for formatting, validating, and viewing JSON data. All
        processing occurs locally in your browser.
      </p>

      <h2>No warranty</h2>
      <p>
        The Service is provided &quot;as is&quot; without warranties of any kind, express or implied. We do not
        guarantee the Service will be error-free, uninterrupted, or fit for any particular purpose.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        We are not liable for any damages arising from your use of, or inability to use, the Service, including but
        not limited to data loss.
      </p>

      <h2>Acceptable use</h2>
      <p>
        You agree not to misuse the Service, including attempting to disrupt it, scrape it abusively, or use it for
        unlawful purposes.
      </p>

      <h2>Changes to these terms</h2>
      <p>We may revise these Terms from time to time. Continued use of the Service after changes constitutes acceptance.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Reach out via the <a href="/contact">Contact page</a>.
      </p>
    </div>
  );
}
