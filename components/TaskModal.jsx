"use client";

import { useState, useEffect, useRef } from "react";

export default function TaskModal({ task, projectId, onClose, onSave }) {
  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [status, setStatus] = useState(task?.status || "todo");
  const [priority, setPriority] = useState(task?.priority || "medium");
  const [dueDate, setDueDate] = useState(task?.due_date || "");
  const [saving, setSaving] = useState(false);
  const modalRef = useRef(null);
  const isEditing = !!task?.id;

  useEffect(() => {
    function handleKey(e) { if (e.key === "Escape") onClose(); }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  function handleBackdropClick(e) {
    if (modalRef.current && !modalRef.current.contains(e.target)) onClose();
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setSaving(true);
    try {
      const body = { title: title.trim(), description, status, priority, due_date: dueDate || null };
      if (isEditing) {
        const res = await fetch(`/api/tasks/${task.id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        onSave(await res.json());
      } else {
        body.project_id = projectId;
        const res = await fetch("/api/tasks", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
        onSave(await res.json());
      }
    } catch (err) { console.error("Failed to save task:", err); }
    finally { setSaving(false); }
  }

  return (
    <div className="modal-backdrop" onClick={handleBackdropClick} id="task-modal-backdrop">
      <div className="modal" ref={modalRef} id="task-modal">
        <div className="modal-header">
          <h3>{isEditing ? "Edit Task" : "New Task"}</h3>
          <button className="btn-icon" onClick={onClose} id="btn-close-modal">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          </button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <div className="form-group">
            <label htmlFor="task-title">Title</label>
            <input id="task-title" type="text" className="input" placeholder="What needs to be done?" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus required />
          </div>
          <div className="form-group">
            <label htmlFor="task-description">Description</label>
            <textarea id="task-description" className="input textarea" placeholder="Add more details..." value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="task-status">Status</label>
              <select id="task-status" className="input select" value={status} onChange={(e) => setStatus(e.target.value)}>
                <option value="todo">To Do</option>
                <option value="in-progress">In Progress</option>
                <option value="done">Done</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="task-priority">Priority</label>
              <select id="task-priority" className="input select" value={priority} onChange={(e) => setPriority(e.target.value)}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="task-due-date">Due Date</label>
            <input id="task-due-date" type="date" className="input" value={dueDate} onChange={(e) => setDueDate(e.target.value)} />
          </div>
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose} id="btn-cancel-task">Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={saving || !title.trim()} id="btn-save-task">{saving ? "Saving..." : isEditing ? "Update Task" : "Create Task"}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
