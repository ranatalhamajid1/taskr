import { NextResponse } from "next/server";
import getDb from "@/lib/db";

// GET /api/tasks?projectId=... — list tasks for a project
export async function GET(request) {
  try {
    const db = getDb();
    const { searchParams } = new URL(request.url);
    const projectId = searchParams.get("projectId");

    if (!projectId) {
      return NextResponse.json(
        { error: "projectId query parameter is required" },
        { status: 400 }
      );
    }

    const tasks = db
      .prepare(
        `SELECT * FROM tasks 
         WHERE project_id = ? 
         ORDER BY 
           CASE priority 
             WHEN 'urgent' THEN 0 
             WHEN 'high' THEN 1 
             WHEN 'medium' THEN 2 
             WHEN 'low' THEN 3 
           END,
           due_date ASC NULLS LAST,
           created_at DESC`
      )
      .all(projectId);

    return NextResponse.json(tasks);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST /api/tasks — create a new task
export async function POST(request) {
  try {
    const db = getDb();
    const body = await request.json();
    const { project_id, title, description, status, priority, due_date } = body;

    if (!project_id) {
      return NextResponse.json(
        { error: "project_id is required" },
        { status: 400 }
      );
    }
    if (!title || !title.trim()) {
      return NextResponse.json(
        { error: "Task title is required" },
        { status: 400 }
      );
    }

    const result = db
      .prepare(
        `INSERT INTO tasks (project_id, title, description, status, priority, due_date) 
         VALUES (?, ?, ?, ?, ?, ?)`
      )
      .run(
        project_id,
        title.trim(),
        description || "",
        status || "todo",
        priority || "medium",
        due_date || null
      );

    // Update the project's updated_at timestamp
    db.prepare("UPDATE projects SET updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(project_id);

    const task = db
      .prepare("SELECT * FROM tasks WHERE id = ?")
      .get(result.lastInsertRowid);

    return NextResponse.json(task, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
