import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";

export const metadata: Metadata = {
  title: "How to Parse JSON in JavaScript: A Complete Guide",
  description: "JSON.parse, JSON.stringify, reviver/replacer functions, error handling, and common pitfalls.",
};

export default function Article() {
  return (
    <ArticleShell slug="parse-json-javascript">
      <h1>How to Parse JSON in JavaScript: A Complete Guide</h1>

      <p>
        JavaScript has built-in, native support for JSON via two global functions: <code>JSON.parse</code> and{" "}
        <code>JSON.stringify</code>. They cover the vast majority of use cases, but there are a handful of edge
        cases &mdash; error handling, custom transformations, and type limitations &mdash; worth understanding well.
      </p>

      <h2>The basics</h2>
      <pre><code>{`// String → JavaScript value
const data = JSON.parse('{"name":"Alice","age":29}');
// { name: 'Alice', age: 29 }

// JavaScript value → String
const text = JSON.stringify({ name: "Alice", age: 29 });
// '{"name":"Alice","age":29}'`}</code></pre>

      <h2>Pretty-printing with JSON.stringify</h2>
      <p>
        <code>JSON.stringify</code> takes two optional arguments beyond the value: a replacer and a space/indent
        value.
      </p>
      <pre><code>{`JSON.stringify(value, null, 2);
// Indents with 2 spaces per level

JSON.stringify(value, null, "\\t");
// Indents with a tab character`}</code></pre>

      <h2>Always handle parse errors</h2>
      <p>
        <code>JSON.parse</code> throws a <code>SyntaxError</code> on invalid input &mdash; it does not return{" "}
        <code>null</code> or <code>undefined</code>. Any code parsing external data (API responses, user input,
        files) needs a try/catch, or a single malformed response will crash unhandled:
      </p>
      <pre><code>{`function safeParse(text) {
  try {
    return { success: true, value: JSON.parse(text) };
  } catch (err) {
    return { success: false, error: err.message };
  }
}`}</code></pre>
      <p>
        This is exactly the pattern our <Link href="/">JSON Formatter</Link> uses internally to report line and
        column numbers for syntax errors instead of just showing a raw error message.
      </p>

      <h2>The reviver function: transforming values during parse</h2>
      <p>
        The second argument to <code>JSON.parse</code> is a reviver function, called for every key/value pair
        bottom-up during parsing. It&apos;s the standard way to revive types JSON has no native representation for
        &mdash; most commonly, dates:
      </p>
      <pre><code>{`const iso8601 = /^\\d{4}-\\d{2}-\\d{2}T\\d{2}:\\d{2}:\\d{2}(\\.\\d+)?Z$/;

const data = JSON.parse(text, (key, value) => {
  if (typeof value === "string" && iso8601.test(value)) {
    return new Date(value);
  }
  return value;
});`}</code></pre>
      <p>
        Without a reviver, a date field arrives as a plain string; your application code has to remember to convert
        it every time it&apos;s used. A reviver does the conversion once, centrally, at parse time.
      </p>

      <h2>The replacer function: controlling what gets serialized</h2>
      <p>The second argument to <code>JSON.stringify</code> can filter or transform values on the way out:</p>
      <pre><code>{`// Array form: only include these keys
JSON.stringify(user, ["name", "email"]);

// Function form: transform or omit values
JSON.stringify(user, (key, value) => {
  if (key === "password") return undefined; // omit sensitive fields
  return value;
});`}</code></pre>
      <p>
        The function form is a common way to make sure sensitive fields never accidentally get serialized into a log
        line or a client-facing response, without having to remember to strip them manually at every call site.
      </p>

      <h2>What JSON.stringify silently drops</h2>
      <p>
        <code>JSON.stringify</code> doesn&apos;t throw on unsupported values &mdash; it silently omits or converts
        them, which can be surprising:
      </p>
      <ul>
        <li><code>undefined</code>, functions, and <code>Symbol</code> values are omitted entirely if they&apos;re object properties, or converted to <code>null</code> if they&apos;re array elements.</li>
        <li><code>NaN</code> and <code>Infinity</code> are converted to <code>null</code>.</li>
        <li><code>Date</code> objects are converted using their <code>toJSON</code> method, which produces an ISO 8601 string.</li>
        <li><code>Map</code> and <code>Set</code> serialize as empty objects (<code>{`{}`}</code>) &mdash; they need manual conversion to arrays or plain objects first.</li>
      </ul>

      <h2>Circular references</h2>
      <p>
        <code>JSON.stringify</code> throws a <code>TypeError: Converting circular structure to JSON</code> if the
        object graph contains a cycle (an object that references itself, directly or indirectly). This commonly
        happens with parent/child object references (a node pointing back to its parent). The standard fix is either
        removing the back-reference before serializing, or using a library like <code>flatted</code> that can encode
        and decode circular structures.
      </p>

      <h2>Big numbers and precision loss</h2>
      <p>
        JSON numbers have no size limit in the spec, but JavaScript&apos;s <code>number</code> type is a
        double-precision float, safely exact only up to 2<sup>53</sup>. Parsing a JSON number larger than that (a
        64-bit database ID, for example) silently loses precision. If you control the source, send large IDs as
        strings instead of numbers; if you don&apos;t, consider a JSON parser that supports <code>BigInt</code> for
        the specific fields that need it.
      </p>

      <p>
        Debugging a payload that won&apos;t parse? Paste it into our <Link href="/">JSON Formatter</Link> to see the
        exact line and column of the syntax error instead of just the raw{" "}
        <code>SyntaxError</code> message.
      </p>
    </ArticleShell>
  );
}
