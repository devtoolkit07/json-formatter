import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";

export const metadata: Metadata = {
  title: "JSON vs YAML: Choosing the Right Format",
  description: "Why YAML took over config files while JSON stayed king of APIs — and where the lines blur.",
};

export default function Article() {
  return (
    <ArticleShell slug="json-vs-yaml">
      <h1>JSON vs YAML: Choosing the Right Format</h1>

      <p>
        YAML is actually a strict superset of JSON &mdash; any valid JSON document is also valid YAML. Despite that
        relationship, the two formats get used for very different things in practice: JSON dominates API payloads
        and data interchange, while YAML dominates configuration files (Docker Compose, Kubernetes manifests, GitHub
        Actions workflows, CI configs). Here&apos;s why, and when each one is the right choice.
      </p>

      <h2>The same data in both formats</h2>
      <pre><code>{`# YAML
name: web-server
port: 8080
environment: production
features:
  - auth
  - logging
database:
  host: localhost
  port: 5432`}</code></pre>
      <pre><code>{`// JSON
{
  "name": "web-server",
  "port": 8080,
  "environment": "production",
  "features": ["auth", "logging"],
  "database": { "host": "localhost", "port": 5432 }
}`}</code></pre>
      <p>
        YAML uses indentation to express structure instead of braces and brackets, and drops most of the punctuation
        &mdash; no quotes required around simple strings, no commas between items, no trailing colons on their own
        line.
      </p>

      <h2>Why YAML won for config files</h2>
      <ul>
        <li>
          <strong>Comments.</strong> This is the single biggest reason. Config files need to explain non-obvious
          settings, flag temporary workarounds, or leave notes for the next engineer. JSON has no comment syntax at
          all; YAML supports <code>#</code> comments natively.
        </li>
        <li>
          <strong>Less visual noise.</strong> No quotes around every key, no trailing commas to get wrong, no
          closing braces to count. For files humans hand-edit frequently, that reduction in punctuation is a real
          usability win.
        </li>
        <li>
          <strong>Multi-line strings.</strong> YAML has built-in syntax for multi-line string blocks (<code>|</code>{" "}
          and <code>&gt;</code>), which is common in CI configs embedding shell scripts. JSON requires escaping every
          newline as <code>\\n</code> inside a single-line string, which is painful to read and edit.
        </li>
        <li>
          <strong>Anchors and references.</strong> YAML supports <code>&amp;anchor</code> / <code>*alias</code>{" "}
          syntax to reuse a block of configuration in multiple places without duplicating it &mdash; genuinely useful
          in large CI/CD configs. JSON has no equivalent.
        </li>
      </ul>

      <h2>Why JSON stayed king of APIs and data interchange</h2>
      <ul>
        <li>
          <strong>Unambiguous parsing.</strong> YAML&apos;s flexible syntax comes at a cost: it has famous parsing
          ambiguities. The country code string <code>NO</code> can be silently parsed as the boolean{" "}
          <code>false</code> in some YAML parsers (a real, widely-cited gotcha in older YAML 1.1 implementations).
          JSON&apos;s strict, minimal grammar has no equivalent surprises.
        </li>
        <li>
          <strong>Indentation-sensitivity is a liability at scale.</strong> A single misplaced space in deeply nested
          YAML silently changes the structure rather than throwing a clear syntax error. That&apos;s tolerable for a
          config file a human wrote once; it&apos;s a real risk for machine-generated, high-volume API payloads.
        </li>
        <li>
          <strong>Native browser and language support.</strong> Every language has a fast, built-in JSON parser.
          YAML always requires a third-party library, and parsing is noticeably slower than JSON&apos;s optimized
          native parsers.
        </li>
        <li>
          <strong>Smaller payloads matter more for APIs than for config.</strong> A config file is read rarely; an
          API response might be parsed millions of times a day. JSON&apos;s simpler, faster-to-parse grammar suits
          that access pattern better.
        </li>
      </ul>

      <h2>Converting between them</h2>
      <p>
        Because YAML is a superset of JSON, converting JSON &rarr; YAML is always safe and lossless. Converting YAML
        &rarr; JSON is usually fine too, as long as the YAML doesn&apos;t use features JSON has no equivalent for
        &mdash; anchors/aliases (which get expanded/duplicated on conversion, which is fine) or comments (which are
        simply dropped, since JSON can&apos;t represent them).
      </p>

      <h2>Practical recommendation</h2>
      <p>
        Use YAML for configuration that humans write, read, and edit by hand &mdash; CI pipelines, infrastructure
        manifests, application config. Use JSON for anything machine-generated, transmitted over a network, or
        parsed at high frequency &mdash; API requests and responses, stored data, logs. If you find yourself writing
        a JSON config file and wishing you could add a comment explaining a setting, that&apos;s usually a sign the
        file would be better as YAML.
      </p>

      <p>
        Got JSON that started life as a converted YAML file? Paste it into our <Link href="/">JSON Formatter</Link>{" "}
        to validate it and check the structure came through correctly.
      </p>
    </ArticleShell>
  );
}
