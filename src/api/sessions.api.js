import api from "./axios";

// Start mock session
export const startSession = (mockId) => api.post("/sessions/start", { mockId });

// Get active session
export const getActiveSession = () => api.get("/sessions/active");

// Submit session
export const submitSession = (sessionId) =>
  api.post(`/sessions/${sessionId}/submit`);

// Get session history
export const getSessionHistory = () => api.get("/sessions/history");

// Get session by ID
export const getSessionById = (sessionId) => api.get(`/sessions/${sessionId}`);
