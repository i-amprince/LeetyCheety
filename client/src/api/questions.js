import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/questions",
});

// Attach JWT automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

// CREATE
export const createQuestion = (data) => API.post("/", data);

// READ
export const getQuestions = () => API.get("/");

// UPDATE
export const updateQuestion = (id, data) => API.put(`/${id}`, data);

// DELETE
export const deleteQuestion = (id) => API.delete(`/${id}`);
