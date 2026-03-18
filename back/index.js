const express = require("express");
const cors = require("cors");
const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");
const os = require("os");

const app = express();
app.use(cors());
app.use(express.json());

// Map each language to its file extension and run command
const LANGUAGES = {
  javascript: { ext: "js",  cmd: (file) => `node ${file}` },

  java:       { ext: "java",cmd: (file) => {
    const dir = path.dirname(file);
    return `javac ${file} && java -cp ${dir} Main`;
  }},
};

app.post("/run", (req, res) => {
  const { language, code } = req.body;

  if (!LANGUAGES[language]) {
    return res.status(400).json({ error: "Unsupported language" });
  }

  const { ext, cmd } = LANGUAGES[language];

  const fileName = language === "java" ? "Main.java" : `code.${ext}`;
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "coderun-"));
  const filePath = path.join(tmpDir, fileName);

  // Write code to a temp file and execute it
  fs.writeFileSync(filePath, code);

  exec(cmd(filePath), { timeout: 10000 }, (error, stdout, stderr) => {
    // Clean up temp files
    fs.rmSync(tmpDir, { recursive: true, force: true });

    res.json({
      stdout: stdout || "",
      stderr: stderr || "",
      error: error ? error.message : null,
    });
  });
});

const PORT = 4000;
app.listen(PORT, () => console.log(` Backend running on http://localhost:${PORT}`));