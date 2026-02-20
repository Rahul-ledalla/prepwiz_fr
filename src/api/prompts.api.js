import api from "./axios";

export const getPrompts = () => api.get("/prompts");

export const createPrompt = (data) => api.post("/prompts", data);

export const updatePrompt = (id, data) => api.put(`/prompts/${id}`, data);

export const deletePrompt = (id) => api.patch(`/prompts/${id}/delete`);

export const activatePrompt = (id) => api.patch(`/prompts/${id}/activate`);
