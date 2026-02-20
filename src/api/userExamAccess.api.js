import api from "./axios";

export const getUserExamAccess = (userId) =>
  api.get(`/user-exam-access/user/${userId}`);

export const grantExamAccess = (userId, examId) =>
  api.post("/user-exam-access/grant", { userId, examId });

export const revokeExamAccess = (userId, examId) =>
  api.post("/user-exam-access/revoke", { userId, examId });
