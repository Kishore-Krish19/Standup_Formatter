# 🚀 Standup Formatter AI

An AI-powered standup message generator built using **Next.js 16**, **Gemini AI**, and **Groq AI**.  
This app helps developers and teams quickly generate professional Slack-ready daily standup updates with customizable tones.

---
Live Demo : https://standup-formatter-nu.vercel.app
---
## ✨ Features

- 🤖 AI-generated standup formatting
- 🔄 Gemini → Groq fallback mechanism
- 🎨 Modern responsive UI with Tailwind CSS
- 📋 One-click copy to clipboard
- 🧠 Multiple tone options:
  - Professional
  - Casual & Friendly
  - Short & Punchy
  - Detailed
- ⚡ Fast performance using Next.js App Router
- 🌙 Beautiful dark preview section

---

## 🛠️ Tech Stack

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- Gemini AI API
- Groq API
- Lucide React Icons

---

## 📂 Project Structure

```bash
standup-generator/
│
├── app/
│   ├── action.ts
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── public/
├── .env.local
├── package.json
├── tsconfig.json
└── README.md
```

---

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/your-username/standup-generator.git
```

Move into the project folder:

```bash
cd standup-generator
```

Install dependencies:

```bash
npm install
```

---

## 🔑 Environment Variables

Create a `.env.local` file in the root directory:

```env
GEMINI_API_KEY=your_gemini_api_key
GROQ_API_KEY=your_groq_api_key
```

---

## ▶️ Run Locally

```bash
npm run dev
```

Open:

```bash
http://localhost:3000
```

---

## 📦 Required Packages

```bash
npm install @google/generative-ai groq-sdk lucide-react
```

---

## 🚀 Deployment

This project is optimized for deployment on:

- Vercel
- Netlify
- Render

### Deploy on Vercel

1. Push your code to GitHub
2. Import the repository into Vercel
3. Add environment variables:
   - `GEMINI_API_KEY`
   - `GROQ_API_KEY`
4. Deploy 🚀

---

## 🧠 AI Fallback System

The app first tries:

```bash
Gemini AI
```

If Gemini fails, it automatically switches to:

```bash
Groq AI
```

This ensures better reliability and uptime.

---

## 📸 Preview

Features:
- Clean modern UI
- AI-generated Slack messages
- Copy-to-clipboard support
- Tone-aware formatting

---

## 👨‍💻 Author

Developed by **Kishore E**

- GitHub: https://github.com/Kishore-Krish19

---

## 📄 License

This project is licensed under the MIT License.

---
