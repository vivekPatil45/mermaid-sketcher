# 🖼️ AI Diagram Creator

Create beautiful diagrams with **Mermaid syntax** and **AI assistance**.
Easily generate, visualize, and export diagrams with a clean and modern UI.

---

## 📖 Description

AI-powered diagramming tool that allows users to:

* Write **Mermaid.js** syntax.
* Generate and preview diagrams instantly.
* Export diagrams as images.
* Toggle between **light/dark themes**.
* Powered by **Gemini API integration**.

---

## 📂 Project Structure

```
ai-diagram-creator/
├── public/             # Static assets (icons, logos, images)
├── src/               
│   ├── app/            # Next.js App Router pages
│   ├── components/     # Reusable UI components
│   ├── styles/         # Global styles
│   └── utils/          # Helper functions & API integration
├── .env                # Environment variables
├── package.json
└── README.md
```

---

## 🛠 Tech Stack

* ⚡ **Next.js 14** – React framework
* 🎨 **TailwindCSS + shadcn/ui** – Modern UI styling
* 🖌 **Mermaid.js** – Diagram rendering engine
* 🤖 **Gemini API** – AI-powered diagram generation
* 🌙 **Dark/Light Theme Toggle** – Theme system

---

## ⚙️ .env File Structure

```env
NEXT_PUBLIC_API_KEY=your_gemini_api_key
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint        | Description                       |
| ------ | --------------- | --------------------------------- |
| POST   | `/api/generate` | Generate diagram code from prompt |
| GET    | `/api/health`   | Health check for the backend      |

---

## 🖼 Screenshots

> Add your project screenshots here (UI, diagram preview, dark/light mode).

---

## 🚀 Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/vivekPatil45/ai-diagram-creator.git
cd ai-diagram-creator
```

### 2️⃣ Setup Backend

* Ensure Node.js (>=18) is installed.
* Install dependencies:

```bash
npm install
```

### 3️⃣ Setup Frontend

* Add your `.env` file in the project root.
* Run the development server:

```bash
npm run dev
```

### 4️⃣ Open in Browser

Visit:

```
http://localhost:3000
```

---

## ✨ Features

✅ AI-powered diagram generation using Gemini API
✅ Real-time Mermaid.js diagram rendering
✅ Export diagrams as **PNG/SVG**
✅ Beautiful **glassmorphism UI**
✅ Light/Dark mode toggle
✅ Responsive and modern design

---

## 👨‍💻 Author

✨ Developed with passion by **Vivek Patil** 🚀

🔗 **Portfolio:** [vivek45.vercel.app](https://vivek45.vercel.app/)
💻 **GitHub:** [github.com/vivekPatil45](https://github.com/vivekPatil45)
🌐 **LinkedIn:** [Vivek Patil](https://www.linkedin.com/in/vivek-patil-76a563260/)

---
