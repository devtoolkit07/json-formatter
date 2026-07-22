import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";

export const metadata: Metadata = {
  title: "How to Fix Common JSON Syntax Errors",
  description: "Trailing commas, unquoted keys, single quotes, and other frequent mistakes that break JSON — and how to spot and fix them fast.",
};

export default function Article() {
  return (
    <ArticleShell slug="json-syntax-errors">
      <h1>How to Fix Common JSON Syntax Errors</h1>

      <p>
        JSON&apos;s grammar is strict &mdash; unlike JavaScript object literals, it has no tolerance for shortcuts.
        A single stray comma, an unquoted key, or a smart quote pasted from a word processor is enough to make{" "}
        <code>JSON.parse</code> throw. Below are the mistakes that trip people up most often, roughly ordered from
        most to least common, along with exactly why each one fails and how to fix it.
      </p>

      <h2>1. Trailing commas</h2>
      <p>
        JSON does not allow a comma after the last item in an object or array. This is the single most common JSON
        error, largely because trailing commas <em>are</em> allowed in modern JavaScript, Python, and several other
        languages &mdash; the habit carries over.
      </p>
      <pre><code>{`// Invalid — trailing comma after "b": 2
{
  "a": 1,
  "b": 2,
}

// Valid
{
  "a": 1,
  "b": 2
}`}</code></pre>
      <p>The same rule applies to arrays:</p>
      <pre><code>{`// Invalid
["a", "b", "c",]

// Valid
["a", "b", "c"]`}</code></pre>

      <h2>2. Unquoted or single-quoted keys</h2>
      <p>
        All object keys must be double-quoted strings &mdash; no exceptions. This is valid JavaScript but invalid
        JSON:
      </p>
      <pre><code>{`// Invalid
{ name: 'Alice' }

// Valid
{ "name": "Alice" }`}</code></pre>

      <h2>3. Using single quotes for strings</h2>
      <p>
        JSON strings must use double quotes, not single quotes. This one bites developers coming from Python, where
        single and double quotes are interchangeable.
      </p>
      <pre><code>{`// Invalid
{ "name": 'Alice' }

// Valid
{ "name": "Alice" }`}</code></pre>

      <h2>4. Comments</h2>
      <p>
        JSON has no comment syntax at all. Both <code>//</code> line comments and <code>/* */</code> block comments
        will cause a parse error, even though they are common in JavaScript and many config file formats. If you
        need comments in a hand-maintained config file, consider JSON5 or JSONC (JSON with Comments, used by VS
        Code&apos;s settings files) instead, and convert to plain JSON at build time if the consuming system requires
        strict JSON.
      </p>

      <h2>5. NaN, undefined, and Infinity</h2>
      <p>
        These are all valid JavaScript values but not valid JSON tokens. If you serialize an object containing them
        with <code>JSON.stringify</code>, JavaScript quietly converts <code>undefined</code> values (and functions)
        to <code>null</code> or drops the key entirely &mdash; but if you are hand-writing JSON, using any of these
        literally will fail. Use <code>null</code> instead, or omit the key.
      </p>

      <h2>6. Unescaped special characters in strings</h2>
      <p>
        Characters like double quotes, backslashes, and raw control characters (newlines, tabs) must be escaped
        inside strings:
      </p>
      <pre><code>{`// Invalid — unescaped quote and newline inside the string
{ "quote": "She said "hi"" }

// Valid
{ "quote": "She said \\"hi\\"" }`}</code></pre>
      <p>
        A related, sneakier version of this bug: pasting text from Word, Google Docs, or a rich-text editor often
        introduces &quot;smart quotes&quot; (&#8220; &#8221;) instead of straight ASCII quotes. Smart quotes are not
        valid JSON string delimiters, and because they visually resemble regular quotes, the error can be very hard
        to spot by eye.
      </p>

      <h2>7. Leading zeros and other invalid number formats</h2>
      <p>
        JSON numbers cannot have leading zeros (except for the number <code>0</code> itself), and they cannot start
        with a <code>+</code> sign or end with a trailing decimal point.
      </p>
      <pre><code>{`// Invalid
{ "id": 007, "price": 4., "count": +5 }

// Valid
{ "id": 7, "price": 4.0, "count": 5 }`}</code></pre>

      <h2>8. Mismatched or missing brackets</h2>
      <p>
        Easy to introduce when editing deeply nested JSON by hand: an extra closing <code>{`}`}</code> or a missing
        one at the end of a large file. These errors are the hardest to spot by eye because the surrounding JSON
        often still looks plausible &mdash; they usually only surface as an &quot;Unexpected end of JSON input&quot;
        error at the very end of parsing.
      </p>

      <h2>Fastest way to find the error</h2>
      <p>
        Reading raw JSON top to bottom to spot a single stray comma is slow and error-prone, especially in large or
        minified files. Paste your JSON into our <Link href="/">JSON Formatter</Link> instead &mdash; it reports the
        exact line and column of the first syntax error and underlines it inline, so you can jump straight to the
        problem instead of scanning the whole file by hand.
      </p>
    </ArticleShell>
  );
}
