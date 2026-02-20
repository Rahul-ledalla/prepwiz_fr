import { useEffect, useState } from "react";
import {
  getSystemConfig,
  updateSystemConfig,
} from "../../../../api/systemConfig.api";

export default function useSystemConfig() {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchConfig = async () => {
    setLoading(true);
    const res = await getSystemConfig();
    setConfig(res.data.config);
    setLoading(false);
  };

  useEffect(() => {
    fetchConfig();
  }, []);

  const saveConfig = async (data) => {
    const res = await updateSystemConfig(data);
    setConfig(res.data.config);
  };

  return {
    config,
    loading,
    saveConfig,
  };
}
