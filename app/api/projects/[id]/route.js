import { NextResponse } from "next/server";
import getDb from "@/lib/db";

// DELETE /api/projects/:id — delete a project and its tasks (cascade)
export async function DELETE(request, { params }) {
  try {
    const db = getDb();
    const { id } = await params;
    
    const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(id);
    if (!project) {
      return NextResponse.json(
        { error: "Project not found" },
        { status: 404 }
      );
    }

    db.prepare("DELETE FROM projects WHERE id = ?").run(id);
    return NextResponse.json({ message: "Project deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
