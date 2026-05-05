import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "taskr.db");

let db;

function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    initializeDb(db);
  }
  return db;
}

function initializeDb(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      description TEXT DEFAULT '',
      color TEXT DEFAULT '#6366f1',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      project_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT DEFAULT '',
      status TEXT DEFAULT 'todo' CHECK(status IN ('todo', 'in-progress', 'done')),
      priority TEXT DEFAULT 'medium' CHECK(priority IN ('low', 'medium', 'high', 'urgent')),
      due_date TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
    );
  `);

  // Seed some demo data if tables are empty
  const count = database.prepare("SELECT COUNT(*) as count FROM projects").get();
  if (count.count === 0) {
    seedData(database);
  }
}

function seedData(database) {
  const insertProject = database.prepare(
    "INSERT INTO projects (name, description, color) VALUES (?, ?, ?)"
  );
  const insertTask = database.prepare(
    "INSERT INTO tasks (project_id, title, description, status, priority, due_date) VALUES (?, ?, ?, ?, ?, ?)"
  );

  const seedTx = database.transaction(() => {
    // Project 1 — Marketing
    insertProject.run(
      "Marketing Campaign",
      "Q2 product launch campaign across all channels",
      "#6366f1"
    );
    insertTask.run(1, "Design social media assets", "Create graphics for Instagram, Twitter, and LinkedIn", "done", "high", "2026-05-10");
    insertTask.run(1, "Write blog post series", "3-part blog series on product features", "in-progress", "medium", "2026-05-15");
    insertTask.run(1, "Set up email automation", "Design drip campaign for launch subscribers", "todo", "high", "2026-05-20");
    insertTask.run(1, "Coordinate influencer outreach", "Reach out to 10 key influencers", "todo", "medium", "2026-05-25");

    // Project 2 — Engineering
    insertProject.run(
      "Website Redesign",
      "Complete overhaul of the company website with modern design",
      "#ec4899"
    );
    insertTask.run(2, "Wireframe new homepage", "Create low-fidelity wireframes for review", "done", "high", "2026-05-08");
    insertTask.run(2, "Implement design system", "Build reusable component library", "in-progress", "urgent", "2026-05-12");
    insertTask.run(2, "Migrate CMS content", "Transfer all blog posts and pages", "todo", "medium", "2026-05-18");
    insertTask.run(2, "Performance optimization", "Achieve 90+ Lighthouse score", "todo", "high", "2026-05-22");
    insertTask.run(2, "Launch staging environment", "Deploy to staging for QA testing", "todo", "low", "2026-05-28");

    // Project 3 — Personal
    insertProject.run(
      "Mobile App MVP",
      "Build and ship the first version of the mobile companion app",
      "#10b981"
    );
    insertTask.run(3, "Define user stories", "Map core user journeys", "done", "high", "2026-05-06");
    insertTask.run(3, "Setup React Native project", "Initialize project with navigation and state management", "done", "medium", "2026-05-09");
    insertTask.run(3, "Build authentication flow", "Implement login, signup, and password reset", "in-progress", "urgent", "2026-05-14");
  });

  seedTx();
}

export default getDb;
