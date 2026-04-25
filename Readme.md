# 🎬 CineAI — AI-Powered Movie Recommendation App

A modern, full-stack AI-powered Movie Recommendation application. The backend is built with **FastAPI**, **SQLAlchemy**, and **Groq AI**, while the frontend is built with **React**, **TypeScript**, **Tailwind CSS v4**, **shadcn/ui**, and **Framer Motion**.

---

## 📁 Project Structure

```
CineAI/
│
├── movie-recommendation-api/     # Backend (FastAPI)
│   ├── main.py
│   ├── requirements.txt
│   ├── .env
│   └── app/
│       ├── core/
│       ├── models/
│       ├── routes/
│       ├── schemas/
│       ├── services/
│       └── utils/
│
└── movie-recommendation-ui/      # Frontend (React + Vite)
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── hooks/
    │   └── types/
    ├── public/
    └── package.json
```

---

## ✨ Features

- 🎥 **Browse & Search Movies** — Real movie data via TMDB API
- 🤖 **AI-Powered Recommendations** — Groq AI suggests movies based on mood or preferences
- 💬 **Mood-Based Suggestions** — Tell AI your mood, get perfect movie picks
- 🗄️ **Database Integration** — SQLite + SQLAlchemy for favorites and watch history
- 📦 **Pydantic Validation** — Strict request/response schema validation
- 📝 **Auto API Docs** — Swagger UI available at `/docs`
- 🎨 **Modern UI** — Beautiful interface with shadcn/ui + Framer Motion animations
- 🔐 **Secure Config** — API key management via `.env`

---

## 🛠️ Tech Stack

### Backend
| Technology | Purpose |
|---|---|
| FastAPI | Web framework |
| SQLAlchemy | ORM & database management |
| SQLite | Local database |
| Pydantic | Data validation & schemas |
| Groq API | AI-powered recommendations |
| TMDB API | Real movie data |
| httpx | Async HTTP client |
| Uvicorn | ASGI server |
| python-dotenv | Environment variable management |

### Frontend
| Technology | Purpose |
|---|---|
| React 19 | UI library |
| TypeScript | Type safety |
| Vite | Build tool & dev server |
| Tailwind CSS v4 | Styling |
| shadcn/ui | UI component library |
| Framer Motion | Animations |

---

## ⚙️ Backend Setup

### 1. Navigate to backend folder

```bash
cd movie-recommendation-api
```

### 2. Create and activate virtual environment

```bash
python -m venv .venv

# Windows
.venv\Scripts\activate

# macOS/Linux
source .venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Configure environment variables

Create a `.env` file inside `movie-recommendation-api/`:

```env
GROQ_API_KEY=your_groq_api_key_here
TMDB_API_KEY=your_tmdb_api_key_here
DATABASE_URL=sqlite:///./movies.db
APP_NAME=CineAI API
DEBUG=True
```

> Get your **TMDB API key** at [themoviedb.org](https://www.themoviedb.org/settings/api)
> Get your **Groq API key** at [console.groq.com](https://console.groq.com)

### 5. Run the backend

```bash
uvicorn main:app --reload
```

Backend runs at → [http://localhost:8000](http://localhost:8000)

---

## 🎨 Frontend Setup

### 1. Navigate to frontend folder

```bash
cd movie-recommendation-ui
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run the frontend

```bash
npm run dev
```

Frontend runs at → [http://localhost:5173](http://localhost:5173)

---

## 🚀 API Endpoints

### Movies

| Method | Endpoint | Description |
|---|---|---|
| GET | `/movies` | Get all movies |
| GET | `/movies/{id}` | Get movie by ID |
| GET | `/movies/search?q=` | Search movies |
| POST | `/movies/favorites` | Add to favorites |
| DELETE | `/movies/favorites/{id}` | Remove from favorites |

### AI Recommendations

| Method | Endpoint | Description |
|---|---|---|
| POST | `/ai/recommend` | Get AI movie recommendations |
| POST | `/ai/mood` | Get mood-based suggestions |

---

## 📖 API Documentation

Once the backend is running, visit:

- **Swagger UI** → [http://localhost:8000/docs](http://localhost:8000/docs)
- **ReDoc** → [http://localhost:8000/redoc](http://localhost:8000/redoc)

---

## 🤝 Contributing

Contributions are welcome! Whether it's a bug fix, new feature, or documentation improvement — we'd love your help.

Please read our **[Contributing Guide](https://github.com/ASHUTOSH-KUMAR-RAO/CineAI/blob/main/CONTRIBUTING.md)** before submitting a Pull Request.

1. Fork the repository
2. Create your branch — `git checkout -b feature/your-feature`
3. Commit your changes — `git commit -m "feat: add your feature"`
4. Push to the branch — `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📝 Changelog

See [CHANGELOG.md](https://github.com/ASHUTOSH-KUMAR-RAO/CineAI/blob/main/CHANGELOG.md) for a full history of changes.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](https://github.com/ASHUTOSH-KUMAR-RAO/CineAI/blob/main/LICENSE) file for details.

---

## 🔗 Useful Links

- [FastAPI Docs](https://fastapi.tiangolo.com/)
- [TMDB API Docs](https://developer.themoviedb.org/docs)
- [Groq API Docs](https://console.groq.com/docs)
- [shadcn/ui Docs](https://ui.shadcn.com/)
- [Framer Motion Docs](https://www.framer.com/motion/)
