# taskr

A full-stack **project & task management** application built with **Next.js** and **SQLite**. Create projects, organize tasks with priorities, statuses, and due dates — all from a single, premium dark-themed interface.

![taskr UI](public/screenshot.png)

## Features

- **Project Management** — Create, view, and delete projects with custom color coding
- **Task CRUD** — Full create, read, update, delete for tasks within each project
- **Priorities** — Four priority levels: Low, Medium, High, Urgent (color-coded badges)
- **Statuses** — Track tasks across To Do → In Progress → Done (click the checkbox to cycle)
- **Due Dates** — Set deadlines with automatic overdue detection
- **Stats Dashboard** — Real-time metrics: total tasks, in-progress, completed, and completion percentage
- **Filter Tabs** — Quickly filter tasks by status
- **Responsive Sidebar** — Navigate between projects with live task counts

## Tech Stack

| Layer     | Technology          | Why                                                                 |
|-----------|---------------------|---------------------------------------------------------------------|
| Framework | **Next.js 16** (App Router) | Full-stack in one repo — React frontend + API routes as the backend |
| Database  | **SQLite** via `better-sqlite3` | Zero-config, file-based DB — perfect for local dev and simplicity   |
| Styling   | **Vanilla CSS**     | Custom design system with CSS variables, no framework overhead      |
| Font      | **Inter** (Google Fonts) | Clean, modern typography for a premium feel                        |

### Why SQLite?

For a project of this scope, SQLite is the ideal choice:
- **Zero setup** — no database server to install or configure
- **Single file** — the entire database lives in `taskr.db` at the project root
- **Blazing fast** — synchronous reads with WAL mode enabled
- **Portable** — clone the repo and `npm install` is all you need

### Why Next.js API Routes?

Instead of a separate Express/Fastify server, the API routes live right alongside the frontend:
- **Co-located code** — frontend and backend in one repository
- **Shared types** — no API contract drift between client and server
- **Simple deployment** — one build, one process

## Getting Started

### Prerequisites

- **Node.js** 18+ installed
- **npm** (comes with Node.js)

### Setup

```bash
# 1. Clone the repository
git clone https://github.com/your-username/taskr.git
cd taskr

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app auto-seeds 3 demo projects with tasks.

## Project Structure

```
taskr/
├── app/
│   ├── layout.js              ← Root layout with sidebar
│   ├── page.js                ← Redirects to /projects
│   ├── globals.css            ← Design system & all styles
│   ├── projects/
│   │   ├── page.js            ← Projects list with cards
│   │   └── [id]/
│   │       └── page.js        ← Project detail with tasks
│   └── api/
│       ├── projects/
│       │   └── route.js       ← GET (list), POST (create)
│       ├── projects/[id]/
│       │   └── route.js       ← DELETE
│       ├── tasks/
│       │   └── route.js       ← GET (by project), POST (create)
│       └── tasks/[id]/
│           └── route.js       ← PUT (update), DELETE
├── components/
│   ├── Sidebar.jsx            ← Navigation + project creation
│   ├── TaskList.jsx           ← Task grid with filters
│   ├── TaskCard.jsx           ← Individual task display
│   ├── TaskModal.jsx          ← Create/edit task form
│   └── StatsBar.jsx           ← Project metrics dashboard
├── lib/
│   └── db.js                  ← Database init, schema & seed data
└── README.md
```

## API Endpoints

| Method   | Endpoint              | Description                        |
|----------|-----------------------|------------------------------------|
| `GET`    | `/api/projects`       | List all projects with task counts |
| `POST`   | `/api/projects`       | Create a new project               |
| `DELETE` | `/api/projects/:id`   | Delete a project (cascades tasks)  |
| `GET`    | `/api/tasks?projectId=` | List tasks for a project         |
| `POST`   | `/api/tasks`          | Create a new task                  |
| `PUT`    | `/api/tasks/:id`      | Update a task                      |
| `DELETE` | `/api/tasks/:id`      | Delete a task                      |

## License

MIT
