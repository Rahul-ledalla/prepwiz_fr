import api from "./axios";

export const loginUser = (data) => {
  return api.post("/auth/login", data);
};

export const createUser = (data) => {
  return api.post("/auth/users", data);
};

export const getProfile = () => {
  return api.get("/auth/me");
};
