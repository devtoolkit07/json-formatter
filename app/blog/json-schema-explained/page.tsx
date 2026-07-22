import type { Metadata } from "next";
import Link from "next/link";
import ArticleShell from "@/components/blog/ArticleShell";

export const metadata: Metadata = {
  title: "JSON Schema Explained: Validating Your Data",
  description: "How JSON Schema works, a walkthrough of core keywords, and how to write your first schema.",
};

export default function Article() {
  return (
    <ArticleShell slug="json-schema-explained">
      <h1>JSON Schema Explained: Validating Your Data</h1>

      <p>
        JSON itself carries no type information beyond its six primitives &mdash; a parser will happily accept{" "}
        <code>{`{"age": "twelve"}`}</code> even if your application expects <code>age</code> to always be a number.
        JSON Schema fills that gap: it&apos;s a JSON document that describes the expected shape, types, and
        constraints of other JSON documents, and it can be used to validate data automatically before your
        application code ever sees it.
      </p>

      <h2>A minimal schema</h2>
      <p>Here&apos;s a schema describing a simple user object:</p>
      <pre><code>{`{
  "type": "object",
  "properties": {
    "name": { "type": "string" },
    "age": { "type": "integer", "minimum": 0 },
    "email": { "type": "string", "format": "email" }
  },
  "required": ["name", "email"]
}`}</code></pre>
      <p>
        This says: the data must be an object; if it has a <code>name</code>, it must be a string; if it has an{" "}
        <code>age</code>, it must be a non-negative integer; <code>email</code> must look like an email address; and{" "}
        <code>name</code> and <code>email</code> must both be present.
      </p>

      <h2>Core keywords you&apos;ll use constantly</h2>
      <ul>
        <li>
          <strong><code>type</code></strong> &mdash; restricts the value to one of <code>string</code>,{" "}
          <code>number</code>, <code>integer</code>, <code>boolean</code>, <code>object</code>, <code>array</code>,
          or <code>null</code>.
        </li>
        <li>
          <strong><code>required</code></strong> &mdash; an array of property names that must be present on an
          object.
        </li>
        <li>
          <strong><code>properties</code></strong> &mdash; defines the schema for each named key on an object.
        </li>
        <li>
          <strong><code>items</code></strong> &mdash; defines the schema every element of an array must satisfy.
        </li>
        <li>
          <strong><code>enum</code></strong> &mdash; restricts a value to a fixed set of allowed values, e.g.{" "}
          <code>{`"status": { "enum": ["active", "paused", "cancelled"] }`}</code>.
        </li>
        <li>
          <strong><code>minimum</code> / <code>maximum</code></strong> &mdash; numeric bounds.
        </li>
        <li>
          <strong><code>minLength</code> / <code>maxLength</code></strong> &mdash; string length bounds.
        </li>
        <li>
          <strong><code>pattern</code></strong> &mdash; a regular expression a string must match.
        </li>
        <li>
          <strong><code>additionalProperties</code></strong> &mdash; set to <code>false</code> to reject any
          properties not explicitly listed in <code>properties</code>, which catches typos and unexpected fields.
        </li>
      </ul>

      <h2>Nested objects and arrays</h2>
      <p>Schemas nest the same way JSON does. An array of tagged items:</p>
      <pre><code>{`{
  "type": "object",
  "properties": {
    "items": {
      "type": "array",
      "items": {
        "type": "object",
        "properties": {
          "sku": { "type": "string" },
          "quantity": { "type": "integer", "minimum": 1 }
        },
        "required": ["sku", "quantity"]
      }
    }
  }
}`}</code></pre>

      <h2>What JSON Schema is used for in practice</h2>
      <ul>
        <li>
          <strong>API request/response validation.</strong> Reject malformed requests before they reach your
          business logic, with a clear error message pointing at exactly which field failed.
        </li>
        <li>
          <strong>Config file validation.</strong> Catch typos and missing required fields in configuration before
          the application starts, instead of failing confusingly at runtime.
        </li>
        <li>
          <strong>Editor autocomplete and validation.</strong> Tools like VS Code use JSON Schema to power
          autocomplete and inline error squiggles for files like <code>package.json</code> and{" "}
          <code>tsconfig.json</code>.
        </li>
        <li>
          <strong>Contract testing between services.</strong> Two teams can agree on a schema as the source of truth
          for what an API returns, and validate against it in CI to catch breaking changes.
        </li>
      </ul>

      <h2>Validating data against a schema</h2>
      <p>
        JSON Schema itself is just a specification &mdash; you need a validator library to actually check data
        against it. In JavaScript, the most widely used one is{" "}
        <a href="https://ajv.js.org/" target="_blank" rel="noreferrer">ajv</a>:
      </p>
      <pre><code>{`import Ajv from "ajv";

const ajv = new Ajv();
const validate = ajv.compile(schema);
const valid = validate(data);

if (!valid) {
  console.log(validate.errors);
}`}</code></pre>
      <p>
        Most languages have an equivalent: <code>jsonschema</code> for Python, <code>everit-json-schema</code> for
        Java, and so on &mdash; JSON Schema itself is language-agnostic, only the validator implementation differs.
      </p>

      <h2>Getting started</h2>
      <p>
        You don&apos;t need to memorize the full specification to get value from JSON Schema. Start with{" "}
        <code>type</code>, <code>required</code>, and <code>properties</code> on your most important API payloads or
        config files &mdash; that alone catches the majority of real-world data bugs. Add <code>enum</code>,{" "}
        <code>pattern</code>, and numeric bounds as you find fields that need tighter constraints.
      </p>
      <p>
        Have a sample JSON payload you want to inspect before writing a schema for it? Paste it into our{" "}
        <Link href="/">JSON Formatter</Link> to explore its structure as a tree first.
      </p>
    </ArticleShell>
  );
}
