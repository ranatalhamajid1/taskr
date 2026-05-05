import { NextResponse } from "next/server";
import getDb from "@/lib/db";

// PUT /api/tasks/:id — update a task
export async function PUT(request, { params }) {
  try {
    const db = getDb();
    const { id } = await params;
    const body = await request.json();
    const { title, description, status, priority, due_date } = body;

    const existing = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
    if (!existing) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    db.prepare(
      `UPDATE tasks 
       SET title = ?, description = ?, status = ?, priority = ?, due_date = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`
    ).run(
      title ?? existing.title,
      description ?? existing.description,
      status ?? existing.status,
      priority ?? existing.priority,
      due_date !== undefined ? due_date : existing.due_date,
      id
    );

    // Update parent project's timestamp
    db.prepare("UPDATE projects SET updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(existing.project_id);

    const task = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
    return NextResponse.json(task);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE /api/tasks/:id — delete a task
export async function DELETE(request, { params }) {
  try {
    const db = getDb();
    const { id } = await params;

    const existing = db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
    if (!existing) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    db.prepare("DELETE FROM tasks WHERE id = ?").run(id);

    // Update parent project's timestamp
    db.prepare("UPDATE projects SET updated_at = CURRENT_TIMESTAMP WHERE id = ?").run(existing.project_id);

    return NextResponse.json({ message: "Task deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
