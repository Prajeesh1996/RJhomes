import { useState, useEffect, useCallback, useMemo } from 'react';
import { PROJECTS as INITIAL_PROJECTS } from '../data/projects';
import type { ProjectItem } from '../types';

const PROJECTS_STORAGE_KEY = 'aarjay_homes_projects_v1';

export type ProjectDraft = Omit<ProjectItem, 'id'>;

function loadInitialProjects(): ProjectItem[] {
  try {
    const raw = window.localStorage.getItem(PROJECTS_STORAGE_KEY);
    if (!raw) {
      window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(INITIAL_PROJECTS));
      return INITIAL_PROJECTS;
    }
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as ProjectItem[];
    }
  } catch {
    // Fall back to initial curated projects if storage is unavailable
  }
  return INITIAL_PROJECTS;
}

export function useProjects() {
  const [projects, setProjects] = useState<ProjectItem[]>(() => loadInitialProjects());

  useEffect(() => {
    try {
      window.localStorage.setItem(PROJECTS_STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota issues
    }
  }, [projects]);

  const addProject = useCallback((draft: ProjectDraft): ProjectItem => {
    const slug = draft.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 28);
    const created: ProjectItem = {
      ...draft,
      id: `proj-${slug || 'custom'}-${Date.now().toString(36)}`,
      title: draft.title.trim(),
      location: draft.location.trim(),
      areaSqFt: draft.areaSqFt.trim(),
      completionYear: draft.completionYear.trim(),
      durationMonths: draft.durationMonths.trim(),
      configuration: draft.configuration.trim(),
      summary: draft.summary.trim(),
      highlights: draft.highlights.map((h) => h.trim()).filter(Boolean),
    };
    setProjects((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateProject = useCallback((id: string, draft: ProjectDraft) => {
    setProjects((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        return {
          ...draft,
          id,
          title: draft.title.trim(),
          location: draft.location.trim(),
          areaSqFt: draft.areaSqFt.trim(),
          completionYear: draft.completionYear.trim(),
          durationMonths: draft.durationMonths.trim(),
          configuration: draft.configuration.trim(),
          summary: draft.summary.trim(),
          highlights: draft.highlights.map((h) => h.trim()).filter(Boolean),
        };
      })
    );
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const resetDemoProjects = useCallback(() => {
    setProjects(INITIAL_PROJECTS);
  }, []);

  const projectStats = useMemo(() => {
    return {
      total: projects.length,
      villas: projects.filter((p) => p.category === 'Custom Villas').length,
      multiStory: projects.filter((p) => p.category === 'Multi-Story').length,
      bungalows: projects.filter((p) => p.category === 'Modern Bungalows').length,
    };
  }, [projects]);

  return {
    projects,
    projectStats,
    addProject,
    updateProject,
    deleteProject,
    resetDemoProjects,
  };
}
