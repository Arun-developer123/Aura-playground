import { useEffect, useState } from "react";
import { runCode } from "../utils/runCode";

export default function Playground() {
  const [code, setCode] = useState(`print "Hello AuraLang"`);
  const [output, setOutput] = useState("");

  const handleRun = async () => {
    const result = await runCode(code);
    setOutput(result);
  };

  // 👇 Auto-load code from localStorage and run
  useEffect(() => {
    const storedCode = localStorage.getItem("selectedAuraCode");
    if (storedCode) {
      setCode(storedCode);
      localStorage.removeItem("selectedAuraCode");
      runCode(storedCode).then(setOutput); // Run and show output
    }
  }, []);

  return (
    <main className="min-h-screen bg-[#0f0c29] text-white py-10 px-4 md:px-12 font-sans">
      <div className="max-w-5xl mx-auto space-y-6">
        <h1 className="text-4xl font-bold text-center">AuraLang Playground</h1>
        <p className="text-center text-white/70 text-lg">
          Write code. Run it. Learn instantly.
        </p>

        <textarea
          rows={12}
          className="w-full bg-[#1e1e2f] text-green-300 font-mono text-base p-4 rounded-lg border border-[#333] shadow-md focus:outline-none focus:ring-2 focus:ring-[#7f5af0] resize-none"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />

        <div className="flex justify-center">
          <button
            onClick={handleRun}
            className="px-6 py-2 bg-[#7f5af0] text-white font-semibold rounded-full hover:bg-[#6c4bd3] transition shadow-lg"
          >
            ▶ Run Code
          </button>
        </div>

        <div className="bg-[#111827] text-green-300 font-mono p-6 rounded-lg shadow-inner min-h-[100px] border border-[#333]">
          <span className="text-white/50 block mb-2 font-semibold">Output:</span>
          <pre>{output || "// No output yet"}</pre>
        </div>
      </div>
    </main>
  );
}
