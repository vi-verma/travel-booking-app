import axios from "axios";

export const http = axios.create({
  baseURL: "http://localhost:4000/api",
  headers: {
    "Content-Type": "application/json",
  },
  auth: {
    username: "admin",
    // username: "vivek",
    password: "admin123",
  },
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || "Something went wrong";

    return Promise.reject(new Error(message));
  }
);
