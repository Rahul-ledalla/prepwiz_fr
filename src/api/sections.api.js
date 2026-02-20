import api from "./axios";

export const getSections = (paperId) => api.get(`/sections?paper=${paperId}`);

export const createSection = (data) => api.post("/sections", data);

export const deleteSection = (id) => api.patch(`/sections/${id}/delete`);

export const toggleSectionStatus = (id, isActive) =>
  api.patch(`/sections/${id}/status`, { isActive });

export const updateSection = (id, data) => api.put(`/sections/${id}`, data);
