import api from "./axios";

export const getPapers = (examId, params) =>
  api.get(`/papers/${examId}`, { params });

export const createPaper = (examId, data) =>
  api.post(`/papers/${examId}`, data);

export const updatePaper = (id, data) => api.patch(`/papers/${id}`, data);

export const deletePaper = (id) => api.patch(`/papers/${id}/delete`);
