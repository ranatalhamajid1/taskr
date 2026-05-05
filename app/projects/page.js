"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/projects")
      .then((res) => res.json())
      .then((data) => { setProjects(data); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="page-header"><h1>Projects</h1></div>
        <div className="projects-grid">
          {[1,2,3].map(i => <div key={i} className="skeleton project-card-skeleton" />)}
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" id="projects-page">
      <div className="page-header">
        <div>
          <h1>Your Projects</h1>
          <p className="text-muted">{projects.length} project{projects.length !== 1 ? "s" : ""} total</p>
        </div>
      </div>
      {projects.length === 0 ? (
        <div className="empty-state">
          <div className="empty-state-icon">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
          </div>
          <h3>No projects yet</h3>
          <p className="text-muted">Create your first project from the sidebar</p>
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => {
            const pct = project.total_tasks > 0 ? Math.round((project.completed_tasks / project.total_tasks) * 100) : 0;
            return (
              <Link href={`/projects/${project.id}`} key={project.id} className="project-card" id={`project-card-${project.id}`}>
                <div className="project-card-accent" style={{ background: project.color }} />
                <div className="project-card-body">
                  <h3 className="project-card-title">{project.name}</h3>
                  {project.description && <p className="project-card-desc">{project.description}</p>}
                  <div className="project-card-stats">
                    <div className="mini-stat"><span className="mini-stat-value">{project.total_tasks || 0}</span><span className="mini-stat-label">Tasks</span></div>
                    <div className="mini-stat"><span className="mini-stat-value">{project.completed_tasks || 0}</span><span className="mini-stat-label">Done</span></div>
                    <div className="mini-stat"><span className="mini-stat-value">{project.in_progress_tasks || 0}</span><span className="mini-stat-label">Active</span></div>
                  </div>
                  <div className="project-card-progress">
                    <div className="project-progress-bar"><div className="project-progress-fill" style={{ width: `${pct}%`, background: project.color }} /></div>
                    <span className="project-progress-label">{pct}% complete</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
