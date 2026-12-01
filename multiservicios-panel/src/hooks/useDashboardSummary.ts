import { useEffect, useState } from 'react';
import { DashboardSummary } from '../interfaces/dashboard/dashboard';
import { getDashboardSummaryRequest } from '../services/dashboardService';

export function useDashboardSummary() {
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    getDashboardSummaryRequest()
      .then(summary => setData(summary))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading, error };
}
