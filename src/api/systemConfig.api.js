import api from "./axios";

export const getSystemConfig = () => api.get("/system-config");

export const updateSystemConfig = (data) => api.put("/system-config", data);
