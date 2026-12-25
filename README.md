# Lingua – Language Translation Tool

A modern, responsive language translation web application built with Flask, HTML, CSS, and JavaScript. Lingua makes translating text between multiple languages simple through a clean interface with light and dark themes.

## 🌐 Live Demo

**[Try Lingua Translator](https://lingua-translator-murex.vercel.app/)**

## 📸 Application Preview

![Lingua Language Translator](Screenshot%202026-12-25%20123121.png)

## ✨ Features

- Multi-language text translation
- Clean and responsive user interface
- Light and dark mode
- Swap source and target languages
- Copy translated text with one click
- Input validation with a 5,000-character limit
- Loading indicators and error handling
- Mobile-friendly design

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | REST API and server-side logic |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactions |
| MyMemory API | Language translation |
| Vercel | Deployment and hosting |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
CodeAlpha_LanguageTranslationTool/
│
├── app.py
├── requirements.txt
├── vercel.json
├── .env.example
├── .gitignore
│
├── templates/
│   └── index.html
│
└── static/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
```

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/anjankumar-gramm/CodeAlpha_LanguageTranslationTool.git
```

### 2. Navigate to the project directory

```bash
cd CodeAlpha_LanguageTranslationTool
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the environment

Windows:

```powershell
venv\Scripts\activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Start the application

```bash
python app.py
```

Open your browser at:

```text
http://127.0.0.1:5000
```

## 🔌 Translation API

Lingua uses the MyMemory Translation API to process translation requests.

The Flask backend handles requests through:

```text
POST /api/translate
```

The API accepts the source text, source language, and target language, and returns the translated result.

An optional `MYMEMORY_EMAIL` environment variable can be configured to identify API requests.

## ☁️ Deployment

The application is deployed using Vercel.

**Live URL:** https://lingua-translator-murex.vercel.app/

## 👨‍💻 Developer

**Anjankumar Arulmani**

B.Tech Computer Science and Engineering – AI & ML

SRM Institute of Science and Technology

- GitHub: [anjankumar-gramm](https://github.com/anjankumar-gramm)
- LinkedIn: [Anjankumar Arulmani](https://www.linkedin.com/in/anjankumar-arulmani-452b8737b/)

---

Developed as part of the **CodeAlpha Artificial Intelligence Internship – December 2026**.
