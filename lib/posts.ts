export type Post = {
  slug: string;
  title: string;
  description: string;
  tag: string;
  readingTime: string;
};

export const posts: Post[] = [
  {
    slug: "what-is-json",
    title: "What Is JSON and Why It Matters",
    description: "A beginner-friendly explanation of JSON, its syntax, and why it's the standard for data exchange on the web.",
    tag: "Guide",
    readingTime: "5 min read",
  },
  {
    slug: "json-syntax-errors",
    title: "How to Fix Common JSON Syntax Errors",
    description: "Trailing commas, unquoted keys, and other frequent mistakes that break JSON — and how to spot them fast.",
    tag: "Troubleshooting",
    readingTime: "6 min read",
  },
  {
    slug: "json-formatting-best-practices",
    title: "JSON Formatting Best Practices",
    description: "Conventions for indentation, key naming, and structuring JSON so it stays readable and maintainable.",
    tag: "Best Practices",
    readingTime: "6 min read",
  },
  {
    slug: "json-vs-xml",
    title: "JSON vs XML: Which Should You Use?",
    description: "A practical comparison of JSON and XML — syntax, size, parsing speed, and when XML still wins.",
    tag: "Comparison",
    readingTime: "7 min read",
  },
  {
    slug: "how-to-minify-json",
    title: "How to Minify JSON (and Why It Matters for API Performance)",
    description: "What minification actually does, how much it saves in practice, and when to skip it.",
    tag: "Performance",
    readingTime: "5 min read",
  },
  {
    slug: "json-schema-explained",
    title: "JSON Schema Explained: Validating Your Data",
    description: "How JSON Schema works, a walkthrough of core keywords, and how to write your first schema.",
    tag: "Guide",
    readingTime: "8 min read",
  },
  {
    slug: "json-to-csv",
    title: "How to Convert JSON to CSV (and Back)",
    description: "The tricky parts of converting between JSON and CSV — nested data, arrays, and encoding gotchas.",
    tag: "Tutorial",
    readingTime: "6 min read",
  },
  {
    slug: "json-vs-yaml",
    title: "JSON vs YAML: Choosing the Right Format",
    description: "Why YAML took over config files while JSON stayed king of APIs — and where the lines blur.",
    tag: "Comparison",
    readingTime: "6 min read",
  },
  {
    slug: "nested-json-tips",
    title: "Working with Deeply Nested JSON: Practical Tips",
    description: "Techniques for navigating, flattening, and querying JSON that's nested many levels deep.",
    tag: "Guide",
    readingTime: "7 min read",
  },
  {
    slug: "parse-json-javascript",
    title: "How to Parse JSON in JavaScript: A Complete Guide",
    description: "JSON.parse, JSON.stringify, reviver/replacer functions, error handling, and common pitfalls.",
    tag: "Tutorial",
    readingTime: "8 min read",
  },
];

export function getPost(slug: string): Post {
  const post = posts.find((p) => p.slug === slug);
  if (!post) throw new Error(`Unknown post slug: ${slug}`);
  return post;
}

export function getRelatedPosts(slug: string, count = 2): Post[] {
  const others = posts.filter((p) => p.slug !== slug);
  return others.slice(0, count);
}
