"use client";

import { useState } from "react";

function valueColor(value: unknown): string {
  if (value === null) return "text-zinc-500";
  switch (typeof value) {
    case "string":
      return "text-emerald-600 dark:text-emerald-400";
    case "number":
      return "text-blue-600 dark:text-blue-400";
    case "boolean":
      return "text-amber-600 dark:text-amber-400";
    default:
      return "text-zinc-700 dark:text-zinc-300";
  }
}

function formatPrimitive(value: unknown): string {
  if (value === null) return "null";
  if (typeof value === "string") return JSON.stringify(value);
  return String(value);
}

function Node({ label, value, depth }: { label: string | null; value: unknown; depth: number }) {
  const [open, setOpen] = useState(depth < 2);
  const isObject = value !== null && typeof value === "object" && !Array.isArray(value);
  const isArray = Array.isArray(value);

  if (!isObject && !isArray) {
    return (
      <div className="flex gap-1 py-0.5 font-mono text-sm">
        {label !== null && <span className="text-purple-700 dark:text-purple-400">&quot;{label}&quot;:</span>}
        <span className={valueColor(value)}>{formatPrimitive(value)}</span>
      </div>
    );
  }

  const entries: [string, unknown][] = isArray
    ? (value as unknown[]).map((v, i) => [String(i), v])
    : Object.entries(value as Record<string, unknown>);
  const bracket = isArray ? ["[", "]"] : ["{", "}"];
  const count = entries.length;

  return (
    <div className="font-mono text-sm">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1 py-0.5 text-left hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded"
      >
        <span className="inline-block w-3 text-zinc-400">{open ? "▾" : "▸"}</span>
        {label !== null && <span className="text-purple-700 dark:text-purple-400">&quot;{label}&quot;:</span>}
        <span className="text-zinc-500">
          {bracket[0]}
          {!open && `${count} item${count === 1 ? "" : "s"}`}
          {!open && bracket[1]}
        </span>
      </button>
      {open && (
        <div className="ml-4 border-l border-zinc-200 pl-3 dark:border-zinc-800">
          {entries.map(([k, v]) => (
            <Node key={k} label={isArray ? null : k} value={v} depth={depth + 1} />
          ))}
          <div className="text-zinc-500">{bracket[1]}</div>
        </div>
      )}
    </div>
  );
}

export default function JsonTreeView({ data }: { data: unknown }) {
  return (
    <div className="overflow-auto rounded-md bg-zinc-50 p-3 dark:bg-zinc-900">
      <Node label={null} value={data} depth={0} />
    </div>
  );
}
