"use client";

import { useDeferredValue, useState } from "react";
import dynamic from "next/dynamic";
import { Copy, Download, Sparkles, Minimize2, Trash2, Upload, Check, AlertCircle, CheckCircle2 } from "lucide-react";
import JsonTreeView from "@/components/JsonTreeView";
import Button from "@/components/ui/Button";
import Toast, { useToast } from "@/components/ui/Toast";
import { bytesOf, formatJson, minifyJson, parseJson } from "@/lib/json";

const JsonEditor = dynamic(() => import("@/components/JsonEditor"), {
  ssr: false,
  loading: () => (
    <div className="h-full min-h-[240px] animate-pulse rounded-lg border border-zinc-300 bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-900" />
  ),
});

const SAMPLE = `{
  "name": "JSON Formatter",
  "version": 1,
  "features": ["format", "validate", "tree view"],
  "active": true,
  "meta": null
}`;

export default function JsonTool() {
  const [input, setInput] = useState(SAMPLE);
  const [copied, setCopied] = useState(false);
  const { message, show } = useToast();

  const deferredInput = useDeferredValue(input);
  const parsed = parseJson(deferredInput);

  function handleFormat() {
    const result = formatJson(input);
    if (result.success && result.output) setInput(result.output);
    else show("Fix the syntax error before formatting");
  }

  function handleMinify() {
    const result = minifyJson(input);
    if (result.success && result.output) setInput(result.output);
    else show("Fix the syntax error before minifying");
  }

  async function handleCopy() {
    await navigator.clipboard.writeText(input);
    setCopied(true);
    show("Copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  }

  function handleDownload() {
    const blob = new Blob([input], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "formatted.json";
    a.click();
    URL.revokeObjectURL(url);
    show("Download started");
  }

  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then(setInput);
    e.target.value = "";
  }

  function handleClear() {
    setInput("");
  }

  return (
    <div className="flex h-full flex-col">
      <div className="mb-3 flex shrink-0 flex-wrap items-center gap-2">
        <Button variant="primary" icon={<Sparkles className="h-4 w-4" />} onClick={handleFormat}>
          Format
        </Button>
        <Button icon={<Minimize2 className="h-4 w-4" />} onClick={handleMinify}>
          Minify
        </Button>
        <Button icon={copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />} onClick={handleCopy}>
          Copy
        </Button>
        <Button icon={<Download className="h-4 w-4" />} onClick={handleDownload}>
          Download
        </Button>
        <label className="inline-flex h-9 cursor-pointer select-none items-center gap-2 rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-700 transition-colors hover:border-zinc-300 hover:bg-zinc-50 active:bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-zinc-600 dark:hover:bg-zinc-800">
          <Upload className="h-4 w-4" />
          Upload
          <input type="file" accept=".json,application/json" className="hidden" onChange={handleUpload} />
        </label>
        <Button variant="danger" icon={<Trash2 className="h-4 w-4" />} onClick={handleClear} className="ml-auto">
          Clear
        </Button>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-2 gap-4 lg:grid-cols-2 lg:grid-rows-1">
        <div className="flex min-h-0 flex-col">
          <JsonEditor value={input} onChange={setInput} className="min-h-0 flex-1" />
          <div className="mt-2 flex shrink-0 items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
            <span>{bytesOf(input).toLocaleString()} bytes</span>
            {parsed.success ? (
              <span className="flex items-center gap-1 font-medium text-emerald-600 dark:text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" /> Valid JSON
              </span>
            ) : (
              <span className="flex items-center gap-1 font-medium text-red-600 dark:text-red-400">
                <AlertCircle className="h-3.5 w-3.5" /> Line {parsed.error.line}, col {parsed.error.column}
              </span>
            )}
          </div>
        </div>

        <div className="min-h-0 overflow-auto rounded-lg border border-zinc-300 dark:border-zinc-700">
          {parsed.success ? (
            <JsonTreeView data={parsed.value} />
          ) : (
            <div className="flex h-full items-center justify-center p-4 text-center text-sm text-zinc-500">
              Fix the JSON syntax error to see the tree view.
            </div>
          )}
        </div>
      </div>

      <Toast message={message} />
    </div>
  );
}
