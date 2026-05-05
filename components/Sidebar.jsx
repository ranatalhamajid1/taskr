"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Sidebar() {
  const [projects, setProjects] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newDesc, setNewDesc] = useState("");
  const [newColor, setNewColor] = useState("#6366f1");
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();

  const colors = [
    "#6366f1", "#ec4899", "#10b981", "#f59e0b",
    "#ef4444", "#8b5cf6", "#06b6d4", "#f97316",
  ];

  async function fetchProjects() {
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      setProjects(data);
    } catch (err) {
      console.error("Failed to fetch projects:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchProjects();
  }, [pathname]);

  async function handleCreate(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    try {
      await fetch("/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: newName,
          description: newDesc,
          color: newColor,
        }),
      });
      setNewName("");
      setNewDesc("");
      setNewColor("#6366f1");
      setShowForm(false);
      fetchProjects();
    } catch (err) {
      console.error("Failed to create project:", err);
    }
  }

  async function handleDelete(e, id) {
    e.preventDefault();
    e.stopPropagation();
    if (!confirm("Delete this project and all its tasks?")) return;
    try {
      await fetch(`/api/projects/${id}`, { method: "DELETE" });
      fetchProjects();
    } catch (err) {
      console.error("Failed to delete project:", err);
    }
  }

  return (
    <aside className="sidebar" id="sidebar">
      <div className="sidebar-header">
        <Link href="/projects" className="sidebar-logo">
          <div className="logo-icon">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 11l3 3L22 4" />
              <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
            </svg>
          </div>
          <span className="logo-text">taskr</span>
        </Link>
      </div>

      <nav className="sidebar-nav">
        <div className="nav-section">
          <div className="nav-section-header">
            <span className="nav-section-title">Projects</span>
            <button
              className="btn-icon btn-add-project"
              id="btn-add-project"
              onClick={() => setShowForm(!showForm)}
              title="New project"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                {showForm ? (
                  <><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></>
                ) : (
                  <><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></>
                )}
              </svg>
            </button>
          </div>

          {showForm && (
            <form className="new-project-form" onSubmit={handleCreate} id="new-project-form">
              <input
                type="text"
                placeholder="Project name"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="input"
                id="input-project-name"
                autoFocus
              />
              <input
                type="text"
                placeholder="Description (optional)"
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                className="input"
                id="input-project-desc"
              />
              <div className="color-picker">
                {colors.map((c) => (
                  <button
                    key={c}
                    type="button"
                    className={`color-dot${newColor === c ? " active" : ""}`}
                    style={{ background: c }}
                    onClick={() => setNewColor(c)}
                    aria-label={`Select color ${c}`}
                  />
                ))}
              </div>
              <button type="submit" className="btn btn-primary btn-sm" id="btn-create-project">
                Create Project
              </button>
            </form>
          )}

          {loading ? (
            <div className="sidebar-loading">
              <div className="skeleton skeleton-item" />
              <div className="skeleton skeleton-item" />
              <div className="skeleton skeleton-item" />
            </div>
          ) : (
            <ul className="project-list">
              {projects.map((project) => {
                const isActive = pathname === `/projects/${project.id}`;
                return (
                  <li key={project.id}>
                    <Link
                      href={`/projects/${project.id}`}
                      className={`project-link${isActive ? " active" : ""}`}
                      id={`project-link-${project.id}`}
                    >
                      <span
                        className="project-dot"
                        style={{ background: project.color }}
                      />
                      <div className="project-link-info">
                        <span className="project-link-name">{project.name}</span>
                        <span className="project-link-count">
                          {project.total_tasks || 0} tasks
                        </span>
                      </div>
                      <button
                        className="btn-icon btn-delete-project"
                        onClick={(e) => handleDelete(e, project.id)}
                        title="Delete project"
                        id={`btn-delete-project-${project.id}`}
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </Link>
                  </li>
                );
              })}
              {projects.length === 0 && (
                <li className="empty-state-mini">
                  <p>No projects yet</p>
                  <p className="text-muted">Click + to create one</p>
                </li>
              )}
            </ul>
          )}
        </div>
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-footer-info">
          <span className="text-muted text-xs">taskr — Full-stack Task Manager</span>
        </div>
      </div>
    </aside>
  );
}
