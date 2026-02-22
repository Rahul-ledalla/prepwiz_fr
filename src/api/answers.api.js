import api from "./axios";

// Save draft
export const saveDraft = (data) => api.post("/answers/save-draft", data);

// Submit single answer (file optional)
export const submitAnswer = (formData) =>
  api.post("/answers", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

// Get answers by session
export const getAnswersBySession = (sessionId) =>
  api.get(`/answers/by-session/${sessionId}`);

// Download answer file
export const downloadAnswerFile = (answerId) =>
  api.get(`/answers/${answerId}/download`, {
    responseType: "blob",
  });
