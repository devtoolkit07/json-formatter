import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";

export const metadata: Metadata = {
  title: "JSON Formatting Best Practices",
  description: "Conventions for indentation, key naming, nesting depth, and structuring JSON so it stays readable and maintainable.",
};

export default function Article() {
  return (
    <ArticleShell slug="json-formatting-best-practices">
      <h1>JSON Formatting Best Practices</h1>

      <p>
        JSON has no enforced style guide the way languages like Go or Python do. That freedom is convenient, but it
        also means teams drift toward inconsistent, hard-to-review JSON unless they agree on conventions. The
        practices below make files dramatically easier to read, diff, and maintain &mdash; especially once they live
        in version control or get consumed by multiple teams.
      </p>

      <h2>Indentation</h2>
      <p>
        Use 2 spaces per level for files people will read regularly &mdash; config files, fixtures, documentation
        examples. Two spaces is the de facto standard across most JSON tooling and keeps deeply nested structures
        from running off the screen the way 4-space indentation does. For machine-to-machine payloads where transfer
        size matters (API responses, especially at scale), minify instead of using loose indentation &mdash; don&apos;t
        compromise with something in between, like inconsistent single-space indentation, which saves little size
        and reads poorly.
      </p>

      <h2>Key naming</h2>
      <ul>
        <li>
          <strong>Pick one casing convention and stick to it.</strong> <code>camelCase</code> is most common in
          JavaScript-facing APIs; <code>snake_case</code> shows up frequently in Python/Ruby-facing ones. Mixing both
          in the same payload (a common symptom of stitching together multiple backend services) makes client code
          error-prone and ugly.
        </li>
        <li>
          <strong>Avoid abbreviations that aren&apos;t obvious.</strong> <code>usrId</code> saves four characters
          over <code>userId</code> and costs every future reader a moment of confusion. Optimize for the person
          reading the payload for the first time, not for typing speed.
        </li>
        <li>
          <strong>Keep key names stable across API versions.</strong> Renaming a key is a breaking change for every
          consumer, even if the value itself didn&apos;t change semantics. If a rename is truly necessary, ship the
          new key alongside the old one for a deprecation window rather than swapping it outright.
        </li>
        <li>
          <strong>Be consistent about pluralization.</strong> An array of items should have a plural key (
          <code>items</code>, not <code>item</code>), so the shape is predictable without opening the value.
        </li>
      </ul>

      <h2>Structure and nesting</h2>
      <ul>
        <li>
          Avoid deeply nested structures &mdash; more than 3&ndash;4 levels gets hard to read and error-prone to
          access programmatically (<code>data.result.items[0].meta.tags[2].label</code> is a maintenance liability).
          Flatten where possible, or introduce IDs and a lookup table instead of nesting the full object.
        </li>
        <li>
          Use arrays for ordered, homogeneous collections; use objects for keyed lookups. Mixing the two &mdash; an
          array where position carries meaning, or an object used as a numbered list with keys <code>&quot;0&quot;</code>,{" "}
          <code>&quot;1&quot;</code>, <code>&quot;2&quot;</code> &mdash; is a common source of subtle bugs.
        </li>
        <li>
          Prefer explicit <code>null</code> over omitting a key when a field is intentionally empty. An omitted key
          is ambiguous (was it left out on purpose, or is this an older payload before the field existed?), while an
          explicit <code>null</code> documents that the field exists and currently has no value.
        </li>
      </ul>

      <h2>Numbers and types</h2>
      <ul>
        <li>
          Don&apos;t store numbers as strings unless precision genuinely requires it &mdash; for example, 64-bit IDs
          that could silently lose precision once parsed as a JavaScript <code>number</code> (which is a
          double-precision float, safe only up to 2<sup>53</sup>). In that specific case, sending the ID as a string
          is the correct, deliberate choice, not an accident.
        </li>
        <li>
          Use ISO&nbsp;8601 strings for dates and times (<code>2026-07-22T14:30:00Z</code>). JSON has no native date
          type, and ISO&nbsp;8601 is unambiguous, sortable as plain text, and universally parseable.
        </li>
        <li>
          Don&apos;t encode booleans as strings or numbers (<code>&quot;true&quot;</code>, <code>1</code>). Use the
          literal <code>true</code>/<code>false</code> values &mdash; that&apos;s exactly what they&apos;re for.
        </li>
      </ul>

      <h2>Diff-friendliness</h2>
      <p>
        If a JSON file will live in git &mdash; a fixture, a config, a lockfile-adjacent artifact &mdash; formatting
        it with one key per line (rather than compact single-line objects) keeps diffs minimal when a single value
        changes. Avoid reformatting an entire file just to change one field; a formatter run as part of a pre-commit
        hook, applied consistently, prevents noisy diffs where 200 lines change because someone&apos;s editor
        re-indented the whole file.
      </p>

      <h2>Document your schema, even informally</h2>
      <p>
        JSON itself carries no type information beyond its six primitives, so a consumer has no way to know that{" "}
        <code>status</code> is always one of three specific strings, or that <code>items</code> is never empty. A
        short comment in the accompanying documentation, an OpenAPI spec, or a formal{" "}
        <Link href="/blog/json-schema-explained">JSON Schema</Link> closes that gap and saves everyone from having to
        reverse-engineer the shape from example payloads.
      </p>

      <p>
        Ready to clean up a file? Paste it into our <Link href="/">JSON Formatter</Link> to apply consistent
        indentation instantly and validate it in the same step.
      </p>
    </ArticleShell>
  );
}
