import { useState } from "react";
import Editor from "@monaco-editor/react";
import axios from "axios";
import "./App.css";

const TEMPLATES = {
  javascript: `// JavaScript
console.log("Hello from JavaScript!");`,
  java: `// Java
public class Main {
  public static void main(String[] args) {
    System.out.println("Hello from Java!");
  }
}`,
};

export default function App() {
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(TEMPLATES["javascript"]);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
    setCode(TEMPLATES[lang]);
    setOutput("");
  };

  const runCode = async () => {
    setLoading(true);
    setOutput("");
    setError(false);
    try {
      const res = await axios.post("http://localhost:4000/run", { language, code });
      if (res.data.stderr || res.data.error) {
        setError(true);
        setOutput(res.data.stderr || res.data.error);
      } else {
        setOutput(res.data.stdout);
      }
    } catch (err) {
      setError(true);
      setOutput("Could not connect to backend.");
    }
    setLoading(false);
  };

  return (
    <div className="app">
      {/* Header */}
      <div className="header">
        <h1>💻 Code Editor</h1>
        <div className="lang-buttons">
          {["javascript", "java"].map((lang) => (
            <button
              key={lang}
              className={`lang-btn ${language === lang ? "active" : ""}`}
              onClick={() => handleLanguageChange(lang)}
            >
              {lang === "javascript" ? "JavaScript" : "Java"}
            </button>
          ))}
        </div>
        <button className="run-btn" onClick={runCode} disabled={loading}>
          {loading ? "⏳ Running..." : "▶ Run"}
        </button>
      </div>

      {/* Editor */}
      <div className="editor-wrapper">
        <Editor
          height="60vh"
          language={language}
          value={code}
          onChange={(val) => setCode(val)}
          theme="vs-dark"
          options={{
            fontSize: 15,
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            automaticLayout: true,
          }}
        />
      </div>

      {/* Output */}
      <div className="output-wrapper">
        <div className="output-header">
          <span>Output</span>
          {output && <button className="clear-btn" onClick={() => setOutput("")}>✕ Clear</button>}
        </div>
        <pre className={`output ${error ? "error" : ""}`}>
          {output || "Run your code to see the output here..."}
        </pre>
      </div>
    </div>
  );
}