import { tokenize } from "@/aura/lexer";
import { parse } from "@/aura/parser";
import { evaluate, setInputHandler } from "@/aura/interpreter";

export async function runCode(code: string): Promise<string> {
  try {
    // input handler for browser
    setInputHandler((prompt: string): Promise<string> => {
      return new Promise((resolve) => {
        const input = window.prompt(prompt);
        resolve(input || "");
      });
    });

    const tokens = tokenize(code);
    const ast = parse(tokens);
    (ast as any).sourceCode = code;

    // clear old output
    (window as any).__aura_output = "";

    await evaluate(ast, undefined, {}, {}, code);

    return (window as any).__aura_output || "[no output]";
  } catch (err: any) {
    let message = "❌ " + err.message;

    if (err.meta?.line) {
      const lines = code.split("\n");
      const sourceLine = lines[err.meta.line - 1] || "";
      message += ` at line ${err.meta.line}:\n> ${sourceLine}`;
    }

    return message;
  }
}
