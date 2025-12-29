import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/questions",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export const createQuestion = (data) => API.post("/", data);

export const getQuestions = () => API.get("/");

export const updateQuestion = (id, data) => API.put(`/${id}`, data);

export const deleteQuestion = (id) => API.delete(`/${id}`);
