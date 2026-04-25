# 🤝 Contributing to CineAI

Thank you for your interest in contributing to CineAI! We welcome contributions from everyone. This guide will help you get started.

> 📌 **Repository:** [github.com/ASHUTOSH-KUMAR-RAO/CineAI](https://github.com/ASHUTOSH-KUMAR-RAO/CineAI)

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Setup](#development-setup)
- [How to Contribute](#how-to-contribute)
- [Pull Request Guidelines](#pull-request-guidelines)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Reporting Bugs](#reporting-bugs)
- [Suggesting Features](#suggesting-features)

---

## 📜 Code of Conduct

By participating in this project, you agree to maintain a respectful and inclusive environment for everyone. Please be kind, constructive, and professional in all interactions.

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- **Python** 3.10+
- **Node.js** 18+
- **npm** 9+
- **Git**

---

## 🏗️ Development Setup

### 1. Fork & Clone the repository

```bash
git clone https://github.com/ASHUTOSH-KUMAR-RAO/CineAI.git
cd CineAI
```

### 2. Backend Setup

```bash
cd movie-recommendation-api
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate

pip install -r requirements.txt
```

Create a `.env` file:

```env
GROQ_API_KEY=your_groq_api_key_here
TMDB_API_KEY=your_tmdb_api_key_here
DATABASE_URL=sqlite:///./movies.db
APP_NAME=CineAI API
DEBUG=True
```

### 3. Frontend Setup

```bash
cd movie-recommendation-ui
npm install
```

### 4. Run both servers

Backend:
```bash
cd movie-recommendation-api
uvicorn main:app --reload
```

Frontend:
```bash
cd movie-recommendation-ui
npm run dev
```

---

## 🙌 How to Contribute

### Step 1 — Create a new branch

Always create a new branch from `main` for your changes:

```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/your-bug-fix
```

### Step 2 — Make your changes

- Follow the existing code style and structure
- Add comments where necessary
- Write clean, readable code

### Step 3 — Test your changes

Make sure everything works before submitting:

```bash
# Backend
uvicorn main:app --reload

# Frontend
npm run dev
```

### Step 4 — Commit your changes

Follow the [commit message guidelines](#commit-message-guidelines) below.

### Step 5 — Push and open a Pull Request

```bash
git push origin feature/your-feature-name
```

Then open a Pull Request at → [github.com/ASHUTOSH-KUMAR-RAO/CineAI/pulls](https://github.com/ASHUTOSH-KUMAR-RAO/CineAI/pulls)

---

## 📬 Pull Request Guidelines

- Keep PRs small and focused on a single feature or fix
- Add a clear title and description to your PR
- Reference any related issues using `Closes #issue-number`
- Make sure there are no merge conflicts before submitting
- Wait for review — we will respond as soon as possible

---

## ✍️ Commit Message Guidelines

We follow the **Conventional Commits** standard:

```
type(scope): short description
```

### Types

| Type | When to use |
|---|---|
| `feat` | Adding a new feature |
| `fix` | Fixing a bug |
| `docs` | Documentation changes |
| `style` | Code formatting, no logic change |
| `refactor` | Code restructuring, no feature/bug change |
| `chore` | Dependency updates, config changes |

### Examples

```bash
feat(ai): add mood-based movie recommendation endpoint
fix(movies): resolve incorrect genre filter logic
docs(readme): update backend setup instructions
style(ui): fix button alignment on movie card
```

---

## 🐛 Reporting Bugs

If you find a bug, please open an issue at → [github.com/ASHUTOSH-KUMAR-RAO/CineAI/issues](https://github.com/ASHUTOSH-KUMAR-RAO/CineAI/issues)

Include the following details:

- **Title** — A clear, descriptive title
- **Description** — What happened vs what you expected
- **Steps to reproduce** — How to trigger the bug
- **Environment** — OS, Python version, Node version
- **Screenshots** — If applicable

---

## 💡 Suggesting Features

Have an idea? Open a feature request at → [github.com/ASHUTOSH-KUMAR-RAO/CineAI/issues](https://github.com/ASHUTOSH-KUMAR-RAO/CineAI/issues)

Include:

- **Title** — A clear feature name
- **Problem** — What problem does this solve?
- **Solution** — How do you think it should work?
- **Alternatives** — Any other approaches you considered?

---

## 🙏 Thank You

Every contribution — big or small — makes CineAI better. We appreciate your time and effort!
