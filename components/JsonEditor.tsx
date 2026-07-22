"use client";

import CodeMirror from "@uiw/react-codemirror";
import { json } from "@codemirror/lang-json";
import { linter, lintGutter, type Diagnostic } from "@codemirror/lint";
import { EditorView } from "@codemirror/view";
import { useMemo } from "react";
import { useIsDark } from "@/lib/useIsDark";
import { parseJson } from "@/lib/json";

const baseTheme = EditorView.theme({
  "&": { fontSize: "13px" },
  ".cm-content": { fontFamily: "var(--font-geist-mono), ui-monospace, monospace", padding: "12px 0" },
  ".cm-gutters": { fontFamily: "var(--font-geist-mono), ui-monospace, monospace" },
});

const jsonLinter = linter((view): Diagnostic[] => {
  const text = view.state.doc.toString();
  if (!text.trim()) return [];
  const result = parseJson(text);
  if (result.success) return [];
  const from = Math.min(result.error.position, view.state.doc.length);
  return [
    {
      from,
      to: Math.min(from + 1, view.state.doc.length),
      severity: "error",
      message: result.error.message,
    },
  ];
});

export default function JsonEditor({
  value,
  onChange,
  className = "",
}: {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}) {
  const isDark = useIsDark();
  const extensions = useMemo(() => [json(), lintGutter(), jsonLinter, baseTheme], []);

  return (
    <div className={`h-full overflow-hidden rounded-lg border border-zinc-300 dark:border-zinc-700 ${className}`}>
      <CodeMirror
        value={value}
        onChange={onChange}
        height="100%"
        style={{ height: "100%" }}
        theme={isDark ? "dark" : "light"}
        extensions={extensions}
        basicSetup={{ highlightActiveLine: true, foldGutter: true }}
      />
    </div>
  );
}
