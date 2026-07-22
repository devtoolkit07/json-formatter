export type JsonParseError = {
  message: string;
  line: number;
  column: number;
  position: number;
};

export type JsonParseResult =
  | { success: true; value: unknown }
  | { success: false; error: JsonParseError };

function locateError(input: string, message: string): { line: number; column: number; position: number } {
  const match = message.match(/position (\d+)/);
  const position = match ? Number(match[1]) : input.length;
  let line = 1;
  let column = 1;
  for (let i = 0; i < position && i < input.length; i++) {
    if (input[i] === "\n") {
      line++;
      column = 1;
    } else {
      column++;
    }
  }
  return { line, column, position };
}

export function parseJson(input: string): JsonParseResult {
  try {
    return { success: true, value: JSON.parse(input) };
  } catch (err) {
    const message = err instanceof Error ? err.message : "Invalid JSON";
    const { line, column, position } = locateError(input, message);
    return { success: false, error: { message, line, column, position } };
  }
}

export function formatJson(input: string, indent = 2): JsonParseResult & { output?: string } {
  const result = parseJson(input);
  if (!result.success) return result;
  return { ...result, output: JSON.stringify(result.value, null, indent) };
}

export function minifyJson(input: string): JsonParseResult & { output?: string } {
  const result = parseJson(input);
  if (!result.success) return result;
  return { ...result, output: JSON.stringify(result.value) };
}

export function bytesOf(text: string): number {
  return new TextEncoder().encode(text).length;
}
