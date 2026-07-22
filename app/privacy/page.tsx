import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for JSON Formatter, including how cookies and analytics data are used.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto w-full max-w-3xl flex-1 px-4 py-12 sm:px-6 prose prose-zinc dark:prose-invert">
      <h1>Privacy Policy</h1>
      <p>Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>

      <h2>How this tool handles your data</h2>
      <p>
        JSON Formatter processes everything you paste or upload entirely within your own browser using client-side
        JavaScript. The JSON content you format, validate, or view is never transmitted to, or stored on, our
        servers.
      </p>

      <h2>Cookies and similar technologies</h2>
      <p>
        We may use cookies and local storage to remember your preferences (such as dark/light mode) and to understand
        aggregate site usage via Google Analytics.
      </p>

      <h2>Analytics</h2>
      <p>
        We use Google Analytics (GA4) to collect anonymized, aggregate usage statistics. This helps us understand
        which features and content are useful so we can improve the tool. You can opt out using the{" "}
        <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noreferrer">
          Google Analytics Opt-out Browser Add-on
        </a>
        .
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>This site is not directed at children under 13 and we do not knowingly collect personal information from children.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this Privacy Policy from time to time. Changes will be posted on this page.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? Reach out via the <a href="/contact">Contact page</a>.
      </p>
    </div>
  );
}
