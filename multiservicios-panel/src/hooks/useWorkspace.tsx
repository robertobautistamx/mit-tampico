import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured } from '../config/supabase';
import { ProjectRecord } from '../interfaces/cms/cms';
import { fetchProjects } from '../services/cmsService';
import { useLogin } from './useLogin';

interface WorkspaceContextValue {
  projects: ProjectRecord[];
  activeProject: ProjectRecord | null;
  loading: boolean;
  error: string | null;
  selectProject: (projectId: string) => void;
  refreshProjects: () => Promise<void>;
}

const ACTIVE_PROJECT_KEY = 'mit_active_project_id';

const WorkspaceContext = createContext<WorkspaceContextValue | null>(null);

export const WorkspaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isSuperAdmin } = useLogin();
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(ACTIVE_PROJECT_KEY);
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const refreshProjects = useCallback(async () => {
    if (!isSupabaseConfigured || !user) {
      setProjects([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const list = await fetchProjects();
      setProjects(list);

      if (!isSuperAdmin && user.proyecto_id) {
        setSelectedId(user.proyecto_id);
      } else if (list.length > 0) {
        setSelectedId((prev) => {
          if (prev && list.some((p) => p.id === prev)) {
            return prev;
          }
          const fallbackId = list[0].id;
          try {
            localStorage.setItem(ACTIVE_PROJECT_KEY, fallbackId);
          } catch {
            return fallbackId;
          }
          return fallbackId;
        });
      } else {
        setSelectedId(null);
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'ERROR');
    } finally {
      setLoading(false);
    }
  }, [user, isSuperAdmin]);

  useEffect(() => {
    void refreshProjects();
  }, [refreshProjects]);

  const selectProject = useCallback((projectId: string) => {
    setSelectedId(projectId);
    try {
      localStorage.setItem(ACTIVE_PROJECT_KEY, projectId);
    } catch {
      return;
    }
  }, []);

  const activeProject = useMemo(() => {
    if (projects.length === 0) return null;
    if (!isSuperAdmin && user?.proyecto_id) {
      return projects.find((p) => p.id === user.proyecto_id) ?? projects[0];
    }
    return projects.find((p) => p.id === selectedId) ?? projects[0];
  }, [projects, selectedId, isSuperAdmin, user]);

  const value = useMemo(
    () => ({
      projects,
      activeProject,
      loading,
      error,
      selectProject,
      refreshProjects,
    }),
    [projects, activeProject, loading, error, selectProject, refreshProjects],
  );

  return <WorkspaceContext.Provider value={value}>{children}</WorkspaceContext.Provider>;
};

export function useWorkspace(): WorkspaceContextValue {
  const ctx = useContext(WorkspaceContext);
  if (!ctx) {
    throw new Error('useWorkspace must be used within WorkspaceProvider');
  }
  return ctx;
}
