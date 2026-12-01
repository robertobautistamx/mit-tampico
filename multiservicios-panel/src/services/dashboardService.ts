import { API_BASE } from '../config/api';
import { DashboardSummary } from '../interfaces/dashboard/dashboard';

export async function getDashboardSummaryRequest(): Promise<DashboardSummary> {
  const res = await fetch(`${API_BASE}/api/v1/dashboard/summary`, {
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Error al obtener datos del dashboard');
  return res.json();
}
