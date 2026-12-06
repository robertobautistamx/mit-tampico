import { DashboardSummary } from '../interfaces/dashboard/dashboard';
import { apiRequest } from './httpClient';

export async function getDashboardSummaryRequest(): Promise<DashboardSummary> {
  return apiRequest<DashboardSummary>('/api/v1/dashboard/summary', { method: 'GET' });
}
