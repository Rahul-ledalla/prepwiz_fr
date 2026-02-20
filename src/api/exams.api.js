import api from "./axios";

export const getExams = (params) => api.get("/exams", { params });

export const createExam = (data) => api.post("/exams", data);

export const updateExam = (id, data) => api.put(`/exams/${id}`, data);

export const deleteExam = (id) => api.patch(`/exams/${id}/delete`);
