import { useEffect, useState } from "react";
import { getAdminDashboard } from "../../../../api/dashboard.api";

export default function useDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchStats = async () => {
    setLoading(true);
    const res = await getAdminDashboard();
    setStats(res.data.stats);
    setLoading(false);
  };

  useEffect(() => {
    fetchStats();
  }, []);

  return { stats, loading };
}
