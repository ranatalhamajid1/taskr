import { NextResponse } from "next/server";
import getDb from "@/lib/db";

// GET /api/projects — list all projects with task counts
export async function GET() {
  try {
    const db = getDb();
    const projects = db
      .prepare(
        `SELECT p.*,
          COUNT(t.id) as total_tasks,
          SUM(CASE WHEN t.status = 'done' THEN 1 ELSE 0 END) as completed_tasks,
          SUM(CASE WHEN t.status = 'in-progress' THEN 1 ELSE 0 END) as in_progress_tasks,
          SUM(CASE WHEN t.status = 'todo' THEN 1 ELSE 0 END) as todo_tasks
        FROM projects p
        LEFT JOIN tasks t ON p.id = t.project_id
        GROUP BY p.id
        ORDER BY p.updated_at DESC`
      )
      .all();
    return NextResponse.json(projects);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/projects — create a new project
export async function POST(request) {
  try {
    const db = getDb();
    const body = await request.json();
    const { name, description, color } = body;

    if (!name || !name.trim()) {
      return NextResponse.json(
        { error: "Project name is required" },
        { status: 400 }
      );
    }

    const result = db
      .prepare(
        "INSERT INTO projects (name, description, color) VALUES (?, ?, ?)"
      )
      .run(name.trim(), description || "", color || "#6366f1");

    const project = db
      .prepare("SELECT * FROM projects WHERE id = ?")
      .get(result.lastInsertRowid);

    return NextResponse.json(project, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
