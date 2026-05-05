"use client";

import { useState } from "react";
import TaskCard from "./TaskCard";
import TaskModal from "./TaskModal";

export default function TaskList({ tasks, projectId, onRefresh }) {
  const [editingTask, setEditingTask] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? tasks : tasks.filter((t) => t.status === filter);

  async function handleStatusChange(taskId, newStatus) {
    try {
      await fetch(`/api/tasks/${taskId}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: newStatus }) });
      onRefresh();
    } catch (err) { console.error("Status update failed:", err); }
  }

  async function handleDelete(taskId) {
    if (!confirm("Delete this task?")) return;
    try {
      await fetch(`/api/tasks/${taskId}`, { method: "DELETE" });
      onRefresh();
    } catch (err) { console.error("Delete failed:", err); }
  }

  function handleEdit(task) { setEditingTask(task); setShowModal(true); }

  function handleSave() { setShowModal(false); setEditingTask(null); onRefresh(); }

  function openNew() { setEditingTask(null); setShowModal(true); }

  return (
    <div className="task-list-container" id="task-list">
      <div className="task-list-toolbar">
        <div className="filter-tabs">
          {[{ key: "all", label: "All" }, { key: "todo", label: "To Do" }, { key: "in-progress", label: "In Progress" }, { key: "done", label: "Done" }].map((f) => (
            <button key={f.key} className={`filter-tab${filter === f.key ? " active" : ""}`} onClick={() => setFilter(f.key)} id={`filter-${f.key}`}>
              {f.label}
              <span className="filter-count">{f.key === "all" ? tasks.length : tasks.filter((t) => t.status === f.key).length}</span>
            </button>
          ))}
        </div>
        <button className="btn btn-primary" onClick={openNew} id="btn-new-task">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          Add Task
        </button>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state" id="empty-state">
          <div className="empty-state-icon">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
          </div>
          <h3>No tasks {filter !== "all" ? `with status "${filter}"` : "yet"}</h3>
          <p className="text-muted">Click &quot;Add Task&quot; to get started</p>
        </div>
      ) : (
        <div className="task-grid">
          {filtered.map((task) => (
            <TaskCard key={task.id} task={task} onEdit={handleEdit} onStatusChange={handleStatusChange} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {showModal && (
        <TaskModal task={editingTask} projectId={projectId} onClose={() => { setShowModal(false); setEditingTask(null); }} onSave={handleSave} />
      )}
    </div>
  );
}
