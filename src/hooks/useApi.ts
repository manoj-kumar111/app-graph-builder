import { useQuery } from '@tanstack/react-query';
import type { AppsResponse, GraphResponse } from '@/types';

// ─── Fetch helpers ────────────────────────────────────────────────────────────

async function fetchApps(): Promise<AppsResponse> {
  const res = await fetch('/api/apps');
  if (!res.ok) {
    const err = await res.json() as { message?: string };
    throw new Error(err.message ?? 'Failed to fetch apps');
  }
  return res.json() as Promise<AppsResponse>;
}

async function fetchGraph(appId: string): Promise<GraphResponse> {
  const res = await fetch(`/api/apps/${appId}/graph`);
  if (!res.ok) {
    const err = await res.json() as { message?: string };
    throw new Error(err.message ?? 'Failed to fetch graph');
  }
  return res.json() as Promise<GraphResponse>;
}

// ─── Hooks ────────────────────────────────────────────────────────────────────

export function useApps() {
  return useQuery({
    queryKey: ['apps'],
    queryFn: fetchApps,
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
}

export function useGraph(appId: string) {
  return useQuery({
    queryKey: ['graph', appId],
    queryFn: () => fetchGraph(appId),
    enabled: Boolean(appId),
    staleTime: 2 * 60 * 1000, // 2 minutes — auto-refetch when appId changes
  });
}
