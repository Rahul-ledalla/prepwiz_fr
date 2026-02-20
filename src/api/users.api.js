import api from "./axios";

export const getUsers = (params) => api.get("/users", { params });

export const createUser = (data) => {
  return api.post("/users", data);
};

export const updatePermissions = (id, permissions) =>
  api.patch(`/users/${id}/permissions`, { permissions });

export const updateCredits = (id, creditChange) =>
  api.patch(`/users/${id}/credits`, { creditChange });

export const toggleUserStatus = (id, softDisabled) =>
  api.patch(`/users/${id}/disable`, { softDisabled });

export const resetPassword = (id, password) =>
  api.patch(`/users/${id}/reset-password`, { password });

export const getUserTransactions = (userId, page = 1, limit = 10) => {
  return api.get(`/users/${userId}/transactions`, {
    params: { page, limit },
  });
};
