# 💻 Simple Compiler

A web-based multi-language code editor and runner built with **React**, **Node.js**, and **Docker**.  
Write and execute code directly in your browser — no setup needed.

![Docker](https://img.shields.io/badge/Docker-ready-2496ED?style=flat&logo=docker&logoColor=white)
![React](https://img.shields.io/badge/React-18-61DAFB?style=flat&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-18-339933?style=flat&logo=node.js&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green?style=flat)

---

## 📸 Screenshots

![Simple Compiler Interface](./screenshots/app.png)

> *Monaco Editor with JavaScript and Java support*

---

## ✨ Features

- 🖊️ **Monaco Editor** — the same editor that powers VS Code
- ⚡ **Real-time code execution** — run code instantly in the browser
- 🌐 **Multi-language support** — JavaScript and Java (more coming soon)
- 🎨 **Syntax highlighting** — beautiful code coloring per language
- 🐳 **Dockerized** — runs anywhere with a single command
- 🛡️ **Isolated execution** — code runs in a safe container

---

## 🚀 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React, Monaco Editor, Axios |
| Backend | Node.js, Express |
| Execution | child_process (sandboxed via Docker) |
| Container | Docker, Docker Compose |

---

## 📁 Project Structure
```
simple-compiler/
├── backend/
│   ├── index.js          # Express API + code execution
│   ├── package.json
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── App.js        # React UI + Monaco Editor
│   │   └── App.css       # Styling
│   ├── package.json
│   └── Dockerfile
└── docker-compose.yml    # Runs everything together
```

---

## 🐳 Run with Docker (Recommended)

Make sure you have [Docker Desktop](https://www.docker.com/products/docker-desktop) installed.
```bash
# Clone the repo
git clone https://github.com/wajih1234/code_runner
cd simple-compiler

# Build and run
docker-compose up --build
```

Then open your browser:

| Service | URL |
|---------|-----|
| 🖥️ Frontend | http://localhost:3000 |
| ⚙️ Backend | http://localhost:4000 |

> **Next time** (no code changes): just run `docker-compose up`

---

## 💻 Run Locally (Without Docker)

### Prerequisites

Make sure these are installed on your machine:

| Tool | Check | Install |
|------|-------|---------|
| Node.js | `node -v` | [nodejs.org](https://nodejs.org) |
| Java JDK | `java -version` | [adoptium.net](https://adoptium.net) |

### Backend
```bash
cd backend
npm install
node index.js
# ✅ Backend running on http://localhost:4000
```

### Frontend
```bash
cd frontend
npm install
npm start
# ✅ Frontend running on http://localhost:3000
```

---

## 🌐 Supported Languages

| Language | Status |
|----------|--------|
| JavaScript | ✅ Supported |
| Java | ✅ Supported |


---

## 🔒 Security

- Code runs inside **isolated Docker containers**
- Execution has a **10 second timeout** (prevents infinite loops)
- Temp files are **deleted immediately** after execution
- Container has **no access** to host machine files

---


---

## 🤝 Contributing

Pull requests are welcome!
```bash
# Fork the repo
git checkout -b feature/add-python-support
git commit -m "add Python language support"
git push origin feature/add-python-support
```

---

## 📄 License

MIT License — feel free to use this project for learning or building on top of it.

---

<p align="center">Built with  using React + Node.js + Docker</p>