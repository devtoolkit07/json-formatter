import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";

export const metadata: Metadata = {
  title: "How to Convert JSON to CSV (and Back)",
  description: "The tricky parts of converting between JSON and CSV — nested data, arrays, and encoding gotchas.",
};

export default function Article() {
  return (
    <ArticleShell slug="json-to-csv">
      <h1>How to Convert JSON to CSV (and Back)</h1>

      <p>
        JSON and CSV solve different problems, which is exactly why converting between them is trickier than it
        first looks. CSV is a flat, tabular format &mdash; rows and columns, nothing else. JSON supports arbitrary
        nesting. Converting JSON to CSV means making decisions about how to flatten that structure, and those
        decisions matter for anyone who has to read the resulting spreadsheet.
      </p>

      <h2>The simple case: flat JSON</h2>
      <p>When every object in an array has the same flat shape, the conversion is straightforward:</p>
      <pre><code>{`[
  { "name": "Alice", "age": 29, "city": "London" },
  { "name": "Bob", "age": 34, "city": "Berlin" }
]`}</code></pre>
      <p>becomes:</p>
      <pre><code>{`name,age,city
Alice,29,London
Bob,34,Berlin`}</code></pre>
      <p>Each object becomes a row; each unique key across all objects becomes a column.</p>

      <h2>Where it gets complicated: nested objects</h2>
      <p>Real-world JSON is rarely flat. Consider:</p>
      <pre><code>{`[
  { "name": "Alice", "address": { "city": "London", "zip": "E1 6AN" } }
]`}</code></pre>
      <p>
        There is no single obviously-correct CSV representation. The two common approaches:
      </p>
      <ul>
        <li>
          <strong>Dot-notation flattening</strong> &mdash; turn <code>address.city</code> and <code>address.zip</code>{" "}
          into separate columns. This is the most common approach and works well for one or two levels of nesting.
        </li>
        <li>
          <strong>Stringify the nested value</strong> &mdash; store the nested object as a JSON string in a single
          cell. This preserves all the data but makes the column unreadable as a spreadsheet and requires
          re-parsing to use.
        </li>
      </ul>
      <p>Dot-notation flattening produces:</p>
      <pre><code>{`name,address.city,address.zip
Alice,London,E1 6AN`}</code></pre>

      <h2>Where it gets harder still: arrays of values</h2>
      <p>
        Arrays inside an object don&apos;t map to CSV cleanly at all, because CSV rows can&apos;t contain a variable
        number of sub-rows. Given:
      </p>
      <pre><code>{`[
  { "name": "Alice", "tags": ["admin", "editor"] }
]`}</code></pre>
      <p>Common workarounds, each with a real tradeoff:</p>
      <ul>
        <li>
          <strong>Join into a single delimited string</strong> &mdash; <code>tags</code> becomes the cell{" "}
          <code>&quot;admin;editor&quot;</code>. Simple, but the delimiter has to avoid colliding with real data,
          and it needs to be split back out on read.
        </li>
        <li>
          <strong>Explode into one row per array element</strong> &mdash; duplicate the rest of the row for each tag.
          This preserves full fidelity but multiplies row count and complicates anything treating the CSV as
          one-row-per-entity.
        </li>
        <li>
          <strong>Fixed numbered columns</strong> &mdash; <code>tag_1</code>, <code>tag_2</code>, etc. Only works if
          the array length is small and bounded; breaks silently if an entry ever has more items than there are
          columns.
        </li>
      </ul>
      <p>
        There is no universally correct choice &mdash; pick based on what the CSV&apos;s consumer (a spreadsheet
        user, a data pipeline, an import script) actually needs to do with the array data.
      </p>

      <h2>Doing it in code</h2>
      <p>A basic flattening converter in JavaScript for the simple, one-level-nested case:</p>
      <pre><code>{`function flatten(obj, prefix = "") {
  return Object.entries(obj).reduce((acc, [key, value]) => {
    const path = prefix ? \`\${prefix}.\${key}\` : key;
    if (value !== null && typeof value === "object" && !Array.isArray(value)) {
      Object.assign(acc, flatten(value, path));
    } else {
      acc[path] = Array.isArray(value) ? value.join(";") : value;
    }
    return acc;
  }, {});
}

function toCsv(rows) {
  const flatRows = rows.map((r) => flatten(r));
  const headers = [...new Set(flatRows.flatMap((r) => Object.keys(r)))];
  const lines = [headers.join(",")];
  for (const row of flatRows) {
    lines.push(headers.map((h) => JSON.stringify(row[h] ?? "")).join(","));
  }
  return lines.join("\\n");
}`}</code></pre>
      <p>
        Note the use of <code>JSON.stringify</code> on each cell value &mdash; it&apos;s a convenient way to get
        correct CSV quoting and escaping for free, since <code>JSON.stringify</code> on a string already wraps it in
        quotes and escapes embedded quotes. For production use with large datasets or edge cases (embedded commas,
        newlines, non-UTF-8 encodings), a dedicated library like <code>papaparse</code> or <code>json2csv</code> will
        save you from re-discovering CSV&apos;s many edge cases the hard way.
      </p>

      <h2>Going the other direction: CSV to JSON</h2>
      <p>
        This direction is more mechanical: each row becomes an object, each header becomes a key, and every value
        arrives as a string &mdash; CSV has no type system, so <code>"29"</code> and <code>"true"</code> need to be
        explicitly parsed back into numbers and booleans if your application needs them typed. This is the most
        commonly missed step: naive CSV-to-JSON conversions leave every field as a string, which then causes subtle
        bugs anywhere the JSON is compared or sorted numerically downstream.
      </p>

      <p>
        Once you&apos;ve got JSON out of a conversion, paste it into our <Link href="/">JSON Formatter</Link> to
        validate the structure and check it looks right before feeding it into the next step of a pipeline.
      </p>
    </ArticleShell>
  );
}
