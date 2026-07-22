import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";

export const metadata: Metadata = {
  title: "Working with Deeply Nested JSON: Practical Tips",
  description: "Techniques for navigating, flattening, and querying JSON that's nested many levels deep.",
};

export default function Article() {
  return (
    <ArticleShell slug="nested-json-tips">
      <h1>Working with Deeply Nested JSON: Practical Tips</h1>

      <p>
        API responses from third-party services, GraphQL results, and data exported from complex systems often
        arrive as JSON nested five, six, or more levels deep. Reading it, safely accessing values without runtime
        errors, and pulling out just the fields you need all get harder as nesting grows. Here are techniques that
        actually help.
      </p>

      <h2>Visualize before you write access code</h2>
      <p>
        Before writing a single line of code against an unfamiliar nested payload, look at its actual shape.
        Scrolling through raw minified JSON is close to useless for understanding structure &mdash; a collapsible
        tree view where you can expand only the branches you care about is dramatically faster. Paste the payload
        into our <Link href="/">JSON Formatter</Link> and use the tree view to explore it before writing any access
        code; it&apos;s much faster than guessing field paths from documentation that may be outdated.
      </p>

      <h2>Safe access with optional chaining</h2>
      <p>
        The classic failure mode with nested data is a <code>TypeError: Cannot read property 'x' of undefined</code>{" "}
        when an intermediate object is missing. Optional chaining (<code>?.</code>) handles this cleanly in modern
        JavaScript:
      </p>
      <pre><code>{`// Risky — throws if address is missing
const city = user.address.city;

// Safe — evaluates to undefined instead of throwing
const city = user?.address?.city;

// Combine with a fallback
const city = user?.address?.city ?? "Unknown";`}</code></pre>
      <p>
        This is the single highest-value technique for working with nested, partially-optional API data &mdash; use
        it by default on any path more than one level deep, since you rarely control whether an upstream API omits
        optional fields.
      </p>

      <h2>Flatten for display or export</h2>
      <p>
        When you need to show nested data in a table, spreadsheet, or CSV, flattening dot-notation paths into flat
        keys is the standard approach:
      </p>
      <pre><code>{`function flatten(obj, prefix = "") {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    const path = prefix ? \`\${prefix}.\${key}\` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(acc, flatten(value, path));
    } else {
      acc[path] = value;
    }
    return acc;
  }, {});
}

flatten({ user: { name: "Alice", address: { city: "London" } } });
// { "user.name": "Alice", "user.address.city": "London" }`}</code></pre>
      <p>
        See our <Link href="/blog/json-to-csv">guide to converting JSON to CSV</Link> for how this extends to
        exporting nested arrays as well.
      </p>

      <h2>Querying nested JSON without writing a parser</h2>
      <p>
        For anything beyond a handful of fixed paths &mdash; searching for all objects matching a condition anywhere
        in a deeply nested structure, for example &mdash; a query library beats hand-written recursive code. Two
        common options:
      </p>
      <ul>
        <li>
          <strong>Lodash&apos;s <code>get</code>/<code>set</code></strong> &mdash; <code>get(obj, "a.b[0].c")</code>{" "}
          gives you safe path access with a string path, useful when the path itself is dynamic or configurable.
        </li>
        <li>
          <strong>JMESPath or JSONPath</strong> &mdash; purpose-built query languages for JSON, similar in spirit to
          XPath for XML. Useful when you need to filter or project across arrays (&quot;every order where
          status is pending, give me just the id and total&quot;) without writing a manual loop.
        </li>
      </ul>

      <h2>Normalize deeply nested data before storing it</h2>
      <p>
        If you&apos;re persisting nested JSON &mdash; into a database, into frontend application state &mdash;
        consider normalizing it: pull nested entities out into flat lookup tables keyed by ID, and reference them
        by ID instead of embedding the full object. This is the same idea as database normalization, applied to
        JSON. It avoids duplicated, hard-to-update copies of the same nested object appearing in multiple places in
        a large payload, which is a common source of stale-data bugs in frontend state management.
      </p>

      <h2>Set a sensible nesting limit going forward</h2>
      <p>
        If you control the API or data producer, the best fix for deeply nested JSON pain is avoiding it in the
        first place. As covered in our{" "}
        <Link href="/blog/json-formatting-best-practices">JSON formatting best practices guide</Link>, keeping
        nesting to 3&ndash;4 levels and using ID references instead of deep embedding makes every downstream
        consumer&apos;s life easier &mdash; including your own, six months from now.
      </p>
    </ArticleShell>
  );
}
