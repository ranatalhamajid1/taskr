"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import StatsBar from "@/components/StatsBar";
import TaskList from "@/components/TaskList";

export default function ProjectDetailPage() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const [projRes, tasksRes] = await Promise.all([
        fetch("/api/projects"),
        fetch(`/api/tasks?projectId=${id}`),
      ]);
      const projects = await projRes.json();
      const proj = projects.find((p) => p.id === Number(id));
      setProject(proj || null);
      setTasks(await tasksRes.json());
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }, [id]);

  useEffect(() => { fetchData(); }, [fetchData]);

  if (loading) {
    return (
      <div className="page-container">
        <div className="skeleton" style={{ height: 32, width: 200, marginBottom: 24 }} />
        <div className="stats-bar">{[1,2,3,4].map(i => <div key={i} className="skeleton stat-card" />)}</div>
        <div className="task-grid">{[1,2,3].map(i => <div key={i} className="skeleton task-card-skeleton" />)}</div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="page-container">
        <div className="empty-state">
          <h3>Project not found</h3>
          <p className="text-muted">This project may have been deleted.</p>
          <Link href="/projects" className="btn btn-primary" style={{ marginTop: 16 }}>Back to Projects</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container" id="project-detail-page">
      <div className="page-header">
        <div>
          <div className="breadcrumb">
            <Link href="/projects" className="breadcrumb-link">Projects</Link>
            <span className="breadcrumb-sep">/</span>
            <span className="breadcrumb-current">{project.name}</span>
          </div>
          <h1>
            <span className="project-dot-lg" style={{ background: project.color }} />
            {project.name}
          </h1>
          {project.description && <p className="text-muted">{project.description}</p>}
        </div>
      </div>
      <StatsBar tasks={tasks} />
      <TaskList tasks={tasks} projectId={id} onRefresh={fetchData} />
    </div>
  );
}
