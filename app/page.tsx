import { Lock, Zap, ListTree } from "lucide-react";
import JsonTool from "@/components/JsonTool";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: "JSON Formatter",
            applicationCategory: "DeveloperApplication",
            operatingSystem: "Any (web browser)",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            description:
              "Free online tool to format, validate, and beautify JSON with a collapsible tree view. All processing happens in the browser.",
          }),
        }}
      />

      <div className="flex h-[calc(100dvh-56px)] min-h-[520px] flex-col">
        <div className="shrink-0 border-b border-zinc-200 px-4 py-3 dark:border-zinc-800 sm:px-6 lg:px-8">
          <div className="mx-auto flex max-w-[1800px] flex-wrap items-center justify-between gap-x-4 gap-y-1">
            <h1 className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-xl">
              JSON Formatter &amp; Validator
            </h1>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              <Lock className="h-3 w-3" /> 100% local &middot; nothing uploaded
            </span>
          </div>
        </div>

        <div className="min-h-0 flex-1 px-4 py-4 sm:px-6 lg:px-8">
          <div className="mx-auto h-full max-w-[1800px]">
            <JsonTool />
          </div>
        </div>
      </div>

      <div className="mx-auto w-full max-w-5xl px-4 py-16 sm:px-6">
        <section className="grid gap-6 sm:grid-cols-3">
          <Feature
            icon={<Zap className="h-5 w-5" />}
            title="Format & validate"
            body="Pretty-print JSON with proper indentation and get precise, inline syntax error highlighting as you type."
          />
          <Feature
            icon={<ListTree className="h-5 w-5" />}
            title="Collapsible tree view"
            body="Explore deeply nested objects and arrays with a clean, collapsible tree renderer."
          />
          <Feature
            icon={<Lock className="h-5 w-5" />}
            title="Private by design"
            body="All parsing happens in your browser with JavaScript's native JSON engine. Nothing is sent anywhere."
          />
        </section>
      </div>
    </>
  );
}

function Feature({ icon, title, body }: { icon: React.ReactNode; title: string; body: string }) {
  return (
    <div className="rounded-xl border border-zinc-200 p-5 transition-colors hover:border-zinc-300 dark:border-zinc-800 dark:hover:border-zinc-700">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
        {icon}
      </div>
      <h2 className="mt-3 font-semibold text-zinc-900 dark:text-zinc-50">{title}</h2>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{body}</p>
    </div>
  );
}
