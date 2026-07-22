import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";

export const metadata: Metadata = {
  title: "How to Minify JSON (and Why It Matters for API Performance)",
  description: "What JSON minification actually does, how much it saves in practice, and when to skip it.",
};

export default function Article() {
  return (
    <ArticleShell slug="how-to-minify-json">
      <h1>How to Minify JSON (and Why It Matters for API Performance)</h1>

      <p>
        Minifying JSON means stripping every character that exists purely for human readability &mdash; indentation,
        line breaks, and spaces around punctuation &mdash; while leaving the data itself untouched. The result parses
        identically but transmits and stores as fewer bytes. It sounds like a minor optimization, but at API scale it
        adds up.
      </p>

      <h2>What minification actually removes</h2>
      <pre><code>{`// Pretty-printed (139 bytes)
{
  "id": 42,
  "name": "Widget",
  "price": 19.99,
  "inStock": true,
  "tags": ["new", "sale"]
}

// Minified (79 bytes)
{"id":42,"name":"Widget","price":19.99,"inStock":true,"tags":["new","sale"]}`}</code></pre>
      <p>
        That's roughly a 43% reduction for a small object &mdash; and the savings scale with nesting depth and
        indentation width, so deeply nested pretty-printed JSON often shrinks by 50% or more when minified.
      </p>

      <h2>How to minify JSON</h2>
      <p>In JavaScript, minifying is a one-liner using the built-in JSON object:</p>
      <pre><code>{`const minified = JSON.stringify(JSON.parse(prettyJson));
// or, if you already have a JS value:
const minified = JSON.stringify(value); // no indent argument = compact output`}</code></pre>
      <p>
        The key detail: <code>JSON.stringify(value)</code> without a third argument already produces compact,
        minified output. It&apos;s only when you pass an indent value (<code>JSON.stringify(value, null, 2)</code>)
        that you get pretty-printed output. If your API is accidentally shipping indented JSON in production
        responses, the fix is usually just removing that third argument.
      </p>
      <p>
        If you don&apos;t want to write code for a one-off file, paste it into our{" "}
        <Link href="/">JSON Formatter</Link> and use the Minify button &mdash; it validates the JSON and compacts it
        in the same step.
      </p>

      <h2>Why it matters for API performance</h2>
      <ul>
        <li>
          <strong>Smaller response bodies.</strong> Less data to transmit means faster responses, especially on
          mobile networks or for clients far from your servers.
        </li>
        <li>
          <strong>Lower bandwidth costs.</strong> At high request volumes, shaving even 20&ndash;40% off every
          response body adds up to real infrastructure savings.
        </li>
        <li>
          <strong>Marginally faster parsing.</strong> Fewer bytes to scan means a very small parse-time improvement
          &mdash; usually negligible compared to the transfer savings, but non-zero for very large payloads.
        </li>
      </ul>

      <h2>Minification vs. gzip/brotli compression</h2>
      <p>
        A common question: if HTTP compression (gzip or brotli) is already enabled, does minification still matter?
        Mostly, no &mdash; whitespace compresses extremely well, so a gzipped pretty-printed JSON response and a
        gzipped minified one end up close in size. The bigger win from minification shows up when compression{" "}
        <em>isn&apos;t</em> in play: local file storage, database columns storing JSON blobs, WebSocket messages that
        skip HTTP compression, or clients that don&apos;t negotiate gzip. As a rule of thumb: if your response
        already goes through gzip/brotli, minification is a nice-to-have; if it doesn&apos;t, it&apos;s a meaningful
        win.
      </p>

      <h2>When to skip minification</h2>
      <ul>
        <li>
          <strong>Config files and fixtures that humans read and edit.</strong> The bytes saved are not worth the
          readability lost.
        </li>
        <li>
          <strong>Debug/logging output.</strong> You want to be able to read it, not save a few bytes on a log line
          nobody is billed for by size.
        </li>
        <li>
          <strong>Documentation examples.</strong> Pretty-printed JSON is dramatically easier to follow in docs and
          tutorials.
        </li>
      </ul>
      <p>
        The general pattern: minify JSON that machines consume at volume (API responses, stored blobs); keep JSON
        that humans read and maintain pretty-printed.
      </p>

      <h2>A note on key names</h2>
      <p>
        Minification only removes whitespace &mdash; it does not shorten key names. Some very size-sensitive systems
        go a step further and use short key names (<code>n</code> instead of <code>name</code>) to shave additional
        bytes. This is a much more aggressive tradeoff that hurts readability and API ergonomics significantly more
        than whitespace removal does, and is rarely worth it outside of extremely high-volume, bandwidth-constrained
        systems (embedded devices, very high-frequency WebSocket streams).
      </p>
    </ArticleShell>
  );
}
