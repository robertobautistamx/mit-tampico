import { useCallback, useEffect, useState } from 'react';
import { translate } from '../i18n/translate';
import { DashboardSummary } from '../interfaces/dashboard/dashboard';
import { getDashboardSummaryRequest } from '../services/dashboardService';

export function useDashboardSummary() {
  const [data, setData] = useState<DashboardSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSummary = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const summary = await getDashboardSummaryRequest();
      setData(summary);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : translate('apiErrors.OPERATION_FAILED');
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSummary();
  }, [fetchSummary]);

  return { data, loading, error, fetchSummary };
}
