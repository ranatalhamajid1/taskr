"use client";

export default function TaskCard({ task, onEdit, onStatusChange, onDelete }) {
  const priorityConfig = {
    urgent: { label: "Urgent", class: "priority-urgent" },
    high: { label: "High", class: "priority-high" },
    medium: { label: "Medium", class: "priority-medium" },
    low: { label: "Low", class: "priority-low" },
  };

  const statusConfig = {
    todo: { label: "To Do", class: "status-todo", next: "in-progress" },
    "in-progress": { label: "In Progress", class: "status-in-progress", next: "done" },
    done: { label: "Done", class: "status-done", next: "todo" },
  };

  const priority = priorityConfig[task.priority] || priorityConfig.medium;
  const status = statusConfig[task.status] || statusConfig.todo;

  const today = new Date().toISOString().split("T")[0];
  const isOverdue = task.due_date && task.due_date < today && task.status !== "done";

  function formatDate(dateStr) {
    if (!dateStr) return null;
    const date = new Date(dateStr + "T00:00:00");
    return date.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  }

  function handleCycleStatus() {
    onStatusChange(task.id, status.next);
  }

  return (
    <div
      className={`task-card ${task.status === "done" ? "task-done" : ""}`}
      id={`task-card-${task.id}`}
    >
      <div className="task-card-header">
        <button
          className={`task-checkbox ${task.status === "done" ? "checked" : ""}`}
          onClick={handleCycleStatus}
          title={`Mark as ${status.next}`}
          id={`task-checkbox-${task.id}`}
        >
          {task.status === "done" && (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          )}
          {task.status === "in-progress" && (
            <div className="checkbox-progress" />
          )}
        </button>
        <div className="task-card-content" onClick={() => onEdit(task)}>
          <h4 className="task-title">{task.title}</h4>
          {task.description && (
            <p className="task-description">{task.description}</p>
          )}
        </div>
        <div className="task-card-actions">
          <button
            className="btn-icon"
            onClick={() => onEdit(task)}
            title="Edit task"
            id={`btn-edit-task-${task.id}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
              <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
            </svg>
          </button>
          <button
            className="btn-icon btn-danger"
            onClick={() => onDelete(task.id)}
            title="Delete task"
            id={`btn-delete-task-${task.id}`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="3 6 5 6 21 6" />
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
            </svg>
          </button>
        </div>
      </div>
      <div className="task-card-footer">
        <span className={`badge ${priority.class}`}>{priority.label}</span>
        <span className={`badge ${status.class}`}>{status.label}</span>
        {task.due_date && (
          <span className={`badge badge-date${isOverdue ? " badge-overdue" : ""}`}>
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
              <line x1="16" y1="2" x2="16" y2="6" />
              <line x1="8" y1="2" x2="8" y2="6" />
              <line x1="3" y1="10" x2="21" y2="10" />
            </svg>
            {formatDate(task.due_date)}
          </span>
        )}
      </div>
    </div>
  );
}
