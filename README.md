# ✅ Supabase CRUD Todo App

A full-stack Todo application built with **React 19** and **Supabase**, featuring real-time CRUD operations with a PostgreSQL backend. Manage your tasks with the ability to add, delete, and toggle completion — all persisted in the cloud.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [React 19](https://react.dev/) | UI library |
| [Vite 8](https://vite.dev/) | Build tool & dev server |
| [Supabase](https://supabase.com/) | Backend-as-a-Service (PostgreSQL + REST API) |
| React Context API | Global state management |

---

## ✨ Features

- **Add Todos** — Create new tasks via input field or by pressing `Enter`
- **Delete Todos** — Remove tasks with a single click
- **Toggle Completion** — Mark tasks as complete or undo them
- **Cloud Persistence** — All data is stored in a Supabase PostgreSQL database
- **Optimistic UI Updates** — Local state updates immediately without waiting for a refetch

---

## 📁 Project Structure

```
supabase-crud-test/
├── public/
├── src/
│   ├── App.jsx              # Main app component (UI & event handlers)
│   ├── App.css              # App-level styles
│   ├── custom.css           # Custom utility styles
│   ├── index.css            # Global styles
│   ├── main.jsx             # Entry point — renders App inside TodoContextProvider
│   ├── TodoContext.jsx       # Context provider with all CRUD logic & Supabase calls
│   ├── supabse-client.js    # Supabase client initialization
│   └── assets/
├── .env                     # Environment variables (not committed)
├── index.html               # HTML entry point
├── package.json
├── vite.config.js
└── eslint.config.js
```

---

## 📋 Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (comes with Node.js)
- A [Supabase](https://supabase.com/) account with a project set up

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd supabase-crud-test
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root (or update the existing one) with your Supabase credentials:

```env
VITE_SUPABASEURL=https://your-project-id.supabase.co
VITE_SUPABASEKEY=your-anon-public-key
```

> You can find these values in your Supabase project dashboard under **Settings → API**.

### 4. Set up the Supabase table

Create a table called `todo_list` in your Supabase project with the following schema:

| Column | Type | Default | Notes |
|---|---|---|---|
| `id` | `int8` | Auto-generated | Primary key |
| `name` | `text` | — | The todo task name |
| `isCompleted` | `bool` | `false` | Completion status |

You can run this SQL in the Supabase SQL Editor:

```sql
CREATE TABLE todo_list (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  "isCompleted" BOOLEAN DEFAULT FALSE
);
```

### 5. Start the development server

```bash
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## 📜 Available Scripts

| Script | Command | Description |
|---|---|---|
| **Dev** | `npm run dev` | Start the Vite development server with HMR |
| **Build** | `npm run build` | Build the production bundle to `dist/` |
| **Preview** | `npm run preview` | Preview the production build locally |
| **Lint** | `npm run lint` | Run ESLint to check for code issues |

---

## 🔒 Environment Variables

| Variable | Description |
|---|---|
| `VITE_SUPABASEURL` | Your Supabase project URL |
| `VITE_SUPABASEKEY` | Your Supabase anonymous/public API key |

> ⚠️ **Never commit your `.env` file.** Ensure it is listed in `.gitignore`.

---

## 📄 License

This project is for learning and personal use.
